import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { galleryEvents } from "@/lib/gallery";
import { clients } from "@/lib/organisations";
import { founder } from "@/lib/team";
import { institutionQuotes } from "@/lib/testimonials";
import Collaborations from "./components/Collaborations";
import Enquiry from "./components/Enquiry";
import EventMeta from "./components/EventMeta";
import Hero from "./components/home/Hero";
import { LogoGrid, Quotes, Section, TextLink } from "./components/PageSections";
import TechnologyIndex from "./components/TechnologyIndex";

const stages = [
  {
    title: "Smart laboratories",
    text: "We review your space and teaching goals, then select and install equipment for subjects such as robotics, electronics and 3D printing.",
    href: "/centre-of-excellence#smart-labs",
    link: "Lab equipment and uses",
  },
  {
    title: "Project-based training",
    text: "Faculty learn to use the equipment. Students spend 60% of their course time on practical work, from modelling parts in CAD to testing prototypes.",
    href: "/courses#catalogue",
    link: "Browse training programmes",
  },
  {
    title: "Industry projects and placements",
    text: "Companies bring problems to student teams and meet candidates through internships and campus recruitment drives.",
    href: "/workuva",
    link: "How campus recruitment works",
  },
];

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
    href: "/workuva",
    link: "Recruitment services",
  },
  {
    title: "Managed offices",
    text: "Workux offices from 1,000 to 15,000 sq ft on a serviced campus, with a hostel, transport and round-the-clock access.",
    href: "/workux",
    link: "Office spaces",
  },
];

const campus = (title: string) =>
  galleryEvents.find((event) => event.title === title);

const evidence = [
  "Centre of Excellence at Vikrant University",
  "Students build robot cars at IEC College",
  "Mega campus placement drive at IIMT",
].flatMap((title) => campus(title) ?? []);

const latest = [
  "Telangana Global Summit",
  "Innofest",
  "Uttar Pradesh International Trade Show",
].flatMap((title) => campus(title) ?? []);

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
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <figure className="flex flex-col">
            <Image
              src="/images/events/iec-faculty-programme.webp"
              alt="Teachers at computers during a faculty development session"
              width={1200}
              height={722}
              sizes="(min-width: 88rem) 40rem, (min-width: 64rem) 46vw, 100vw"
              className="aspect-3/2 w-full grow rounded-panel object-cover lg:aspect-auto lg:min-h-0 lg:basis-0"
            />
            <figcaption className="mt-3 text-sm">
              Faculty development programme, IEC College, Greater Noida, 2024
            </figcaption>
          </figure>
          <ol className="divide-y divide-line">
            {stages.map((stage, i) => (
              <li key={stage.title} className="py-6 first:pt-0 last:pb-0">
                <h3 className="flex gap-4 text-sub">
                  <span aria-hidden="true" className="text-link tabular-nums">
                    {i + 1}
                  </span>
                  {stage.title}
                </h3>
                <div className="sm:pl-8">
                  <p className="mt-2">{stage.text}</p>
                  <TextLink href={stage.href}>{stage.link}</TextLink>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section
        title="On campus"
        intro="Openings, training and recruitment, photographed where they happened."
        alt
        action={<TextLink href="/gallery">View the full gallery</TextLink>}
      >
        <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          {evidence.map((event, i) => (
            <li
              key={event.title}
              className={
                i === 0
                  ? "md:col-span-2 lg:col-span-7 lg:row-span-2"
                  : "lg:col-span-5"
              }
            >
              {event.image && (
                <Image
                  src={event.image.src}
                  alt={event.image.alt}
                  width={event.image.width}
                  height={event.image.height}
                  sizes={
                    i === 0
                      ? "(min-width: 88rem) 47rem, (min-width: 64rem) 56vw, 100vw"
                      : "(min-width: 88rem) 33rem, (min-width: 48rem) 46vw, 100vw"
                  }
                  className={`w-full rounded-panel object-cover ${i === 0 ? "aspect-3/2" : "aspect-3/2 lg:aspect-5/2"}`}
                />
              )}
              <h3
                className={
                  i === 0 ? "mt-5 text-sub" : "mt-4 text-xl tracking-[-0.015em]"
                }
              >
                {event.title}
              </h3>
              <EventMeta event={event} />
              <p className="mt-2">{event.description}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-14 text-sub lg:mt-16">Recent events</h3>
        <ul className="mt-6 grid gap-x-8 gap-y-8 md:grid-cols-3">
          {latest.map((event) => (
            <li key={event.title}>
              {event.image && (
                <Image
                  src={event.image.src}
                  alt={event.image.alt}
                  width={event.image.width}
                  height={event.image.height}
                  sizes="(min-width: 88rem) 27rem, (min-width: 48rem) 31vw, 100vw"
                  className="aspect-4/3 w-full rounded-panel object-cover"
                />
              )}
              <h4 className="mt-4 font-display text-lg font-semibold tracking-[-0.015em] text-balance text-heading">
                {event.title}
              </h4>
              <EventMeta event={event} />
              <p className="mt-2">{event.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="University agreements"
        intro="What each agreement covers, from joint research to faculty training."
        action={
          <TextLink href="/gallery#collaborations">See all agreements</TextLink>
        }
      >
        <Collaborations limit={4} />
      </Section>

      <section
        aria-labelledby="founder-name"
        className="on-dark border-y border-band-edge bg-band"
      >
        <div className="shell grid items-center gap-x-8 gap-y-8 py-14 sm:grid-cols-[14rem_1fr] lg:grid-cols-12 lg:py-20">
          <Image
            src={founder.image}
            alt="Anand Thakur speaking on stage at Innofest, Jaipur"
            width={420}
            height={525}
            sizes="(min-width: 64rem) 25rem, (min-width: 40rem) 14rem, 60vw"
            className="aspect-square w-full max-w-100 rounded-panel object-cover object-top max-sm:w-3/5 lg:col-span-4"
          />
          <div className="lg:col-span-7 lg:col-start-6">
            <h2 id="founder-name" className="text-title">
              {founder.name}
            </h2>
            <p className="mt-2 text-lg text-white">
              {founder.role}, Technoledge
            </p>
            <p className="mt-6 font-display text-quote tracking-[-0.02em] text-white">
              {founder.lead}
            </p>
            <Button asChild variant="ghost" className="mt-8">
              <Link href="/about#founder">About our founder</Link>
            </Button>
          </div>
        </div>
      </section>

      <Section title="What institutions say" alt>
        <Quotes items={institutionQuotes} />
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
        intro="Support for companies that need skills, software, people or space."
      >
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((item) => (
            <li
              key={item.title}
              className="flex flex-col items-start border-t border-strong pt-5"
            >
              <h3 className="text-xl">{item.title}</h3>
              <p className="mt-3 mb-4 max-w-md">{item.text}</p>
              <TextLink href={item.href} className="mt-auto">
                {item.link}
              </TextLink>
            </li>
          ))}
        </ul>
        <h3 className="mt-14 text-xl lg:mt-16">
          Organisations we have worked with
        </h3>
        <div className="mt-6">
          <LogoGrid logos={clients.slice(0, 12)} />
        </div>
      </Section>

      <Enquiry title="Discuss a lab, training programme or business project" />
    </>
  );
}
