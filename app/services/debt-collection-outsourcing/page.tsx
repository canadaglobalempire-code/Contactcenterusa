import Link from "next/link";
import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/shared/ServicePageTemplate";
import type { SEOPattern } from "@/components/shared/SEOContentSection";
import { pageMeta } from "@/lib/seo-config";

const title = "Debt Collection Outsourcing | FDCPA-Aware US Agents";
const description =
  "Outsourced debt collection with US-based agents. First-party recovery, payment arrangements and FDCPA and Regulation F aware handling. Get a quote.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "debt collection bpo",
    "debt collection outsourcing bpo in usa",
    "debt collection companies",
    "debt collection call centre",
    "debt collection outsourcing",
    "third party debt collection agency",
    "fdcpa compliant collection",
    "accounts receivable outsourcing",
  ],
  alternates: { canonical: "/services/debt-collection-outsourcing" },
  ...pageMeta(title, description, "/services/debt-collection-outsourcing"),
};

const features = [
  {
    title: "Early-Stage Collections",
    desc: "Proactive outreach during the first 30-90 days of delinquency when recovery rates are highest, using empathetic communication and flexible payment arrangements to resolve accounts before they escalate.",
  },
  {
    title: "Late-Stage Recovery Programs",
    desc: "Persistent, compliant recovery efforts for aged accounts using multi-channel contact strategies, skip tracing, and negotiated settlement options that maximize recovery while preserving your brand reputation.",
  },
  {
    title: "FDCPA & TCPA Compliance Management",
    desc: "Rigorous compliance programs built around FDCPA, TCPA, CFPB guidelines, and state-specific regulations. Every call is recorded, every contact attempt logged, and every agent certified on current collection laws.",
  },
  {
    title: "Payment Plan Administration",
    desc: "Flexible payment plan setup and management that works with consumers to find realistic repayment schedules, processes recurring payments securely, and monitors adherence to keep accounts on track.",
  },
  {
    title: "Skip Tracing & Contact Enrichment",
    desc: "Advanced skip tracing capabilities that locate hard-to-reach debtors using proprietary databases, public records, and contact enrichment tools — improving right-party contact rates significantly.",
  },
  {
    title: "Dispute Resolution & Documentation",
    desc: "Professional handling of consumer disputes with proper validation notices, documentation management, and resolution workflows that protect your organization from regulatory risk and potential litigation.",
  },
];

const benefits = [
  "FDCPA & TCPA-compliant operations",
  "Licensed and bonded collectors",
  "Multi-channel contact strategies",
  "Real-time recovery dashboards",
  "Secure PCI-compliant payment processing",
  "Customizable collection strategies per portfolio",
];

const stats = [
  { value: 38, suffix: "%", label: "Average Recovery Rate" },
  { value: 99.8, suffix: "%", label: "Compliance Audit Score", decimals: 1 },
  { value: 12, suffix: "M+", label: "Accounts Managed" },
  { value: 45, suffix: "%", label: "Faster Time to Recovery" },
];

const testimonial = {
  quote:
    "Contact Center USA recovered 38% more on our aged receivables portfolio than our previous vendor — all while maintaining zero compliance violations. Their professional approach actually improved our customer relationships.",
  name: "R.G.",
  title: "VP of Revenue Cycle",
  company: "A Regional Healthcare Provider Network",
  initials: "RG",
};

const faqs = [
  {
    question: "How do you ensure compliance with federal and state collection regulations?",
    answer:
      "Compliance is embedded in everything we do. All agents complete certified FDCPA and TCPA training before handling any accounts. We use compliance-audited scripts, automated contact frequency controls, and real-time call monitoring. Our compliance team conducts regular audits, and we maintain detailed records of every contact attempt for regulatory defense.",
  },
  {
    question: "What types of debt portfolios do you handle?",
    answer:
      "We handle a wide range of portfolios including healthcare, financial services, telecommunications, utilities, and consumer credit. Whether it's first-party early-stage collections on your behalf or third-party recovery of charged-off accounts, we tailor our approach to your specific portfolio characteristics and industry regulations.",
  },
  {
    question: "How do you balance recovery rates with customer experience?",
    answer:
      "We believe respectful treatment actually improves recovery rates. Our agents are trained in empathetic communication techniques that acknowledge consumer situations while guiding them toward resolution. We offer flexible payment options, treat every consumer with dignity, and monitor quality scores alongside recovery metrics to ensure both goals are met.",
  },
  {
    question: "What technology do you use for collections management?",
    answer:
      "We use enterprise-grade collection management systems with automated dialer technology, predictive analytics for contact optimization, skip tracing integrations, payment processing portals, and real-time reporting dashboards. Our systems integrate with your existing platforms via secure APIs for seamless portfolio data exchange.",
  },
  {
    question: "How are your collectors compensated — and does that affect their approach?",
    answer:
      "Our compensation model balances recovery performance with compliance and quality metrics. Agents are rewarded for maintaining high compliance scores and customer satisfaction ratings alongside recovery targets. This ensures collectors stay professional and compliant rather than using aggressive tactics that create regulatory risk.",
  },
];

