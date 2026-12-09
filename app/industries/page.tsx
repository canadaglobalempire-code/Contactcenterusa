import IndustriesPage from "./IndustriesPage";
import { pageMeta } from "@/lib/seo-config";

const title = "Call Center Services by Industry | US-Based Agents";
const description =
  "US-based call center services for healthcare, insurance, finance, retail, ecommerce, home services, legal and 50+ industries. Compare programs, get a quote.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/industries" },
  ...pageMeta(title, description, "/industries"),
};

export default function Page() {
  return <IndustriesPage />;
}
