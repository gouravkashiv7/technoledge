import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import {
  CallToAction,
  FeatureGrid,
  PageHero,
  Section,
  Steps,
} from "../components/PageSections";

export const metadata = pageMetadata(
  "Careers",
  "Build your career with Technoledge. Send us your CV and tell us about the work you want to do.",
  "/careers",
);

const reasons = [
  {
    icon: "school",
    title: "Keep Learning",
    description: "A culture of continuous learning supports new ideas.",
  },
  {
    icon: "emoji_events",
    title: "Be Recognised",
    description: "We recognise and reward talent that helps us move forward.",
  },
  {
    icon: "diversity_3",
    title: "Grow Together",
    description: "Your goals and our shared vision advance side by side.",
  },
];

const steps = [
  {
    title: "Tell us about you",
    description: "Send your details, the role you want and your experience.",
  },
  {
    title: "Attach your CV",
    description: "Upload a PDF or Word file with your application.",
  },
  {
    title: "Hear from our team",
    description: "If there's a match, we'll contact you about the next step.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Build your future with us">
        We look for capable, forward-looking self-starters who want to improve
        education and skills in India.
      </PageHero>
      <Section title="Why Join Us" alt>
        <FeatureGrid items={reasons} />
      </Section>
      <Section title="How to Apply">
        <Steps items={steps} />
      </Section>
      <CallToAction
        title="Send your application"
        text={`Technoledge never asks for money for a job offer. Questions? Write to ${site.hrEmail}.`}
        href="/contact?topic=job-application"
        label="Apply Now"
      />
    </>
  );
}
