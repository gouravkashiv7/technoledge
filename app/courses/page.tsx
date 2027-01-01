import Link from "next/link";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import CourseCatalogue from "../components/CourseCatalogue";
import {
  CallToAction,
  FeatureList,
  PageHero,
  Section,
} from "../components/PageSections";

export const metadata = pageMetadata(
  "Project-Based Technical Training & Courses",
  "Browse 56 project-based programmes in IT, engineering, architecture, management, commerce and science, taught online and on campus across India.",
  "/courses",
);

const benefits = [
  {
    title: "Practical",
    description: "Theory is applied in a working environment.",
  },
  {
    title: "Project-based",
    description:
      "Participants work on case studies and live projects with professional mentors.",
  },
  {
    title: "Certified",
    description: "Certificates carry a unique ID that can be verified online.",
  },
  {
    title: "Adaptable",
    description: "Institutions and companies can adapt the syllabus.",
  },
];

const support = [
  {
    title: "Credit courses",
    description:
      "Courses aligned to higher education curriculums, taught on your campus.",
  },
  {
    title: "Class recordings",
    description: "Recorded sessions support revision and project work.",
  },
  {
    title: "Progress tracking",
    description:
      "ERP support for projects, assessments, training, internships and placements.",
  },
  {
    title: "Laboratory training",
    description: "Hands-on access to an advanced research environment.",
  },
];

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Training"
        title="Technical training programmes built around projects"
        image={{
          src: "/images/events/solar-training.webp",
          alt: "Students working on a solar panel during installation training at CU Shah University",
        }}
        actions={
          <>
            <Button asChild>
              <Link href="#catalogue">Explore programmes</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/contact?topic=courses">Enquire</Link>
            </Button>
          </>
        }
      >
        Courses for students, faculty and professionals, taught by people from
        industry, online and on campus.
      </PageHero>
      <Section title="How we teach" split>
        <FeatureList items={benefits} />
      </Section>
      <Section
        title="Programme catalogue"
        intro="Filter by field, or search for a subject or a tool."
        id="catalogue"
        alt
      >
        <CourseCatalogue />
      </Section>
      <Section title="Support for institutions" split>
        <FeatureList items={support} />
      </Section>
      <Section title="Become a trainer" split alt>
        <p className="text-lg">
          We work with professionals who want to share their experience. Write
          to{" "}
          <a
            href={`mailto:${site.hrEmail}?subject=Trainer%20application`}
            className="font-medium text-link underline underline-offset-4"
          >
            {site.hrEmail}
          </a>{" "}
          with your field and a short summary of your work.
        </p>
      </Section>
      <CallToAction
        title="Discuss a training programme"
        href="/contact?topic=courses"
        text="Tell us who will take part and what they need to learn."
        label="Enquire"
      />
    </>
  );
}
