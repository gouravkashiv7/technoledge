import { Card } from "@/components/ui/card";
import { pageMetadata } from "@/lib/metadata";
import {
  CallToAction,
  FeatureGrid,
  PageHero,
  Section,
  TagList,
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
    initials: "AT",
    role: "Founder",
    bio: "Leads financial and corporate development, and is passionate about closing the skills gap in education.",
  },
  {
    name: "Dr. Vikas Dhawan",
    initials: "VD",
    role: "Chief Operating Officer",
    bio: "Brings an academic and operations background to our cross-functional learning and development teams.",
  },
  {
    name: "Dr. Sandeep Inamdar",
    initials: "SI",
    role: "Key Advisor",
    bio: "Advises on Project Based Learning. Former steering committee member of a European Commission project under Erasmus Mundus.",
  },
  {
    name: "GN Wang",
    initials: "GW",
    role: "Resource Advisor",
    bio: "CEO of Hans Robot. Provides strategic advice on AI-based market research and business relations.",
  },
  {
    name: "Rehan Haque",
    initials: "RH",
    role: "IT Lead",
    bio: "Leads the IT team and ERP software, covering development, web design and product design.",
  },
  {
    name: "Satyanshu Srivastava",
    initials: "SS",
    role: "Strategic Manager",
    bio: "Guides brand, product and advertising strategy across consumer and enterprise work.",
  },
  {
    name: "Mohit Dhawan",
    initials: "MD",
    role: "Strategic Manager",
    bio: "Aligns growth strategy with our mission to deliver agile, high-quality technology solutions.",
  },
  {
    name: "Shweta Jha",
    initials: "SJ",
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
                <div
                  aria-hidden="true"
                  className="w-20 h-20 rounded-full bg-linear-to-br from-accent to-accent-dark text-text-inverse font-display font-bold text-2xl flex items-center justify-center mb-2"
                >
                  {person.initials}
                </div>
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
        <TagList
          items={[
            "MSME",
            "Startup India",
            "Government e-Marketplace (GeM)",
            "NSDC",
            "TSSC",
            "UPDESCO",
            "ASME",
            "ISO",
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
