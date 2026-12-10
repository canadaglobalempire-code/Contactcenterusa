import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";

/**
 * Sitemap data layer — Yoast-style segmented sitemaps.
 *
 * Three deliberate differences from the sitemap this replaced:
 *
 * 1. NO <changefreq> or <priority>. Google has stated plainly that it ignores
 *    both. Yoast dropped them years ago. They were pure payload.
 *
 * 2. <lastmod> is a real content date or it is omitted. The previous sitemap
 *    used the source file's mtime, so a lint pass or a dependency bump
 *    restamped all 219 URLs as modified today. Google's guidance is that
 *    lastmod must reflect a meaningful content change; a feed that always
 *    says "everything changed today" teaches Google to ignore the field
 *    entirely. Omitting it is honest and costs nothing — lastmod is optional.
 *
 * 3. Images are only listed when the page actually renders them. The previous
 *    sitemap mapped whole sections to one stock image, so every blog post
 *    claimed the same headset photo. An image sitemap entry is a claim that
 *    the image is on that page; a wrong claim is worse than no entry.
 */

export const BASE_URL = "https://contactcenterusa.com";

// Redirected URLs must never be advertised in a sitemap. This keeps Google
// from wasting crawl budget on a duplicate route we have intentionally merged.
const EXCLUDED_ROUTES = new Set([
  "/blog/inbound-vs-outbound-call-centers",
]);

export type SitemapEntry = {
  loc: string;
  lastmod?: string;
  images: string[];
};

export type SitemapSection = {
  /** File name served under the site root, e.g. "post-sitemap.xml". */
  file: string;
  label: string;
  match: (route: string) => boolean;
};

/**
 * Order matters: the first matching section wins, so specific collections are
 * listed before the catch-all "page" section.
 */
export const SECTIONS: SitemapSection[] = [
  { file: "post-sitemap.xml", label: "Blog posts", match: (r) => r.startsWith("/blog/") },
  { file: "service-sitemap.xml", label: "Services", match: (r) => r.startsWith("/services/") },
  { file: "solution-sitemap.xml", label: "Solutions", match: (r) => r.startsWith("/solutions/") },
  { file: "industry-sitemap.xml", label: "Industries", match: (r) => r.startsWith("/industries/") },
  {
    file: "location-sitemap.xml",
    label: "Locations",
    match: (r) => r.startsWith("/locations/") || r.startsWith("/call-center-services-"),
  },
  { file: "case-study-sitemap.xml", label: "Case studies", match: (r) => r.startsWith("/case-studies/") },
  { file: "page-sitemap.xml", label: "Pages", match: () => true },
];

/* ------------------------------------------------------------------ */
/* Route discovery                                                      */
/* ------------------------------------------------------------------ */

type PageRoute = { route: string; dir: string };

function collectPageRoutes(dir: string, appDir = dir): PageRoute[] {
  const out: PageRoute[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectPageRoutes(full, appDir));
      continue;
    }
    if (entry.name !== "page.tsx") continue;

    const rel = relative(appDir, full);
    const routeDir = dirname(rel);
    const route = routeDir === "." ? "/" : `/${routeDir.split(sep).join("/")}`;

    // Dynamic segments cannot be enumerated here, and the thank-you page is
    // a post-conversion destination that should never be a search entry point.
    if (route.includes("[") || route.includes("]")) continue;
    if (route === "/thank-you") continue;

    out.push({ route, dir: dirname(full) });
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Content signals                                                      */
/* ------------------------------------------------------------------ */

const DATE_RE = /\b(?:dateModified|datePublished)\s*:\s*"(\d{4}-\d{2}-\d{2})"/g;
// Matches any /images/... asset the route's own source references, whether it
// is written as src="..." on an <Image>, or handed to a shared template as a
// prop or data field. Template-driven pages (industries, locations) only ever
// name their image the second way, so an src-only match missed 72 of them.
const IMAGE_RE = /"(\/images\/[^"]+\.(?:jpg|jpeg|png|webp))"/g;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Every .tsx in the route's own directory, concatenated. */
function readRouteSource(dir: string): string {
  let blob = "";
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".tsx")) continue;
    blob += readFileSync(join(dir, entry.name), "utf8");
  }
  return blob;
}

