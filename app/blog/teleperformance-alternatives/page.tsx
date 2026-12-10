import { buildAEOBlogPostingSchema } from "@/lib/aeo";
import type { Metadata } from "next";
import Content from "./Content";
import { articleMeta } from "@/lib/seo-config";

const title = "7 Teleperformance Alternatives for Mid-Market CX";
const description =
  "Compare flexible Teleperformance competitors for US-based support, omnichannel CX, contract fit, migration planning, and service quality.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/teleperformance-alternatives" },
  ...articleMeta(title, description, "/blog/teleperformance-alternatives"),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildAEOBlogPostingSchema({
              url: "https://contactcenterusa.com/blog/teleperformance-alternatives",
              headline: "Teleperformance Alternatives: 7 Better Options for Mid-Market",
              description: "Looking for a Teleperformance alternative? Compare 7 outsourcing partners by CX quality, service model, contract fit, and migration readiness.",
              datePublished: "2026-04-23",
              image: "https://contactcenterusa.com/images/cc-team-huddle.jpg",
            })),
        }}
      />
      <Content />
    </>
  );
}