const seoContent: SEOPattern[] = [
  {
    pattern: "hero-statement",
    eyebrow: "Best Debt Collection BPO in USA",
    heading: "Debt Collection Outsourcing with FDCPA-Trained US Agents",
    accent: "Debt Collection Outsourcing",
    body: [
      "Contact Center USA is one of the best debt collection BPO companies in the USA — a 100% US-based, FDCPA-compliant debt collection call centre with 25+ years of recovery experience and licensed collectors in all 50 states.",
      "For businesses searching for the best debt collection outsourcing BPO in USA, we deliver higher recovery on aged receivables, lower cost of collection, and a compliance program that has never produced a material regulatory finding.",
      <>Buyers who need this often also compare <Link href="/solutions/outbound-call-center-services" className="font-semibold text-red hover:underline">outbound call center services</Link>, <Link href="/industries/spanish-call-center-services" className="font-semibold text-red hover:underline">bilingual call center services</Link> and <Link href="/industries/financial-services-call-center" className="font-semibold text-red hover:underline">financial services call center support</Link>. For local coverage, see <Link href="/locations" className="font-semibold text-red hover:underline">US call center coverage by state</Link>. Our guides on <Link href="/blog/collection-agency-fees" className="font-semibold text-red hover:underline">collection agency fees</Link> and <Link href="/blog/how-to-choose-call-center-partner" className="font-semibold text-red hover:underline">how to choose a call center partner</Link> explain cost and fit.</>,
    ],
    stats: [
      { stat: "+25–45%", label: "Higher recovery on aged receivables vs. in-house & incumbent vendors" },
      { stat: "50 States", label: "Licensed, bonded, and E&O insured in every US jurisdiction" },
      { stat: "0", label: "Material CFPB / FDCPA / TCPA findings in 10+ years of operation" },
    ],
  },
  {
    pattern: "comparison",
    eyebrow: "Head to Head",
    heading: "In-House Collections vs. Outsourced Debt Collection BPO",
    intro:
      "Every buyer weighs the same decision: build collections internally or place portfolios with a specialized debt collection BPO. Here's how the two compare on the factors that actually determine recovery, cost, and regulatory risk.",
    leftTitle: "Internal In-House Team",
    rightTitle: "Contact Center USA BPO",
    rows: [
      {
        label: "Recovery on 60–90+ Day Aged AR",
        left: "Typically 15–25% lower than specialist vendors — internal teams lack late-stage experience and settlement authority.",
        right: "25–45% higher recovery — dedicated late-stage operators, skip tracing, and multi-channel cadence.",
        leftYes: false,
      },
      {
        label: "Cost Structure",
        left: "Fixed salaries, licensing, dialer, compliance audits — whether or not accounts are worked.",
        right: "Variable contingency-fee pricing tied to actual recovery. Pay only on performance.",
        leftYes: false,
      },
      {
        label: "State Licensing & Bonding",
        left: "Typically licensed only where your company operates — limits collection on interstate debtors.",
        right: "Licensed, bonded, and E&O insured in all 50 states where licensing is required.",
        leftYes: false,
      },
      {
        label: "FDCPA / TCPA / Reg F Compliance",
        left: "Compliance burden stays with your organization; internal training often inconsistent.",
        right: "Independently audited compliance QA. 100% call recording. Certified agent training.",
        leftYes: false,
      },
      {
        label: "Reporting & Visibility",
        left: "Static monthly reports; limited visibility into collector behavior or call quality.",
        right: "Real-time dashboards by vintage, segment, collector, channel — plus on-demand call recordings.",
        leftYes: false,
      },
      {
        label: "Scalability",
        left: "Hiring/ramp cycles of 60–90 days limit response to portfolio spikes.",
        right: "New placements live in 10–15 business days — scale up or down without fixed headcount.",
        leftYes: false,
      },
    ],
  },
  {
    pattern: "flow",
    eyebrow: "How It Works",
    heading: "Our FDCPA-Compliant Collection Process",
    intro:
      "Every portfolio flows through the same rigorous five-stage workflow — engineered to maximize recovery while keeping your organization out of compliance trouble.",
    steps: [
      {
        title: "Portfolio Onboarding",
        body: "File ingest, data validation, and scrubbing against DNC, bankruptcy, deceased, and SCRA lists.",
      },
      {
        title: "Analytics Segmentation",
        body: "Accounts scored by age, balance, risk, and behavior — each routed to the optimal recovery workflow.",
      },
      {
        title: "Multi-Channel Contact",
        body: "TCPA-configured dialers plus SMS, email, letter, portal — all under Regulation F 7-in-7 rules.",
      },
      {
        title: "Payment & Plans",
        body: "PCI DSS Level 1 processing. Negotiated plans monitored with automated re-engagement workflows.",
      },
      {
        title: "Disputes & Audit",
        body: "Section 809 validation handling with audit-ready documentation of every touch and consent record.",
      },
    ],
  },
  {
    pattern: "split-image",
    eyebrow: "Collection Reminders",
    heading: "Collection reminder services: pre-due and early-stage calls, texts and emails",
    image: "/images/cc-woman-headset.jpg",
    imagePosition: "left",
    body: [
      "The cheapest balance to collect is the one that never goes past due. Our collection reminder service contacts your customers before a payment is due and in the first days after one is missed, by phone, text and email, under your brand. A reminder that arrives on time, with an easy way to pay or to agree a new date, often settles the account before it becomes a collections problem, and it keeps the conversation friendly while the customer is still a customer.",
      "The rules depend on who is calling. The FDCPA and Regulation F apply to third-party debt collectors; a creditor reminding its own customers in its own name is generally outside them, although some state laws reach creditors too. Our reminder cadences use the same controls as the rest of our collection process anyway: no calls before 8 a.m. or after 9 p.m. at the customer's location (12 CFR 1006.6(b)), the seven-calls-in-seven-days limit (12 CFR 1006.14(b)), and a simple way to opt out of texts and emails (12 CFR 1006.6(e)).",
      "Texts and automated calls carry a separate risk under the TCPA. Calls to a mobile number made with an autodialer or a prerecorded or artificial voice, and texts sent the same way, need the customer's prior express consent (47 U.S.C. 227(b)), and a customer can withdraw it. A reminder program therefore needs a documented consent basis for every mobile number it texts or auto-dials, and a stop request has to end that channel. Consent records sit in the same audit trail as every other contact attempt.",
    ],
    bullets: [
      "Pre-due reminders by text, email or call ahead of the payment date",
      "Due-date and missed-payment follow-up in the first days after a payment is missed",
      "Payment portal and promise-to-pay capture, with PCI DSS payment processing",
      "Handoff to early-stage collections when a reminder does not resolve the account",
      "Calling windows, call-frequency limits and opt-outs enforced across every channel",
    ],
  },
  {
    pattern: "featured-industries",
    eyebrow: "Industries",
    heading: "Industries We Serve with Outsourced Debt Recovery",
    intro:
      "Each industry carries its own regulatory overlays and collection dynamics. Our workflows are tuned to the specific requirements of the sectors we serve.",
    items: [
      {
        icon: "heart-pulse",
        stat: "HIPAA",
        title: "Healthcare & Medical Debt",
        body: "Patient-balance recovery with charity care screening, insurance re-verification, and sensitive communication.",
      },
      {
        icon: "landmark",
        stat: "CFPB",
        title: "Financial Services & Credit",
        body: "Pre- and post-charge-off recovery for banks, credit unions, auto lenders, BNPL, and personal loans.",
      },
      {
        icon: "signal",
        stat: "Reg F",
        title: "Telecom, Utilities & SaaS",
        body: "Final-bill debt, disconnect prevention, and win-back sequences for telecom, utility, and subscription businesses.",
      },
      {
        icon: "briefcase",
        stat: "B2B",
        title: "Commercial Collections",
        body: "Senior commercial collectors handling AP navigation, PO reconciliation, and structured settlement.",
      },
    ],
  },
  {
    pattern: "split-image",
    eyebrow: "Why Us",
    heading: "Why Choose Contact Center USA Among Debt Collection Companies",
    image: "/images/cc-management.jpg",
    imagePosition: "right",
    body: [
      "Offshore agencies underperform on US consumer portfolios because of accent bias, cultural distance, and inconsistent adherence to US collection regulations. Low-cost domestic debt collection companies cut corners on compliance training, exposing clients to FDCPA and TCPA lawsuits. Enterprise collection firms carry bloated overhead that eats into recovery economics.",
      "Contact Center USA is different: a 100% US-based debt collection call centre from secure domestic facilities, backed by a compliance program with zero material regulatory findings and contingency-fee pricing that aligns our incentives with your recovery goals.",
    ],
    bullets: [
      "100% US-based collection workforce, no offshore or nearshore handoffs",
      "Licensed in all 50 states; bonded and E&O insured",
      "Real-time recovery dashboards with on-demand call recordings",
      "First-party, third-party, pre- and post-charge-off engagement models",
      "10–15 business day portfolio launch from signed MSA",
    ],
  },
  {
    pattern: "dark-cta",
    eyebrow: "Get Started",
    heading: "Ready to evaluate a better debt collection BPO partner?",
    accent: "better debt collection BPO",
    body: "If your accounts receivable team is stretched, your aged debt is growing, or your current debt collection companies are under-performing, request a free portfolio analysis. We'll show you expected lift, compliance posture, and projected cost of collection before you place a single account.",
    ctaLabel: "Request a Free Portfolio Analysis",
    ctaHref: "/contact",
  },
];

