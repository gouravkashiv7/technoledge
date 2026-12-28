import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { galleryEvents } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import { institutions } from "@/lib/organisations";
import { institutionQuotes } from "@/lib/testimonials";
import EventMeta from "../components/EventMeta";
import LabExplorer from "../components/LabExplorer";
import {
  CallToAction,
  FeatureList,
  LogoGrid,
  PageHero,
  Quotes,
  Section,
  TagList,
  TextLink,
} from "../components/PageSections";

export const metadata = pageMetadata(
  "Centre of Excellence",
  "Smart laboratories, applied research and career development for academic institutions, set up on campus by Technoledge.",
  "/centre-of-excellence",
);

const purposes = [
  {
    title: "Applied research",
    description:
      "Teams work on problems from industry, government, NGOs and small businesses.",
  },
  {
    title: "Business incubation",
    description:
      "Entrepreneurs get the resources, connections and expertise to test and develop their ideas.",
  },
  {
    title: "Practical learning",
    description:
      "Learning tools and coaching prepare students for competitive examinations and corporate interviews.",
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
    alt: "Rows of computers in the laboratory at IEC Group of Institutions",
    caption: "IEC Group of Institutions, Greater Noida",
  },
  {
    src: "/images/events/ngf-lab.webp",
    alt: "Students in a session at the NGF College laboratory",
    caption: "NGF College of Engineering, Palwal",
  },
];

const careers = [
  {
    title: "Problem based learning",
    description:
      "Student groups work with industry on complex, practical problems.",
  },
  {
    title: "Internships",
    description:
      "Time in a working environment makes students more employable.",
  },
  {
    title: "Study abroad",
    description:
      "Counselling helps students choose a university that suits their goals, aptitude and interests.",
  },
  {
    title: "Placements",
    description:
      "Our corporate network helps institutions create more placement opportunities.",
  },
];

const openings = galleryEvents.filter(({ type }) => type === "Inauguration");

export default function CentreOfExcellencePage() {
  return (
    <>
      <PageHero
        eyebrow="Centre of Excellence"
        title="Research and practical learning, on your campus"
        image={{
          src: "/images/events/iec-lab-opening.webp",
          alt: "Guests at the opening of the laboratory at IEC Group of Institutions",
        }}
        actions={
          <Button asChild>
            <Link href="/contact?topic=centre-of-excellence">
              Request a discussion
            </Link>
          </Button>
        }
      >
        The Centre of Excellence for Multidisciplinary Research gives academic
        institutions an advanced environment for scientific study and hands-on
        work.
      </PageHero>
      <Section title="What the centre is for" id="research" split>
        <FeatureList items={purposes} columns={1} />
      </Section>
      <section className="on-dark bg-navy-950 section-y" id="smart-labs">
        <div className="shell">
          <div className="max-w-3xl">
            <h2 className="text-section">Advanced laboratory infrastructure</h2>
            <p className="mt-5 max-w-2xl text-lg">
              Equipment for projects across disciplines. Our course design gives
              60% of learning time to practice.
            </p>
          </div>
          <div className="mt-10 lg:mt-14">
            <LabExplorer />
          </div>
        </div>
      </section>
      <Section
        title="Equipment"
        intro="Each laboratory is specified for the departments that will use it."
        split
      >
        <TagList items={equipment} />
      </Section>
      <Section title="Inside our laboratories" alt>
        <ul className="grid gap-8 md:grid-cols-2">
          {labPhotos.map((photo) => (
            <li key={photo.src}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={1000}
                height={750}
                sizes="(min-width: 48rem) 48vw, 100vw"
                className="aspect-3/2 w-full rounded-panel object-cover"
              />
              <p className="mt-3 text-[0.9375rem]">{photo.caption}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section
        title="Career development and placement"
        intro="Skills, guidance and industry exposure beyond the classroom."
        id="career-development"
        split
      >
        <FeatureList items={careers} />
      </Section>
      <Section
        title="Centres we have opened"
        action={<TextLink href="/gallery">See all our work</TextLink>}
        alt
      >
        <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {openings.map((event) => (
            <li key={event.title} className="border-t border-line py-5">
              <h3 className="text-lg tracking-[-0.015em]">
                {event.title.replace("Centre of Excellence at ", "")}
              </h3>
              <EventMeta event={event} />
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Institutions we have worked with">
        <LogoGrid logos={institutions} />
      </Section>
      <Section title="What institutions say" alt>
        <Quotes items={institutionQuotes} />
      </Section>
      <CallToAction
        title="Plan a Centre of Excellence"
        href="/contact?topic=centre-of-excellence"
        text="Tell us about your departments, space and goals."
        label="Request a discussion"
      />
    </>
  );
}
