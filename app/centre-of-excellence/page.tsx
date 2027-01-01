import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { galleryEvents } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import { institutions } from "@/lib/organisations";
import { institutionQuotes } from "@/lib/testimonials";
import EventMeta from "../components/EventMeta";
import {
  CallToAction,
  FeatureList,
  LogoGrid,
  PageHero,
  Quotes,
  Section,
  Steps,
  TagList,
  TextLink,
} from "../components/PageSections";

export const metadata = pageMetadata(
  "Centre of Excellence & Smart Labs for Colleges",
  "Set up a smart lab on campus with Technoledge. See what each side brings, the equipment, how students use it and the centres we have opened across India.",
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

/** Published on technoledgeindia.com, read on 1 January 2027. */
const shares = [
  {
    title: "Your campus gives",
    items: ["Space", "Utilities", "Students"],
  },
  {
    title: "Technoledge brings",
    items: [
      "Lab design, equipment and installation",
      "Trainers on campus every semester",
      "Training for your faculty",
      "Certificates with a QR check",
      "Repairs, upkeep and new tools",
    ],
  },
];

const project = [
  {
    title: "Design a part",
    description:
      "Students use a workstation to model a robotic gripper in CAD and check how far its jaws can open.",
  },
  {
    title: "Make a prototype",
    description:
      "With a 3D printer, students can test the fit of the jaws, adjust the model and print a revised part.",
  },
  {
    title: "Connect a sensor",
    description:
      "An electronics team can connect a sensor to a development board and measure when the gripper touches an object.",
  },
  {
    title: "Test the control system",
    description:
      "Students program the gripper to pick up different objects and record which shapes it can hold reliably.",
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
  "Synthesisers",
  "Incubators",
  "Microscopes",
  "Sensors",
  "IoT equipment",
  "Smart materials",
  "Tools and equipment",
];

const labPhotos = [
  {
    src: "/images/events/iec-college-lab.webp",
    alt: "Students in uniform at computers in a full campus lab",
    caption: "IEC College, Greater Noida, 2026",
  },
  {
    src: "/images/events/ngf-lab.webp",
    alt: "Students in a session at the NGF College laboratory",
    caption: "NGF College of Engineering, Palwal",
  },
];

const careers = [
  {
    title: "Problem-based learning",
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
        eyebrow="For colleges and universities"
        title="A Centre of Excellence for your campus"
        image={{
          src: "/images/events/iec-lab.webp",
          alt: "Rows of computers and visitors in the laboratory at IEC Group of Institutions",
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
      <Section title="What the centre is for" id="research">
        <FeatureList items={purposes} columns={3} />
      </Section>
      <Section
        title="Who brings what"
        intro="Every point is written into the agreement before work begins."
        id="partnership"
        split
        alt
      >
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-[2fr_3fr]">
          {shares.map(({ title, items }) => (
            <div key={title}>
              <h3 className="text-xl">{title}</h3>
              <ul className="mt-4 border-b border-line">
                {items.map((item) => (
                  <li
                    key={item}
                    className="border-t border-line py-3 font-medium text-heading"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <Section
        id="smart-labs"
        title="One project, several departments"
        intro="We plan equipment around the projects your departments want to teach. A robotic gripper, for example, takes students from design to testing."
      >
        <Steps items={project} />
      </Section>
      <Section
        title="Equipment"
        intro="We agree the equipment list with your faculty after reviewing available space, course requirements and budget."
        split
        alt
      >
        <TagList items={equipment} />
      </Section>
      <Section
        title="Inside our laboratories"
        intro="We train faculty to use the lab and design courses with 60% of the time reserved for practical work."
      >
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
        alt
      >
        <FeatureList items={careers} />
      </Section>
      <Section
        title="Some of the centres we have opened"
        action={<TextLink href="/gallery">See all our work</TextLink>}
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
      <Section title="Institutions we have worked with" alt>
        <LogoGrid logos={institutions} />
      </Section>
      <Section title="What institutions say">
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
