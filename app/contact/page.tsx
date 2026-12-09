import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo-config";
import { ContactHero } from "./ContactHero";
import { ContactFormSection } from "./ContactFormSection";

const title = "Get a Call Center Outsourcing Quote | Contact Center USA";
const description =
  "Request a call center outsourcing quote from a US-based team. Share your call volume, channels, hours and start date, and we reply within one business day.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  ...pageMeta(title, description, "/contact"),
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactFormSection />
    </>
  );
}
