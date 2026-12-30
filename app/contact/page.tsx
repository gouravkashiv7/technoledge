import { isEnquiryTopic } from "@/lib/enquiry";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import Enquiry from "../components/Enquiry";
import { PageHero, Section } from "../components/PageSections";

export const metadata = pageMetadata(
  "Contact",
  "Call, email or visit Technoledge in Knowledge Park I, Greater Noida.",
  "/contact",
);

export default async function ContactPage({
  searchParams,
}: PageProps<"/contact">) {
  const { topic } = await searchParams;

  return (
    <>
      <PageHero eyebrow="Contact" title="Discuss your requirements">
        Enquiries from institutions, businesses and individuals all reach us
        through this page.
      </PageHero>
      <Enquiry
        title="Send an enquiry"
        defaultTopic={isEnquiryTopic(topic) ? topic : undefined}
      />
      <Section title="Recruitment fraud notice" id="fraud-notice" split alt>
        <p className="text-lg">
          Technoledge never asks for money in exchange for a job offer. People
          sometimes pretend to represent companies, so check any message that
          asks for payment before you reply.
        </p>
        <p className="mt-4">
          To verify an offer, write to{" "}
          <a
            href={`mailto:${site.hrEmail}?subject=Verify%20an%20offer`}
            className="font-medium text-blue-700 underline underline-offset-4"
          >
            {site.hrEmail}
          </a>{" "}
          or call{" "}
          <a
            href={site.phone.href}
            className="whitespace-nowrap font-medium text-blue-700 underline underline-offset-4"
          >
            {site.phone.label}
          </a>
          .
        </p>
      </Section>
    </>
  );
}
