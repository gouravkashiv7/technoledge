import Image from "next/image";
import { galleryEvents } from "@/lib/gallery";
import { clients } from "@/lib/organisations";
import { institutionQuotes } from "@/lib/testimonials";
import Collaborations from "./components/Collaborations";
import Enquiry from "./components/Enquiry";
import EventMeta from "./components/EventMeta";
import Hero from "./components/home/Hero";
import { LogoGrid, Quotes, Section, TextLink } from "./components/PageSections";
import TechnologyIndex from "./components/TechnologyIndex";

const services = [
  {
    title: "Corporate training",
    text: "Technical and professional courses adapted to your teams, with progress tracking and certificates that can be verified online.",
    href: "/courses",
    link: "Training programmes",
  },
  {
    title: "Technology outsourcing",
    text: "Cloud, Salesforce, analytics, product development and test automation, delivered as projects or dedicated teams.",
    href: "/services",
    link: "IT services",
  },
  {
    title: "Talent acquisition",
    text: "Screened and assessed candidates, pool campus drives with academic partners, and role-based training before joining.",
    href: "/workeva",
    link: "Recruitment services",
  },
];

const evidence = galleryEvents.filter(({ title }) =>
  [
    "Centre of Excellence at IEC Group of Institutions",
    "Campus drive at RIT",
    "Solar installation training at CU Shah University",
  ].includes(title),
);

export default function Home() {
  return (
    <>
      <Hero />

      <Section
        id="solutions"
        title="From lab setup to student projects"
        intro="We plan each Centre of Excellence with the departments that will use it. The work continues after installation, with faculty training and projects for students."
        action={
          <TextLink href="/centre-of-excellence">
            Explore the Centre of Excellence
          </TextLink>
        }
      >
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <figure>
            <Image
              src="/images/events/ngf-lab.webp"
              alt="Students working at computers in the NGF laboratory"
              width={1000}
              height={750}
              sizes="(min-width: 64rem) 46vw, 100vw"
              className="aspect-3/2 w-full rounded-panel object-cover"
            />
            <figcaption className="mt-3 text-sm">
              NGF College of Engineering, Palwal
            </figcaption>
          </figure>
          <div className="divide-y divide-line">
            <div className="pb-5">
              <h3 className="text-sub">Smart laboratories</h3>
              <p className="mt-2">
                We review your space and teaching goals, then select and install
                equipment for subjects such as robotics, electronics and 3D
                printing.
              </p>
              <TextLink href="/centre-of-excellence#smart-labs">
                Lab equipment and uses
              </TextLink>
            </div>
            <div className="py-5">
              <h3 className="text-sub">Project-based training</h3>
              <p className="mt-2">
                Faculty learn to use the equipment. Students spend 60% of their
                course time on practical work, from modelling parts in CAD to
                testing prototypes.
              </p>
              <TextLink href="/courses#catalogue">
                Browse training programmes
              </TextLink>
            </div>
            <div className="pt-5">
              <h3 className="text-sub">Industry projects and placements</h3>
              <p className="mt-2">
                Companies bring problems to student teams and meet candidates
                through internships and campus recruitment drives.
              </p>
              <TextLink href="/workeva">How campus recruitment works</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="On campus"
        alt
        action={<TextLink href="/gallery">View the full gallery</TextLink>}
      >
        <ul className="grid gap-8 md:grid-cols-3">
          {evidence.map((event) => (
            <li key={event.title}>
              {event.image && (
                <Image
                  src={event.image.src}
                  alt={event.image.alt}
                  width={1000}
                  height={750}
                  sizes="(min-width: 48rem) 32vw, 100vw"
                  className="aspect-4/3 w-full rounded-panel object-cover"
                />
              )}
              <h3 className="mt-5 text-xl">{event.title}</h3>
              <EventMeta event={event} />
              <p className="mt-2">{event.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Technology expertise"
        intro="Explore the technologies students can work with and the services available to companies."
        split
      >
        <TechnologyIndex />
      </Section>

      <Section
        id="business"
        title="Services for business"
        alt
        intro="Support for companies that need skills, software or people."
      >
        <ul className="grid gap-x-8 gap-y-10 lg:grid-cols-3">
          {services.map((item) => (
            <li
              key={item.title}
              className="reveal flex flex-col items-start border-t border-graphite pt-6"
            >
              <h3 className="text-sub">{item.title}</h3>
              <p className="mt-3 mb-4 max-w-md">{item.text}</p>
              <TextLink href={item.href} className="mt-auto">
                {item.link}
              </TextLink>
            </li>
          ))}
        </ul>
        <h3 className="mt-16 text-xl">Organisations we have worked with</h3>
        <div className="mt-6">
          <LogoGrid logos={clients.slice(0, 12)} />
        </div>
      </Section>

      <Section
        title="University agreements"
        intro="What each agreement covers, from joint research to faculty training."
        action={<TextLink href="/blog#updates">See LinkedIn updates</TextLink>}
      >
        <Collaborations />
      </Section>

      <Section title="What institutions say" alt>
        <Quotes items={institutionQuotes} />
      </Section>

      <Enquiry title="Discuss a lab, training programme or business project" />
    </>
  );
}
