import { buildAEOBlogPostingSchema } from "@/lib/aeo";
import type { Metadata } from "next";
import Content from "./Content";
import { articleMeta } from "@/lib/seo-config";

const title = "Call Center Outsourcing Cost Guide";
const description =
  "How much does call center outsourcing cost? Pricing models, per-hour and per-seat rates, and what drives the price. Get a custom quote.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/call-center-outsourcing-cost" },
  ...articleMeta(title, description, "/blog/call-center-outsourcing-cost"),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildAEOBlogPostingSchema({
              url: "https://contactcenterusa.com/blog/call-center-outsourcing-cost",
              headline: "Call Center Outsourcing Cost: Complete Guide",
              description: "Comprehensive breakdown of call center outsourcing costs. Compare onshore, nearshore, and offshore pricing models, hidden fees, and ROI calculations to make a data-driven outsourcing decision.",
              datePublished: "2026-04-01",
              image: "https://contactcenterusa.com/images/hd-agents-working.jpg",
            })),
        }}
      />
      <Content />
    </>
  );
}