/**
 * Content dates for blog routes whose page.tsx is a thin shell around a
 * lib/ data module. The route source carries no date of its own — it does
 * `const post = trafficBlogPosts["slug"]` — so scanning only the route dir
 * (the original behaviour) left every data-driven post without a lastmod,
 * which meant a full rewrite of the post shipped no update signal at all.
 *
 * Per-file strategy keeps the honesty rule from the header intact:
 * - traffic-blog-posts.ts declares dateModified per entry, so it is parsed
 *   per entry and each slug gets its own date.
 * - The generated files (city-answering, state-ranking, geo-vertical) apply
 *   one dateModified to every post they build, and that is genuinely true —
 *   a change to their shared builder changes every page it renders.
 */
let slugDates: Map<string, string> | null = null;

function libSlugDates(): Map<string, string> {
  if (slugDates) return slugDates;
  const map = new Map<string, string>();
  const libDir = join(process.cwd(), "lib");

  // Per-entry: "slug": { ... dateModified: "YYYY-MM-DD" ... }
  const perEntry = readFileSync(join(libDir, "traffic-blog-posts.ts"), "utf8");
  const blocks = perEntry.split(/^  "([a-z0-9-]+)": \{$/m);
  for (let i = 1; i < blocks.length - 1; i += 2) {
    const dates: string[] = [];
    for (const m of blocks[i + 1].matchAll(DATE_RE)) {
      if (ISO_DATE.test(m[1])) dates.push(m[1]);
    }
    const latest = dates.sort().at(-1);
    if (latest) map.set(blocks[i], latest);
  }

  // Whole-file: every slug built by the file shares its builder's date.
  for (const file of ["city-answering-posts.ts", "state-ranking-posts.ts", "geo-vertical-posts.ts"]) {
    const src = readFileSync(join(libDir, file), "utf8");
    const date = contentDate(src);
    if (!date) continue;
    for (const m of src.matchAll(/\bslug: "([a-z0-9-]+)"/g)) {
      if (!map.has(m[1])) map.set(m[1], date);
    }
  }

  slugDates = map;
  return map;
}

/**
 * The most recent declared content date for a route, or undefined.
 * Deliberately never falls back to file mtime — see the note at the top.
 */
function contentDate(blob: string): string | undefined {
  const found: string[] = [];
  for (const m of blob.matchAll(DATE_RE)) {
    if (ISO_DATE.test(m[1])) found.push(m[1]);
  }
  if (found.length === 0) return undefined;
  return found.sort().at(-1);
}

/**
 * Images the page genuinely renders, de-duplicated and in document order.
 *
 * Anything missing from /public is dropped rather than published. Listing a
 * 404 in an image sitemap is a wasted crawl and a quality signal against the
 * page, and the existence check doubles as a build-time guard: it is how three
 * industry pages were found to be rendering images that 404 in production.
 */
function pageImages(blob: string): string[] {
  const seen = new Set<string>();
  for (const m of blob.matchAll(IMAGE_RE)) {
    if (existsSync(join(process.cwd(), "public", m[1]))) seen.add(m[1]);
  }
  // A handful of entries keeps the sitemap useful without turning it into an
  // asset dump; Google only needs to discover the images, not every variant.
  return [...seen].slice(0, 6).map((src) => `${BASE_URL}${src}`);
}

/* ------------------------------------------------------------------ */
/* Public API                                                           */
/* ------------------------------------------------------------------ */

/*
 * Template-driven pages carry no date of their own. These families changed
 * on 2026-09-21 (related-page links, primary-source citations, state-to-city
 * links); bump the date here when they genuinely change again.
 */
const FAMILY_UPDATED: [RegExp, string][] = [
  [/^\/(industries|services|solutions|locations)\//, "2026-09-21"],
  [/^\/call-center-services-/, "2026-09-21"],
];
function familyUpdated(route: string): string | undefined {
  return FAMILY_UPDATED.find(([re]) => re.test(route))?.[1];
}

/*
 * Per-route content dates. A family date is only true for the change that set
 * it: a page added later would claim a date from before it existed, and a
 * page improved later would keep the old one. List a route here when its own
 * content (copy, title, description, in-body links) changes, including
 * top-level pages such as "/" that match no family.
 *
 * The newest known date wins, so an entry here can move a route's lastmod
 * forward but never back past a date its own source declares. Data-driven
 * blog posts are dated by dateModified in lib/traffic-blog-posts.ts instead.
 */
const ROUTE_UPDATED: Record<string, string> = {
  // 2026-12-10: keyword-led H1s and intro sentences, keyword in meta descriptions.
  "/blog/answering-service-near-me": "2026-12-10",
  "/blog/automated-answering-service": "2026-12-10",
  "/blog/medical-office-answering-service": "2026-12-10",
  "/blog/spanish-speaking-answering-service-personal-injury": "2026-12-10",
  "/industries/airlines-call-center": "2026-12-10",
  "/industries/auto-dealership-bdc": "2026-12-10",
  "/industries/automotive-call-center-services": "2026-12-10",
  "/industries/dental-call-center": "2026-12-10",
  "/industries/energy-utilities-call-center": "2026-12-10",
  "/industries/event-ticketing-call-center": "2026-12-10",
  "/industries/fitness-gym-call-center": "2026-12-10",
  "/industries/franchise-call-center": "2026-12-10",
  "/industries/funeral-home-answering-service": "2026-12-10",
  "/industries/gaming-esports-support": "2026-12-10",
  "/industries/government-call-center": "2026-12-10",
  "/industries/home-services-call-center": "2026-12-10",
  "/industries/insurance-call-center-outsourcing": "2026-12-10",
  "/industries/logistics-shipping-call-center": "2026-12-10",
  "/industries/manufacturing-call-center-services": "2026-12-10",
  "/industries/med-spa-aesthetics-call-center": "2026-12-10",
  "/industries/medical-billing-rcm": "2026-12-10",
  "/industries/mortgage-call-center": "2026-12-10",
  "/industries/moving-storage-call-center": "2026-12-10",
  "/industries/music-entertainment-call-center": "2026-12-10",
  "/industries/nonprofit-call-center": "2026-12-10",
  "/industries/property-management-call-center": "2026-12-10",
  "/industries/restaurant-call-center": "2026-12-10",
  "/industries/retail-call-center-services": "2026-12-10",
  "/industries/solar-home-improvement-call-center": "2026-12-10",
  "/industries/spanish-call-center-services": "2026-12-10",
  "/industries/sports-venue-call-center": "2026-12-10",
  "/industries/staffing-recruiting-call-center": "2026-12-10",
  "/industries/telecommunications-call-center": "2026-12-10",
  "/industries/travel-hospitality-call-center": "2026-12-10",
  "/industries/veterinary-call-center": "2026-12-10",
  "/industries/virtual-receptionist-services": "2026-12-10",
  "/services/customer-acquisition-outsourcing": "2026-12-10",
  "/services/interactive-voice-response": "2026-12-10",
  "/services/omnichannel-contact-center-solutions": "2026-12-10",
  "/solutions/customer-experience-management": "2026-12-10",
  "/solutions/work-from-home-solutions": "2026-12-10",
  // Shorter titles and meta descriptions that fit the search result.
  "/blog/ai-call-center-vs-human-agents": "2026-09-30",
  "/call-center-services-boston": "2026-09-30",
  "/industries/ecommerce-customer-service-outsourcing": "2026-09-30",
  "/industries/pest-control-call-center": "2026-09-30",
  "/industries/solar-lead-generation-call-center": "2026-09-30",
  // In-body links to the Boston city page.
  "/industries/education-call-center-services": "2026-12-10",
  "/industries/healthcare-call-center-services": "2026-12-10",
  "/industries/pharmaceuticals-call-center": "2026-12-10",
  // Ranked lists: one in-body link to the matching service page, and title or
  // description wording on the healthcare, ecommerce and legal lists.
  "/blog/top-10-bpo-companies-in-usa": "2026-12-10",
  "/blog/top-10-bpo-companies-texas": "2026-12-10",
  "/blog/top-10-customer-service-outsourcing-companies-usa": "2026-12-10",
  "/blog/top-10-ecommerce-call-center-companies-usa": "2026-12-10",
  "/blog/top-10-legal-intake-call-center-companies-usa": "2026-12-10",
  "/blog/top-10-outsourced-sdr-companies-usa": "2026-12-10",
  "/blog/top-10-plumbing-answering-service-companies-usa": "2026-12-10",
  "/blog/top-10-telemarketing-companies-usa": "2026-12-10",
  "/blog/top-15-healthcare-bpo-companies-usa": "2026-12-10",
  // Link from the Texas city pages to the Texas BPO list.
  "/call-center-services-austin": "2026-09-30",
  "/call-center-services-dallas": "2026-09-30",
  "/call-center-services-houston": "2026-09-30",
  "/call-center-services-san-antonio": "2026-09-30",
  // Outsourced SDR / sales development wording, H1 and new section.
  "/solutions/sales-outsourcing": "2026-09-30",
  // Collection reminder section with Regulation F and TCPA citations.
  "/services/debt-collection-outsourcing": "2026-09-30",
  // Related link to the collections article.
  "/industries/debt-collection-call-center": "2026-12-10",
  // Customer care vs support and dedicated vs shared team sections, FAQs.
  "/services/customer-care-outsourcing": "2026-09-30",
  // Buyer checklist for content moderation companies, chat moderation, FAQs.
  "/solutions/content-moderation-services": "2026-09-30",
  // (Also 2026-09-30, listed above: /industries/ecommerce-customer-service-outsourcing
  // got WISMO, returns and peak-season sections and new title, H1 and FAQs.)
  // "What is legal intake outsourcing?" section and FAQ, and the article's
  // in-body link to it.
  "/industries/legal-intake-call-center": "2026-12-10",
  "/blog/lawyer-answering-service": "2026-12-10",
  // Blog index card for the new contingency collection agency guide.
  "/blog": "2026-12-10",
  // SaaS customer support outsourcing title, H1, guide sections and FAQs.
  "/industries/saas-technology-support": "2026-09-30",
  // What a telemarketing company does, inbound vs outbound, pricing models,
  // TSR and TCPA rules, FAQs, new title and H1.
  "/services/telemarketing-services": "2026-12-10",
  // Plumbing answering service: triage and dispatch, after-hours vs
  // overflow, FAQs, link to the after-hours guide.
  "/industries/plumbing-call-center-services": "2026-09-30",
  // IT help desk outsourcing: title, H1, tiers, service desk vs help desk,
  // desktop support, ITSM handoff, FAQs; and the in-body link to it from
  // technical support outsourcing (the SaaS page is dated above).
  "/solutions/information-technology-services": "2026-12-10",
  "/solutions/technical-support-outsourcing": "2026-09-30",
  // Administrative outsourcing section, FAQs, title and H1, and the in-body
  // link to it from back office outsourcing.
  "/solutions/office-support-services": "2026-12-10",
  "/solutions/back-office-outsourcing": "2026-09-30",
  // Answers hub lists the new and renamed pages from lib/ai-context.ts.
  "/answers": "2026-09-30",
  // 2026-12-10: years removed from titles, H1s and meta descriptions.
  "/": "2026-12-10",
  "/blog/24-hour-answering-service": "2026-12-10",
  "/blog/60-second-lead-response-service": "2026-12-10",
  "/blog/after-hours-answering-service": "2026-12-10",
  "/blog/after-hours-answering-service-hvac-companies": "2026-12-10",
  "/blog/after-hours-call-center-best-practices": "2026-12-10",
  "/blog/alorica-alternatives": "2026-12-10",
  "/blog/american-call-centers": "2026-12-10",
  "/blog/answerconnect-alternatives": "2026-12-10",
  "/blog/answering-service-appointment-scheduling": "2026-12-10",
  "/blog/answering-service-atlanta": "2026-12-10",
  "/blog/answering-service-chicago": "2026-12-10",
  "/blog/answering-service-dallas": "2026-12-10",
  "/blog/answering-service-denver": "2026-12-10",
  "/blog/answering-service-for-contractors": "2026-12-10",
  "/blog/answering-service-for-small-business": "2026-12-10",
  "/blog/answering-service-houston": "2026-12-10",
  "/blog/answering-service-las-vegas": "2026-12-10",
  "/blog/answering-service-los-angeles": "2026-12-10",
  "/blog/answering-service-miami": "2026-12-10",
  "/blog/answering-service-phoenix": "2026-12-10",
  "/blog/answering-service-portland": "2026-12-10",
  "/blog/answering-service-pricing": "2026-12-10",
  "/blog/answering-service-san-antonio": "2026-12-10",
  "/blog/answering-service-san-diego": "2026-12-10",
  "/blog/answering-service-tampa": "2026-12-10",
  "/blog/benefits-us-based-call-center": "2026-12-10",
  "/blog/bilingual-answering-service": "2026-12-10",
  "/blog/call-center-benchmarks-2026": "2026-12-10",
  "/blog/call-center-kpis": "2026-12-10",
  "/blog/call-center-outsourcing-cost": "2026-12-10",
  "/blog/call-center-outsourcing-cost-per-hour-2026": "2026-12-10",
  "/blog/call-center-rfp-template": "2026-12-10",
  "/blog/call-center-sla-best-practices": "2026-12-10",
  "/blog/concentrix-alternatives": "2026-12-10",
  "/blog/cost-to-outsource-customer-service": "2026-12-10",
  "/blog/customer-service-best-practices": "2026-12-10",
  "/blog/de-escalation-techniques-customer-service": "2026-12-10",
  "/blog/ecommerce-call-center-outsourcing-guide": "2026-12-10",
  "/blog/healthcare-bpo-companies-florida": "2026-12-10",
  "/blog/healthcare-bpo-companies-tennessee": "2026-12-10",
  "/blog/healthcare-bpo-companies-texas": "2026-12-10",
  "/blog/healthcare-bpo-services-guide": "2026-12-10",
  "/blog/hipaa-compliant-answering-service-doctors": "2026-12-10",
  "/blog/hipaa-compliant-call-center-services": "2026-12-10",
  "/blog/home-services-call-center-outsourcing-guide": "2026-12-10",
  "/blog/how-much-does-an-answering-service-cost-per-month": "2026-12-10",
  "/blog/how-to-choose-call-center-partner": "2026-12-10",
  "/blog/in-house-vs-outsourced-call-center": "2026-12-10",
  "/blog/inbound-vs-outbound-call-centers": "2026-12-10",
  "/blog/inside-sales-outsourcing-guide": "2026-12-10",
  "/blog/insurance-bpo-companies-ohio": "2026-12-10",
  "/blog/insurance-bpo-companies-texas": "2026-12-10",
  "/blog/insurance-bpo-services-guide": "2026-12-10",
  "/blog/medical-call-center-services": "2026-12-10",
  "/blog/moneypenny-alternatives": "2026-12-10",
  "/blog/nearshore-call-center-outsourcing": "2026-12-10",
  "/blog/onshore-vs-offshore-vs-nearshore": "2026-12-10",
  "/blog/patlive-alternatives": "2026-12-10",
  "/blog/property-management-answering-service": "2026-12-10",
  "/blog/real-estate-answering-service": "2026-12-10",
  "/blog/ruby-receptionists-alternatives": "2026-12-10",
  "/blog/teleperformance-alternatives": "2026-12-10",
  "/blog/teleperformance-vs-ttec": "2026-12-10",
  "/blog/top-10-ai-call-center-companies-usa": "2026-12-10",
  "/blog/top-10-answering-service-companies-usa": "2026-12-10",
  "/blog/top-10-appointment-setting-companies-usa": "2026-12-10",
  "/blog/top-10-bpo-companies-arizona": "2026-12-10",
  "/blog/top-10-bpo-companies-california": "2026-12-10",
  "/blog/top-10-bpo-companies-colorado": "2026-12-10",
  "/blog/top-10-bpo-companies-florida": "2026-12-10",
  "/blog/top-10-bpo-companies-georgia": "2026-12-10",
  "/blog/top-10-bpo-companies-illinois": "2026-12-10",
  "/blog/top-10-bpo-companies-nevada": "2026-12-10",
  "/blog/top-10-bpo-companies-new-york": "2026-12-10",
  "/blog/top-10-bpo-companies-north-carolina": "2026-12-10",
  "/blog/top-10-bpo-companies-ohio": "2026-12-10",
  "/blog/top-10-bpo-companies-pennsylvania": "2026-12-10",
  "/blog/top-10-bpo-companies-tennessee": "2026-12-10",
  "/blog/top-10-bpo-companies-utah": "2026-12-10",
  "/blog/top-10-bpo-companies-washington": "2026-12-10",
  "/blog/top-10-debt-collection-bpo-companies-usa": "2026-12-10",
  "/blog/top-10-financial-services-call-center-companies-usa": "2026-12-10",
  "/blog/top-10-hvac-home-services-call-center-companies-usa": "2026-12-10",
  "/blog/top-10-inbound-call-center-companies-usa": "2026-12-10",
  "/blog/top-10-lead-generation-companies-usa": "2026-12-10",
  "/blog/top-10-live-chat-outsourcing-companies-usa": "2026-12-10",
  "/blog/top-10-medical-answering-service-companies-usa": "2026-12-10",
  "/blog/top-10-mortgage-call-center-companies-usa": "2026-12-10",
  "/blog/top-10-multilingual-call-center-companies-usa": "2026-12-10",
  "/blog/top-10-outbound-call-center-companies-usa": "2026-12-10",
  "/blog/top-10-property-management-call-center-companies-usa": "2026-12-10",
  "/blog/top-10-real-estate-call-center-companies-usa": "2026-12-10",
  "/blog/top-10-saas-customer-support-companies-usa": "2026-12-10",
  "/blog/top-10-small-business-call-center-companies-usa": "2026-12-10",
  "/blog/top-10-technical-support-outsourcing-companies-usa": "2026-12-10",
  "/blog/top-10-virtual-receptionist-companies-usa": "2026-12-10",
  "/blog/top-15-insurance-bpo-companies-usa": "2026-12-10",
  "/blog/ttec-alternatives": "2026-12-10",
  "/blog/us-based-answering-service": "2026-12-10",
  "/blog/us-based-virtual-receptionist-real-estate-investors": "2026-12-10",
  "/blog/virtual-receptionist-pricing": "2026-12-10",
  "/solutions/multilingual-call-center-services": "2026-12-10",
};

function latestDate(...dates: (string | undefined)[]): string | undefined {
  return (dates.filter(Boolean) as string[]).sort().at(-1);
}

let cache: Map<string, SitemapEntry[]> | null = null;

function buildAll(): Map<string, SitemapEntry[]> {
  if (cache) return cache;

  const appDir = join(process.cwd(), "app");
  const grouped = new Map<string, SitemapEntry[]>();
  for (const section of SECTIONS) grouped.set(section.file, []);

  for (const { route, dir } of collectPageRoutes(appDir)) {
    if (EXCLUDED_ROUTES.has(route)) continue;
    const blob = readRouteSource(dir);
    // Data-driven blog routes carry their date in lib/, not in the route dir.
    const slug = route.startsWith("/blog/") ? route.slice("/blog/".length) : null;
    const entry: SitemapEntry = {
      loc: route === "/" ? `${BASE_URL}/` : `${BASE_URL}${route}`,
      lastmod: latestDate(
        ROUTE_UPDATED[route],
        contentDate(blob) ?? (slug ? libSlugDates().get(slug) : undefined) ?? familyUpdated(route),
      ),
      images: pageImages(blob),
    };
    const section = SECTIONS.find((s) => s.match(route))!;
    grouped.get(section.file)!.push(entry);
  }

  for (const entries of grouped.values()) {
    entries.sort((a, b) => a.loc.localeCompare(b.loc));
  }

  cache = grouped;
  return grouped;
}

export function entriesFor(file: string): SitemapEntry[] {
  return buildAll().get(file) ?? [];
}

/** Sections that actually contain URLs, with the newest lastmod in each. */
export function sectionIndex(): { loc: string; lastmod?: string; count: number }[] {
  const all = buildAll();
  return SECTIONS.map((section) => {
    const entries = all.get(section.file) ?? [];
    const dates = entries.map((e) => e.lastmod).filter(Boolean) as string[];
    return {
      loc: `${BASE_URL}/${section.file}`,
      lastmod: dates.sort().at(-1),
      count: entries.length,
    };
  }).filter((s) => s.count > 0);
}

/* ------------------------------------------------------------------ */
/* Serialization                                                        */
/* ------------------------------------------------------------------ */

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function renderUrlSet(entries: SitemapEntry[]): string {
  const urls = entries
    .map((entry) => {
      const parts = [`    <loc>${xmlEscape(entry.loc)}</loc>`];
      if (entry.lastmod) parts.push(`    <lastmod>${entry.lastmod}</lastmod>`);
      for (const image of entry.images) {
        parts.push(`    <image:image>\n      <image:loc>${xmlEscape(image)}</image:loc>\n    </image:image>`);
      }
      return `  <url>\n${parts.join("\n")}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
}

export function renderSitemapIndex(): string {
  const items = sectionIndex()
    .map((section) => {
      const parts = [`    <loc>${xmlEscape(section.loc)}</loc>`];
      if (section.lastmod) parts.push(`    <lastmod>${section.lastmod}</lastmod>`);
      return `  <sitemap>\n${parts.join("\n")}\n  </sitemap>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</sitemapindex>
`;
}

export const XML_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  // The sitemap is rebuilt on deploy; let the edge hold it briefly but allow
  // a crawler-triggered revalidation the same day.
  "Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
} as const;
