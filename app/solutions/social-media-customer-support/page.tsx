import Link from "next/link";
import type { Metadata } from "next";
import type { SEOPattern } from "@/components/shared/SEOContentSection";
import Content from "./Content";
import { pageMeta } from "@/lib/seo-config";

const title = "Social Media Customer Support | Brand Coverage";
const description =
  "Social media customer support with US-based agents. Monitored coverage, brand-voice replies and escalation before issues go public. Get a quote.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "social media customer support",
    "social support bpo usa",
    "social media cs outsourcing",
    "social media support services",
    "social media help desk bpo",
    "outsourced social media support",
    "social care outsourcing",
    "24/7 social media monitoring",
  ],
  alternates: { canonical: "/solutions/social-media-customer-support" },
  ...pageMeta(title, description, "/solutions/social-media-customer-support"),
};

const seoContent: SEOPattern[] = [
  {
    pattern: "hero-statement",
    eyebrow: "Best Social Media Customer Support in USA",
    heading: "Social Media Customer Support for Brand Pages and DMs",
    accent: "Social Media Customer Support",
    body: [
      "Contact Center USA is one of the best social media customer support providers in the USA — a 100% US-based social media CS outsourcing partner delivering 24/7 monitoring, under-five-minute first response, and tiered crisis escalation across Facebook, X, Instagram, TikTok, LinkedIn, and Reddit.",
      "For CX and marketing leaders searching for a social support BPO partner that can actually match internet speed, we staff domestic social specialists, integrate with Sprinklr, Sprout, Khoros, and Hootsuite, and work within your approved brand voice and escalation playbooks.",
      <>Buyers who need this often also compare <Link href="/services/live-chat-outsourcing" className="font-semibold text-red hover:underline">live chat outsourcing</Link>, <Link href="/services/omnichannel-contact-center-solutions" className="font-semibold text-red hover:underline">omnichannel contact center solutions</Link> and <Link href="/solutions/customer-service-outsourcing" className="font-semibold text-red hover:underline">customer service outsourcing</Link>. For local coverage, see <Link href="/locations" className="font-semibold text-red hover:underline">US call center coverage by state</Link>. Our guides on <Link href="/blog/customer-service-best-practices" className="font-semibold text-red hover:underline">customer service best practices</Link> and <Link href="/blog/de-escalation-techniques-customer-service" className="font-semibold text-red hover:underline">de-escalation techniques in customer service</Link> explain cost and fit.</>,
    ],
    stats: [
      { stat: "< 5 min", label: "Average first response across major social platforms" },
      { stat: "24/7", label: "Around-the-clock monitoring including weekends and holidays" },
      { stat: "35%", label: "Measured lift in social sentiment within 90 days of onboarding" },
    ],
  },
  {
    pattern: "comparison",
    eyebrow: "Head to Head",
    heading: "In-House Social Team vs. Social Media CS Outsourcing",
    intro:
      "Most brands try to handle social support inside a small community or marketing team — and struggle whenever a crisis hits or volume spikes. Here's how that model compares to a specialized social support BPO.",
    leftTitle: "Internal In-House Team",
    rightTitle: "Contact Center USA BPO",
    rows: [
      {
        label: "Response Speed",
        left: "Hours to days during spikes, weekends, or PTO — backlog builds and sentiment drops.",
        right: "Under 5 minutes, 24/7, with surge capacity that absorbs viral moments without breaking SLA.",
        leftYes: false,
      },
      {
        label: "After-Hours Coverage",
        left: "Dark from 6pm to 9am weekdays and most of weekends — customers notice and post about it.",
        right: "24/7/365 follow-the-sun coverage with same playbooks and approval tiers overnight.",
        leftYes: false,
      },
      {
        label: "Cost per Interaction",
        left: "$65–$90K fully loaded community managers with limited triage or macro leverage.",
        right: "30–45% lower cost per resolved interaction with tiered triage and automation.",
        leftYes: false,
      },
      {
        label: "Crisis Readiness",
        left: "Ad hoc escalation; crisis playbooks often unrehearsed; approvals stall at 9pm.",
        right: "Tiered escalation to comms and legal teams with pre-approved crisis macros 24/7.",
        leftYes: false,
      },
      {
        label: "Review & App-Store Coverage",
        left: "Google, Yelp, Trustpilot, and app-store reviews go weeks without response.",
        right: "All reviews acknowledged within 24 hours with public reply and private follow-up.",
        leftYes: false,
      },
      {
        label: "Reporting & Insight",
        left: "Platform-native dashboards only; no correlation to CSAT, NPS, or contact drivers.",
        right: "Unified reporting on response time, sentiment, CSAT, and recurring themes.",
        leftYes: false,
      },
    ],
  },
  {
    pattern: "flow",
    eyebrow: "How It Works",
    heading: "Our Social Media Customer Support Flow",
    intro:
      "Every social media CS outsourcing program runs through the same five-stage flow — engineered to stand up on-brand, on-policy social care in weeks.",
    steps: [
      {
        title: "Voice & Playbook",
        body: "We codify brand voice, approved responses, and escalation tiers into a shared social playbook.",
      },
      {
        title: "Platform Onboarding",
        body: "Agents provisioned inside your Sprinklr, Sprout Social, Khoros, or Hootsuite with role-based access.",
      },
      {
        title: "Train & Certify",
        body: "Domestic social specialists certified on brand voice, product, and crisis protocols before go-live.",
      },
      {
        title: "Monitor & Respond",
        body: "24/7 monitoring of mentions, DMs, comments, and reviews with tiered escalation paths.",
      },
      {
        title: "Insight & Optimize",
        body: "Weekly reports on response time, sentiment, and themes — feeding back into product and CX.",
      },
    ],
  },
  {
    pattern: "featured-industries",
    eyebrow: "Industries",
    heading: "Industries That Rely on Our Social Support BPO",
    intro:
      "Social risk profiles vary sharply by vertical. Our social support BPO pods are trained for the specific dynamics of each industry.",
    items: [
      {
        icon: "shopping-bag",
        stat: "DTC",
        title: "Retail & Ecommerce",
        body: "Order, shipping, and return inquiries handled across Instagram, TikTok, X, and Reddit at peak scale.",
      },
      {
        icon: "plane",
        stat: "IROP",
        title: "Travel & Hospitality",
        body: "Real-time social response to delays, cancellations, and hotel incidents with approved comp matrices.",
      },
      {
        icon: "signal",
        stat: "Telecom",
        title: "Telecom, Cable & Media",
        body: "Outage, billing, and retention response on X and Facebook where telecom complaints go public.",
      },
      {
        icon: "landmark",
        stat: "FinServ",
        title: "Financial Services & FinTech",
        body: "Compliance-aware social response on app stores, X, and Reddit with PII and disclosure controls.",
      },
    ],
  },
  {
    pattern: "split-image",
    eyebrow: "Why Us",
    heading: "Why Choose Contact Center USA for Social Support BPO",
    image: "/images/cc-management.jpg",
    imagePosition: "right",
    body: [
      "Most social media CS outsourcing vendors either use offshore teams that miss cultural nuance or small boutique shops that can't scale through a real crisis. Response lag and off-brand replies erode the brand equity your marketing team paid to build.",
      "Contact Center USA is different: a 100% US-based social support BPO partner with domestic specialists, 24/7 surge capacity, and deep integrations into Sprinklr, Sprout Social, Khoros, and Hootsuite. We work inside your playbooks, under your brand, with the speed the feed demands.",
    ],
    bullets: [
      "100% US-based social specialists — native English and culturally fluent",
      "24/7/365 coverage with surge capacity for viral spikes and campaigns",
      "Certified on Sprinklr, Sprout Social, Khoros, Hootsuite, Salesforce Service Cloud",
      "Tiered escalation to comms, legal, and exec teams with pre-approved macros",
      "Unified reporting on response time, sentiment, CSAT, and recurring themes",
    ],
  },
  {
    pattern: "dark-cta",
    eyebrow: "Get Started",
    heading: "Ready to evaluate a better social media customer support partner?",
    accent: "better social media customer support",
    body: "If your social inbox is backed up, your app-store reviews are unanswered, or your brand is one viral thread from a crisis, request a free social support assessment. We'll benchmark response time, sentiment, and coverage before you change vendors.",
    ctaLabel: "Request a Free Consultation",
    ctaHref: "/contact",
  },
];

export default function Page() {
  return <Content seoContent={seoContent} />;
}
