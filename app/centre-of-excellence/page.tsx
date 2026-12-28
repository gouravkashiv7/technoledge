import { pageMetadata } from "@/lib/metadata";
import InnovationLabs from "../components/InnovationLabs";
import {
  CallToAction,
  FeatureGrid,
  PageHero,
  Section,
  TagList,
} from "../components/PageSections";
import Testimonials from "../components/Testimonials";

export const metadata = pageMetadata(
  "Centre of Excellence",
  "Smart labs, applied research and career development for academic institutions, delivered through the Technoledge Centre of Excellence.",
  "/centre-of-excellence",
);

const pillars = [
  {
    icon: "lightbulb",
    title: "Discover Innovation",
    description:
      "Innovators and problem solvers work together on challenges faced by industry, NGOs, government and small businesses.",
  },
  {
    icon: "rocket_launch",
    title: "Incubate Business",
    description:
      "Entrepreneurs get the resources, connections and expertise to test, validate and grow their ideas.",
  },
  {
    icon: "school",
    title: "Accelerate Learning",
    description:
      "Smart learning tools and expert coaching prepare students for competitive exams and corporate interviews.",
  },
];

const equipment = [
  "3D printers",
  "3D scanners",
  "Advanced workstations",
  "Humanoid robots",
  "Robotic linkages",
  "Automation devices",
  "Virtual reality",
  "Synthesizers",
  "Incubators",
  "Microscopes",
  "Sensors",
  "IoT equipment",
  "Smart materials",
  "Tools and equipment",
];

const careers = [
  {
    icon: "engineering",
    title: "Problem Based Learning",
    description:
      "Students work in groups with industry to solve complex, real-world problems.",
  },
  {
    icon: "badge",
    title: "Internships",
    description:
      "On-the-job experience helps students become more employable and progress faster.",
  },
  {
    icon: "flight_takeoff",
    title: "Study Abroad",
    description:
      "Counselling helps students choose a university that suits their goals, aptitude and interests.",
  },
  {
    icon: "handshake",
    title: "Placements",
    description:
      "Our corporate network helps institutions create more placement opportunities.",
  },
];

const testimonials = [
  {
    name: "Dr. Rohit Garg",
    initials: "RG",
    role: "Director, MIT Moradabad",
    quote:
      "I was impressed with the knowledge of the faculty and staff at Technoledge. COE has helped us to improve the standard of education here at MIT.",
  },
  {
    name: "Dr. Sunil Kota",
    initials: "SK",
    role: "Chairman, RIT Berhampur",
    quote:
      "I was thoroughly impressed with the amount of activities and educational resources that are available with COE. The approach they take with each student to ensure their success is unparalleled.",
  },
  {
    name: "Dr. Vivek Pandey",
    initials: "VP",
    role: "HMRIT, New Delhi",
    quote:
      "COE has helped in credit points for consultancy projects in all departments. We are thankful for their services.",
  },
];

export default function CentreOfExcellencePage() {
  return (
    <>
      <PageHero
        eyebrow="Centre of Excellence"
        title="Research and learning, on campus"
      >
        The Centre of Excellence for Multi-disciplinary Research gives academic
        institutions an advanced, on-demand environment for scientific discovery
        and practical learning.
      </PageHero>
      <Section title="Turn Ideas Into Reality" id="research" alt>
        <FeatureGrid items={pillars} />
      </Section>
      <Section
        title="Inside the Smart Lab"
        intro="Equipment for hands-on projects across disciplines. Our course design puts 60% of learning into practice."
        id="smart-labs"
      >
        <TagList items={equipment} />
      </Section>
      <Section
        title="Career Development and Placement"
        intro="Skills, guidance and industry exposure that support students beyond the classroom."
        id="career-development"
        alt
      >
        <FeatureGrid items={careers} columns={4} />
      </Section>
      <InnovationLabs />
      <Testimonials items={testimonials} />
      <CallToAction
        title="Set up a Centre of Excellence"
        href="/contact?topic=centre-of-excellence"
        text="Talk to us about bringing a smart lab to your institution."
      />
    </>
  );
}
