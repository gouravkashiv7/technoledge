import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import CourseCatalogue from "../components/CourseCatalogue";
import {
  CallToAction,
  FeatureGrid,
  PageHero,
  Section,
} from "../components/PageSections";

export const metadata = pageMetadata(
  "Courses",
  "Project Based Learning courses in IT, engineering, architecture, management, commerce and science, online and offline.",
  "/courses",
);

const benefits = [
  {
    icon: "build",
    title: "Practical",
    description: "Connect theory to its application in a working environment.",
  },
  {
    icon: "assignment",
    title: "Project Based",
    description:
      "Work on case studies and live projects with professional mentors.",
  },
  {
    icon: "verified",
    title: "Certified",
    description: "Certificates carry a unique ID that can be verified online.",
  },
  {
    icon: "tune",
    title: "Customised",
    description:
      "Institutions and companies can adapt the syllabus to their needs.",
  },
];

const support = [
  {
    icon: "menu_book",
    title: "Credit Courses",
    description:
      "In-house courses aligned to higher education curriculums, taught on your campus.",
  },
  {
    icon: "videocam",
    title: "Class Recordings",
    description: "Recorded sessions make revision and project work easier.",
  },
  {
    icon: "insights",
    title: "Progress Tracking",
    description:
      "ERP support for projects, assessments, training, internships and placements.",
  },
  {
    icon: "biotech",
    title: "Smart Lab Training",
    description: "Hands-on access to an advanced research environment.",
  },
];

export default function CoursesPage() {
  return (
    <>
      <PageHero eyebrow="Project Based Learning" title="Learn by building">
        Future-proof your career with practical courses taught by industry
        professionals, available online and offline.
      </PageHero>
      <Section title="Why Learn With Us" alt>
        <FeatureGrid items={benefits} columns={4} />
      </Section>
      <Section
        title="Course Catalogue"
        intro="Choose a field to find the courses that suit you."
        id="catalogue"
      >
        <CourseCatalogue />
      </Section>
      <Section title="Support for Institutions" alt>
        <FeatureGrid items={support} columns={4} />
      </Section>
      <CallToAction
        title="Join a course"
        href="/contact?topic=courses"
        text="Tell us what you want to learn and we'll help you get started."
        label="Enquire Now"
      />
      <CallToAction
        title="Become a trainer"
        text={`Share your experience and help people reach their potential. Write to ${site.hrEmail}.`}
        href={`mailto:${site.hrEmail}?subject=Trainer%20application`}
        label="Email Our Team"
      />
    </>
  );
}
