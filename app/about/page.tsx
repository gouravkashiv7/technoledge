import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import { registrations } from "@/lib/organisations";
import {
  CallToAction,
  FeatureList,
  LogoGrid,
  PageHero,
  Section,
} from "../components/PageSections";

export const metadata = pageMetadata(
  "Our History, Leadership & Academic Partnerships",
  "Technoledge builds laboratories, trains people and delivers technology projects for institutions and businesses across India. Read about our history, values and team.",
  "/about",
);

const values = [
  {
    title: "Vision",
    description:
      "Build strong customer relationships through service with integrity, honesty and fairness, while respecting deadlines and budgets.",
  },
  {
    title: "Mission",
    description:
      "Deliver work that is agile, on time, high in quality and cost-effective, supported by a team that keeps learning.",
  },
  {
    title: "Culture",
    description:
      "We value capable, forward-looking self-starters, and we recognise the talent that helps us achieve shared goals.",
  },
];

const history = [
  {
    year: "2010",
    title: "Founded",
    text: "Technoledge begins its work to connect academia and industry.",
  },
  {
    year: "2015",
    title: "Company registration",
    text: "Moved out of incubation and registered as a company to serve academic institutions.",
  },
  {
    year: "2017",
    title: "Design and analysis",
    text: "Added design and analysis services for industrial projects.",
  },
  {
    year: "2019",
    title: "Centre of Excellence",
    text: "Launched the Centre of Excellence programme for educational institutions.",
  },
  {
    year: "2021",
    title: "Growth across India",
    text: "Expanded to more than 24 Centres of Excellence for project based learning and research.",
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
      <PageHero
        eyebrow="Company"
        title="A technology and education company built on applied work"
        image={{
          src: "/images/events/srgi-lab-opening.webp",
          alt: "Delegates outside SR Institute of Management and Technology, Lucknow",
        }}
      >
        Since 2010 we have helped institutions teach through practice, with
        laboratories, training and direct links to industry.
      </PageHero>
      <Section title="What guides our work" split>
        <FeatureList items={values} columns={1} />
      </Section>
      <Section title="Our history" id="story" split alt>
        <ol>
          {history.map((item) => (
            <li
              key={item.year}
              className="reveal grid gap-x-8 gap-y-1 border-t border-line py-6 sm:grid-cols-[6rem_1fr]"
            >
              <span className="font-display text-xl font-medium text-blue-700 tabular-nums">
                {item.year}
              </span>
              <div>
                <h3 className="text-xl tracking-[-0.015em]">{item.title}</h3>
                <p className="mt-1">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section
        title="Leadership and team"
        intro="The people responsible for our laboratories, technology and partnerships."
        id="team"
      >
        <ul className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
          {team.map((person) => (
            <li key={person.name} className="reveal">
              <Image
                src={person.image}
                alt=""
                width={400}
                height={400}
                sizes="(min-width: 64rem) 22vw, 45vw"
                className="aspect-square w-full rounded-panel bg-surface object-cover"
              />
              <h3 className="mt-4 text-lg tracking-[-0.015em]">
                {person.name}
              </h3>
              <p className="text-[0.9375rem] font-medium text-blue-700">
                {person.role}
              </p>
              <p className="mt-2 text-[0.9375rem]">{person.bio}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section
        title="Registrations and affiliations"
        intro="Shown for reference. A registration is not an endorsement."
        id="registrations"
        alt
      >
        <LogoGrid logos={registrations} columns={4} />
      </Section>
      <CallToAction
        title="Work with Technoledge"
        text="Talk to us about laboratories, training or technology services."
        second={{ href: "/careers", label: "View careers" }}
      />
    </>
  );
}
