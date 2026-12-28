import { pageMetadata } from "@/lib/metadata";
import {
  CallToAction,
  FeatureGrid,
  PageHero,
  Section,
  Steps,
  TagList,
} from "../components/PageSections";
import Testimonials from "../components/Testimonials";
import TrustedPartners from "../components/TrustedPartners";

export const metadata = pageMetadata(
  "Workeva Recruitment",
  "Workeva connects employers with screened, upskilled candidates through assessments, training and campus placement drives across India.",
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
      "Candidates are certified and relocated to the company to begin their corporate career.",
  },
];

const benefits = [
  {
    icon: "manage_search",
    title: "Automated Sourcing",
    description: "Tools that help recruiters fill vacancies faster.",
  },
  {
    icon: "quiz",
    title: "Online Test Platform",
    description: "Our in-house portal gives you reliable, easy assessments.",
  },
  {
    icon: "trending_up",
    title: "Upskilled Candidates",
    description:
      "Only 15% of pre-screened candidates move on to role-based training.",
  },
  {
    icon: "groups",
    title: "Campus Drives",
    description: "Pool campus drives with academic partners across India.",
  },
  {
    icon: "bolt",
    title: "Express Hiring",
    description:
      "Impartial feedback at each stage helps both sides decide with confidence.",
  },
  {
    icon: "payments",
    title: "No Fee for Employers",
    description: "We don't charge employers for fresher hiring or assessment.",
  },
];

const cities = [
  "New Delhi",
  "Kolkata",
  "Chennai",
  "Bangalore",
  "Vadodara",
  "Pune",
  "Patna",
  "Lucknow",
  "Bhubaneswar",
  "Jaipur",
];

const testimonials = [
  {
    name: "Puneet Bansal",
    image: "/images/testimonials/puneet-bansal.webp",
    role: "Tech Mahindra",
    quote:
      "Technoledge team is my Go To company for all expertise I could envisage in Human Resource Management.",
  },
  {
    name: "Priyanka Choudhary",
    image: "/images/testimonials/priyanka-choudhary.webp",
    role: "Capgemini",
    quote:
      "We have worked with Technoledge team for a number of years sourcing candidates with coding skills and have an excellent working relationship.",
  },
  {
    name: "Garima Kochar",
    image: "/images/testimonials/garima-kochar.webp",
    role: "Ambuja Cements",
    quote:
      "I got the opportunity to work, in particular, with Technoledge on three projects for which the deliverables have been achieved with the full acceptance from our team.",
  },
];

export default function WorkevaPage() {
  return (
    <>
      <PageHero eyebrow="Workeva" title="Recruitment, reengineered">
        Workeva connects candidates and employers through a community of over 50
        HR experts, so both can make full use of their potential.
      </PageHero>
      <Section title="How It Works" id="process" alt>
        <Steps items={process} />
      </Section>
      <Section title="Why Employers Choose Us" id="employers">
        <FeatureGrid items={benefits} />
      </Section>
      <Section title="Our Network" intro="Our outreach across India." alt>
        <TagList items={cities} />
      </Section>
      <Testimonials items={testimonials} />
      <TrustedPartners />
      <CallToAction
        title="Looking for a job?"
        text="Send us your details and your CV."
        href="/careers"
        label="View Careers"
      />
      <CallToAction
        title="Hire with Workeva"
        href="/contact?topic=hiring"
        text="Tell us about your vacancies and we'll help you find the right people."
      />
    </>
  );
}
