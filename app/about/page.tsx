import Image from "next/image";
import { Card } from "@/components/ui/card";
import { pageMetadata } from "@/lib/metadata";
import {
  CallToAction,
  FeatureGrid,
  LogoGrid,
  PageHero,
  Section,
} from "../components/PageSections";
import Timeline from "../components/Timeline";

export const metadata = pageMetadata(
  "About Us",
  "Meet Technoledge: our vision, mission, culture, history and the team helping institutions and students across India.",
  "/about",
);

const values = [
  {
    icon: "visibility",
    title: "Our Vision",
    description:
      "Build strong customer relationships through exceptional service with integrity, honesty and fairness, while respecting deadlines and budgets.",
  },
  {
    icon: "flag",
    title: "Our Mission",
    description:
      "Deliver work that is agile, on time, high in quality and cost-effective, supported by a team that never stops learning.",
  },
  {
    icon: "diversity_3",
    title: "Our Culture",
    description:
      "We value capable, forward-looking self-starters, and we recognise the talent that helps us achieve our shared goals.",
  },
];

const team = [
  {
    name: "Anand Thakur",
    image: "/images/team/anand-thakur.webp",
    role: "Founder",
    bio: "Leads financial and corporate development, and is passionate about closing the skills gap in education.",
  },
  {
    name: "Dr. Vikas Dhawan",
    image: "/images/team/vikas-dhawan.webp",
    role: "Chief Operating Officer",
    bio: "Brings an academic and operations background to our cross-functional learning and development teams.",
  },
  {
    name: "Dr. Sandeep Inamdar",
    image: "/images/team/sandeep-inamdar.webp",
    role: "Key Advisor",
    bio: "Advises on Project Based Learning. Former steering committee member of a European Commission project under Erasmus Mundus.",
  },
  {
    name: "GN Wang",
    image: "/images/team/gn-wang.webp",
    role: "Resource Advisor",
    bio: "CEO of Hans Robot. Provides strategic advice on AI-based market research and business relations.",
  },
  {
    name: "Rehan Haque",
    image: "/images/team/rehan-haque.webp",
    role: "IT Lead",
    bio: "Leads the IT team and ERP software, covering development, web design and product design.",
  },
  {
    name: "Satyanshu Srivastava",
    image: "/images/team/satyanshu-srivastava.webp",
    role: "Strategic Manager",
    bio: "Guides brand, product and advertising strategy across consumer and enterprise work.",
  },
  {
    name: "Mohit Dhawan",
    image: "/images/team/mohit-dhawan.webp",
    role: "Strategic Manager",
    bio: "Aligns growth strategy with our mission to deliver agile, high-quality technology solutions.",
  },
  {
    name: "Shweta Jha",
    image: "/images/team/shweta-jha.webp",
    role: "Talent Acquisition Manager",
    bio: "Oversees human resources, talent acquisition and development, and employee experience.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Empowering Excellence">
        We are a company with an Indian mind, an Indian heart and an Indian
        soul. Through applied education and well-equipped labs, we prepare
        students to meet global challenges with confidence.
      </PageHero>
      <Section title="What Drives Us" alt>
        <FeatureGrid items={values} />
      </Section>
      <Section title="Our Story" id="story">
        <Timeline />
      </Section>
      <Section
        title="Our Team"
        intro="The people who have shaped our growth."
        id="team"
        alt
      >
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((person) => (
            <li key={person.name}>
              <Card className="h-full gap-2 p-6 rounded-2xl bg-surface border-accent/10 text-center items-center">
                <Image
                  src={person.image}
                  alt=""
                  width={112}
                  height={112}
                  className="w-28 h-28 rounded-full object-cover border-4 border-accent/20 mb-2"
                />
                <h3 className="font-bold text-lg text-text-primary">
                  {person.name}
                </h3>
                <p className="text-sm font-bold text-accent">{person.role}</p>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {person.bio}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Registrations and Affiliations" id="registrations">
        <LogoGrid
          logos={[
            { name: "MSME", src: "/images/registrations/msme.webp" },
            {
              name: "Startup India",
              src: "/images/registrations/startup.webp",
            },
            {
              name: "Government e-Marketplace",
              src: "/images/registrations/gem.webp",
            },
            {
              name: "National Skill Development Corporation",
              src: "/images/registrations/nsdc.webp",
            },
            {
              name: "Telecom Sector Skill Council",
              src: "/images/registrations/tssc.webp",
            },
            { name: "UPDESCO", src: "/images/registrations/updesco.webp" },
            { name: "ASME", src: "/images/registrations/asme.webp" },
            { name: "ISO 9001:2015", src: "/images/registrations/iso.webp" },
          ]}
        />
      </Section>
      <CallToAction
        title="Work with us"
        text="Bring applied learning and industry connections to your institution."
      />
    </>
  );
}
