import Link from "next/link";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { clients } from "@/lib/organisations";
import { employerQuotes } from "@/lib/testimonials";
import {
  CallToAction,
  FactRow,
  FeatureList,
  LogoGrid,
  PageHero,
  Quotes,
  Section,
  Steps,
  TagList,
} from "../components/PageSections";

export const metadata = pageMetadata(
  "Workeva Recruitment & Campus Hiring",
  "Workeva connects employers with screened and trained candidates through assessments, upskilling and campus placement drives in ten Indian cities.",
  "/workeva",
);

const process = [
  {
    title: "Screening",
    description:
      "We review resumes and interview candidates to match their skills, projects and qualifications to the role.",
  },
  {
    title: "Upskilling",
    description:
      "Selected candidates train for 30 to 45 days at our research lab, with food and lodging provided. Technoledge covers the cost.",
  },
  {
    title: "Joining",
    description:
      "Candidates are certified and relocated to the company to begin work.",
  },
];

const facts = [
  { value: "50+", label: "HR experts in the community" },
  { value: "30\u201345 days", label: "Training before joining" },
  { value: "15%", label: "Of pre-screened candidates go on to training" },
  { value: "10", label: "Cities where we recruit" },
];

const benefits = [
  {
    title: "Sourcing tools",
    description: "Tools that help recruiters fill vacancies in less time.",
  },
  {
    title: "Online assessments",
    description: "Tests run on our in-house platform.",
  },
  {
    title: "Selective training",
    description:
      "Only 15% of pre-screened candidates move on to role-based training.",
  },
  {
    title: "Campus drives",
    description: "Pool campus drives with academic partners across India.",
  },
  {
    title: "Clear feedback",
    description:
      "Impartial feedback at each stage helps both sides decide with confidence.",
  },
  {
    title: "No fee for employers",
    description: "We do not charge employers for fresher hiring or assessment.",
  },
];

const cities = [
  "New Delhi",
  "Kolkata",
  "Chennai",
  "Bengaluru",
  "Vadodara",
  "Pune",
  "Patna",
  "Lucknow",
  "Bhubaneswar",
  "Jaipur",
];

export default function WorkevaPage() {
  return (
    <>
      <PageHero
        eyebrow="Workeva"
        title="Talent acquisition and recruitment"
        image={{
          src: "/images/events/rit-campus-drive.webp",
          alt: "Students in a full hall during a campus drive at RIT, Berhampur",
        }}
        actions={
          <>
            <Button asChild>
              <Link href="/contact?topic=hiring">Discuss your vacancies</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/careers">Apply for work</Link>
            </Button>
          </>
        }
      >
        Workeva connects employers and candidates through a community of over 50
        HR experts, with screening, assessment and training before joining.
      </PageHero>
      <FactRow items={facts} />
      <Section
        title="How it works"
        intro="Three stages take a candidate from a first conversation to a desk at your company."
        id="process"
      >
        <Steps items={process} />
      </Section>
      <Section title="For employers" id="employers" alt>
        <FeatureList items={benefits} columns={3} />
      </Section>
      <Section title="Where we recruit" split>
        <TagList items={cities} />
      </Section>
      <Section title="What employers say" alt>
        <Quotes items={employerQuotes} />
      </Section>
      <Section title="Organisations we have worked with">
        <LogoGrid
          logos={clients}
          rest="Among more than 200 corporate partners"
        />
      </Section>
      <CallToAction
        title="Hire with Workeva"
        href="/contact?topic=hiring"
        text="Tell us about the roles, skills and locations you need."
        label="Discuss your vacancies"
      />
    </>
  );
}