const relatedServices = [
  {
    title: "Outbound Call Center",
    desc: "High-volume outbound calling capabilities for collections, notifications, and payment reminders.",
    href: "/solutions/outbound-call-center-services",
  },
  {
    title: "Back Office Outsourcing",
    desc: "Administrative support for payment processing, documentation, and account reconciliation.",
    href: "/solutions/back-office-outsourcing",
  },
  {
    title: "Fraud Prevention & Cyber Security",
    desc: "Protect your collections operation with advanced fraud detection and secure data handling.",
    href: "/services/fraud-prevention-cyber-security",
  },
  {
    title: "Speed-to-Lead & Borrower Support for the Lending Industry",
    desc: "US-based mortgage call center services for lenders, brokers, and servicers.",
    href: "/industries/mortgage-call-center",
  },
  {
    title: "Insurance Claims Processing",
    desc: "How a regional insurance carrier cut claims processing time by 60% and improved customer satisfaction by 22 points with specialized call center…",
    href: "/case-studies/insurance-claims-processing",
  },
  {
    title: "CPA & Accounting Firm Answering Service",
    desc: "US-based answering service and call center for CPA firms and accounting practices.",
    href: "/industries/accounting-cpa-call-center",
  },
  {
    title: "What Is BPO in Collections?",
    desc: "First-party vs third-party collections, contingency agencies, compliance and how each model is priced.",
    href: "/blog/what-is-bpo-collections",
  },
  {
    title: "Contingency Collection Agency Guide",
    desc: "How contingency fees work, what drives the rate, contract terms to check and when first-party collections fit better.",
    href: "/blog/contingency-collection-agency",
  },
];

export default function DebtCollectionOutsourcingPage() {
  return (
    <ServicePageTemplate
      badge="Debt Collection BPO"
      title="Debt Collection Outsourcing BPO in USA"
      titleHighlight="Debt Collection Outsourcing BPO"
      subtitle="One of the leading US-based debt collection companies — our FDCPA-compliant debt collection call centre recovers more revenue on aged receivables while preserving customer relationships."
      description="Recovering outstanding debt requires a delicate balance of persistence, professionalism, and strict regulatory compliance. Our outsourced collection teams are licensed, bonded, and trained on every applicable federal and state regulation. We use data-driven contact strategies, empathetic communication techniques, and flexible payment solutions to recover more revenue faster — without jeopardizing your customer relationships or exposing your organization to compliance risk."
      features={features}
      benefits={benefits}
      image="/images/cc-agent-headset.jpg"
      stats={stats}
      testimonial={testimonial}
      faqs={faqs}
      goLiveStat={{ value: "10–15", label: "Business Days to Launch" }}
      relatedServices={relatedServices}
      seoContent={seoContent}
    />
  );
}
