import type { Metadata } from "next";
import Content from "./Content";
import { pageMeta } from "@/lib/seo-config";

const title = "Financial Call Center Outsourcing | Banks, Lenders & CUs";
const description =
  "Financial call center outsourcing for banks, credit unions and lenders: account servicing, payments, loan support and collections with US-based agents.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "financial call center services",
    "financial services bpo usa",
    "banking call center outsourcing",
    "pci compliant call center",
    "collections outsourcing",
    "credit union call center",
    "insurance call center outsourcing",
    "healthcare revenue cycle bpo",
  ],
  alternates: { canonical: "/solutions/financial-call-center-services" },
  ...pageMeta(title, description, "/solutions/financial-call-center-services"),
};

export default function Page() {
  return <Content />;
}
