import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import InnovationLabs from "../components/InnovationLabs";
import {
  CallToAction,
  FeatureGrid,
  LogoGrid,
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

const labPhotos = [
  {
    src: "/images/events/iec-lab.webp",
    alt: "Rows of computers in the lab at IEC Group of Institutions",
  },
  {
    src: "/images/events/ngf-lab.webp",
    alt: "Students in a session at the NGF College lab",
  },
];

const institutions = [
  { name: "NGF College", src: "/images/institutions/ngf.webp" },
  { name: "MIT Aurangabad", src: "/images/institutions/mit-aurangabad.webp" },
  {
    name: "SR Institute of Management and Technology",
    src: "/images/institutions/srimt.webp",
  },
  {
    name: "GNIOT Group of Institutions",
    src: "/images/institutions/gniot.webp",
  },
  { name: "Amity University", src: "/images/institutions/amity.webp" },
  {
    name: "Gujarat Technological University",
    src: "/images/institutions/gtu.webp",
  },
  { name: "Jamia Hamdard", src: "/images/institutions/jamia-hamdard.webp" },
  { name: "IIT Delhi", src: "/images/institutions/iit-delhi.webp" },
  { name: "IIT Madras", src: "/images/institutions/iit-madras.webp" },
  { name: "NIT Tiruchirappalli", src: "/images/institutions/nit-trichy.webp" },
  { name: "SRM Institute", src: "/images/institutions/srm.webp" },
  { name: "Vishwaniketan", src: "/images/institutions/vishwaniketan.webp" },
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
    image: "/images/testimonials/rohit-garg.webp",
    role: "Director, MIT Moradabad",
    quote:
      "I was impressed with the knowledge of the faculty and staff at Technoledge. COE has helped us to improve the standard of education here at MIT.",
  },
  {
    name: "Dr. Sunil Kota",
    image: "/images/testimonials/sunil-kota.webp",
    role: "Chairman, RIT Berhampur",
    quote:
      "I was thoroughly impressed with the amount of activities and educational resources that are available with COE. The approach they take with each student to ensure their success is unparalleled.",
  },
  {
    name: "Dr. Vivek Pandey",
    image: "/images/testimonials/vivek-pandey.webp",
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-12">
          {labPhotos.map((photo) => (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={1000}
              height={750}
              sizes="(min-width: 768px) 440px, 100vw"
              className="w-full aspect-4/3 object-cover rounded-2xl"
            />
          ))}
        </div>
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
      <Section title="Our Academic Clients" alt>
        <LogoGrid logos={institutions} />
      </Section>
      <Testimonials items={testimonials} />
      <CallToAction
        title="Set up a Centre of Excellence"
        href="/contact?topic=centre-of-excellence"
        text="Talk to us about bringing a smart lab to your institution."
      />
    </>
  );
}
