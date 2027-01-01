import { courses } from "@/lib/courses";
import { isEnquiryTopic } from "@/lib/enquiry";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import Enquiry from "../components/Enquiry";
import { PageHero, Section } from "../components/PageSections";

export const metadata = pageMetadata(
  "Contact Us in Greater Noida",
  "Call, email, message or visit Technoledge in Knowledge Park I, Greater Noida, to discuss a campus lab, training, recruitment or a technology project.",
  "/contact",
);

export default async function ContactPage({
  searchParams,
}: PageProps<"/contact">) {
  const { topic, course } = await searchParams;
  // Only names from our own list, so a link can't put other words in the form.
  const programme = courses.find(({ title }) => title === course);

  return (
    <>
      <PageHero eyebrow="Contact" title="Discuss your requirements">
        Institutions, businesses, students and job applicants all reach us here.
        Write, call or send a WhatsApp message.
      </PageHero>
      <Enquiry
        title="Send an enquiry"
        defaultTopic={isEnquiryTopic(topic) ? topic : undefined}
        defaultMessage={
          programme &&
          `I would like to know more about the ${programme.title} programme: dates, fees and how it is taught.`
        }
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
            className="font-medium text-link underline underline-offset-4"
          >
            {site.hrEmail}
          </a>{" "}
          or call{" "}
          <a
            href={site.phone.href}
            className="whitespace-nowrap font-medium text-link underline underline-offset-4"
          >
            {site.phone.label}
          </a>
          .
        </p>
      </Section>
    </>
  );
}
