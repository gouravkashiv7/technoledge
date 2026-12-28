import { pageMetadata } from "@/lib/metadata";
import ContactSection from "../components/ContactSection";
import FraudAlert from "../components/FraudAlert";
import { PageHero } from "../components/PageSections";

export const metadata = pageMetadata(
  "Contact Us",
  "Call, email or visit Technoledge in Knowledge Park I, Greater Noida.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="We're available for innovation">
        Call us, send an email or visit our office in Greater Noida.
      </PageHero>
      <ContactSection />
      <FraudAlert />
    </>
  );
}
