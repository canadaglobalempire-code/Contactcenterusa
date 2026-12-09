/*
 * Submit URLs to IndexNow (Bing, Yandex, Seznam, Naver share submissions).
 * Run only AFTER the change is deployed and the edge cache is purged.
 *
 *   node scripts/indexnow.ts /services /solutions/customer-service-outsourcing
 *   node scripts/indexnow.ts --sitemap            # every URL in the live sitemap
 *   node scripts/indexnow.ts --sitemap --dry-run  # list URLs, submit nothing
 *
 * Node 22.18+ runs this .ts file directly (type stripping); older Node: npx tsx.
 */
const INDEXNOW_KEY = "a557b295d6634c5092cf372156e85977";
const INDEXNOW_HOST = "contactcenterusa.com";
const INDEXNOW_KEY_LOCATION = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const BATCH = 10000; // protocol maximum per request

function absolute(url: string): string {
  return url.startsWith("http") ? url : `https://${INDEXNOW_HOST}${url}`;
}

async function sitemapUrls(): Promise<string[]> {
  const locs = async (url: string) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
    const xml = await res.text();
    return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  };
  const root = await locs(`https://${INDEXNOW_HOST}/sitemap.xml`);
  const out: string[] = [];
  for (const u of root) {
    if (u.endsWith(".xml")) out.push(...(await locs(u)));
    else out.push(u);
  }
  return [...new Set(out)];
}

export async function submitToIndexNow(urls: string[]) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: INDEXNOW_HOST,
      key: INDEXNOW_KEY,
      keyLocation: INDEXNOW_KEY_LOCATION,
      urlList: urls.map(absolute),
    }),
  });
  return { status: res.status, statusText: res.statusText };
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  let urls = args.filter((a) => !a.startsWith("--"));
  if (args.includes("--sitemap")) urls = urls.concat(await sitemapUrls());
  urls = [...new Set(urls.map(absolute))];

  if (urls.length === 0) {
    console.log(
      "Usage: node scripts/indexnow.ts [--sitemap] [--dry-run] <url-or-path> ..."
    );
    process.exit(1);
  }

  const key = await fetch(INDEXNOW_KEY_LOCATION).catch(() => null);
  const keyBody = key && key.ok ? (await key.text()).trim() : "";
  if (keyBody !== INDEXNOW_KEY) {
    console.error(
      `Key file check failed (${INDEXNOW_KEY_LOCATION} -> ${key ? key.status : "network error"}). ` +
        "IndexNow will reject the submission until the key file is served."
    );
    if (!dryRun) process.exit(1);
  }

  console.log(`${urls.length} URL(s)${dryRun ? " (dry run, nothing submitted)" : ""}`);
  if (dryRun) {
    urls.slice(0, 20).forEach((u) => console.log(`  ${u}`));
    if (urls.length > 20) console.log(`  ... and ${urls.length - 20} more`);
    return;
  }

  for (let i = 0; i < urls.length; i += BATCH) {
    const chunk = urls.slice(i, i + BATCH);
    const r = await submitToIndexNow(chunk);
    // 200 = accepted, 202 = accepted, key validation pending
    const ok = r.status === 200 || r.status === 202;
    console.log(`${ok ? "OK" : "ERROR"} ${r.status} ${r.statusText} (${chunk.length} URLs)`);
    if (!ok) process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
