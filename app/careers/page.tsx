import Link from "next/link";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import {
  CallToAction,
  FeatureList,
  PageHero,
  Section,
  Steps,
} from "../components/PageSections";

export const metadata = pageMetadata(
  "Careers",
  "Work with Technoledge. Send your CV and tell us about the work you want to do.",
  "/careers",
);

const reasons = [
  {
    title: "Learning",
    description: "Continuous learning is part of how we work.",
  },
  {
    title: "Recognition",
    description: "We recognise and reward people who move our work forward.",
  },
  {
    title: "Development",
    description: "Your goals and the company\u2019s advance together.",
  },
];

const steps = [
  {
    title: "Introduce yourself",
    description: "Send your details, the role you want and your experience.",
  },
  {
    title: "Attach your CV",
    description: "Upload a PDF or Word file with your application.",
  },
  {
    title: "Hear from our team",
    description:
      "If there is a match, we will contact you about the next step.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Work on technology and education across India"
        actions={
          <Button asChild>
            <Link href="/contact?topic=job-application">Apply now</Link>
          </Button>
        }
      >
        We look for capable self-starters who want to improve education and
        skills in India.
      </PageHero>
      <Section title="Working here" split>
        <FeatureList items={reasons} columns={1} />
      </Section>
      <Section title="How to apply" alt>
        <Steps items={steps} />
      </Section>
      <CallToAction
        title="Send your application"
        text={`Technoledge never asks for money for a job offer. For questions, write to ${site.hrEmail}.`}
        href="/contact?topic=job-application"
        label="Apply now"
      />
    </>
  );
}
