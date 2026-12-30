import Image from "next/image";
import Link from "next/link";
import { galleryEvents } from "@/lib/gallery";
import { clients, institutions, registrations } from "@/lib/organisations";
import { institutionQuotes } from "@/lib/testimonials";
import Enquiry from "./components/Enquiry";
import EventMeta from "./components/EventMeta";
import EventSource from "./components/EventSource";
import Hero from "./components/home/Hero";
import LabExplorer from "./components/LabExplorer";
import { LogoGrid, Quotes, Section, TextLink } from "./components/PageSections";
import TechnologyIndex from "./components/TechnologyIndex";

const figures = [
  { value: "2010", label: "Year founded" },
  { value: "24+", label: "Centres of Excellence" },
  { value: "72+", label: "Academic associations" },
  { value: "200+", label: "Corporate partners" },
  { value: "10,800+", label: "Candidates trained" },
];

const solutions = [
  {
    title: "Centre of Excellence",
    text: "A multidisciplinary research and learning facility, planned with your institution and set up on your campus.",
    href: "/centre-of-excellence",
    image: "/images/events/iec-lab.webp",
    alt: "The computer laboratory at IEC Group of Institutions",
    span: "lg:col-span-7",
  },
  {
    title: "Smart laboratories",
    text: "Robotics, IoT, 3D printing and computing equipment for hands-on work across departments.",
    href: "/centre-of-excellence#smart-labs",
    image: "/images/events/ngf-lab.webp",
    alt: "Students working at computers in the NGF College laboratory",
    span: "lg:col-span-5",
  },
  {
    title: "Technical training",
    text: "Project based programmes for students, faculty and professionals, online and on campus.",
    href: "/courses",
    image: "/images/events/solar-training.webp",
    alt: "Students handling a solar panel during installation training",
    span: "lg:col-span-5",
  },
  {
    title: "Recruitment and workforce",
    text: "Screening, assessment, upskilling and campus drives through Workeva.",
    href: "/workeva",
    image: "/images/events/rit-campus-drive.webp",
    alt: "Students in a full hall during a campus drive at RIT",
    span: "lg:col-span-7",
  },
];

const moreSolutions = [
  {
    title: "Technology and IT outsourcing",
    text: "Software, cloud, data, testing and support teams for businesses that need added capacity.",
    href: "/services",
  },
  {
    title: "Industry and academia collaboration",
    text: "Live projects, internships and faculty programmes that bring companies and institutions together.",
    href: "/centre-of-excellence#career-development",
  },
];

const receives = [
  {
    title: "What your institution receives",
    text: "Laboratory equipment, course design that gives 60% of learning time to practice, and faculty support.",
  },
  {
    title: "How it works",
    text: "We discuss your departments, space and goals, agree the scope, install the lab and train your staff to use it.",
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
    href: "/workeva",
    link: "Recruitment services",
  },
];

const collaborations = galleryEvents.filter(
  ({ type }) => type === "Collaboration",
);

const openings = galleryEvents.filter(
  ({ type, image }) => type === "Inauguration" && image,
);
const featured = openings.filter(({ title }) =>
  /IEC|SR Group|BNCET/.test(title),
);
const otherOpenings = openings.filter((event) => !featured.includes(event));

const moments = [
  "Car assembly training at MIT",
  "World Education Summit",
  "IPR awareness programme at MIT",
  "Placement drive at Shobhit University",
].flatMap(
  (title) => galleryEvents.find((event) => event.title === title) ?? [],
);

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section-y">
        <div className="shell">
          <div className="reveal max-w-3xl">
            <h2 className="text-section">
              Working with institutions across India
            </h2>
            <p className="mt-5 max-w-2xl text-lg">
              We have worked with universities, engineering colleges and
              management institutes on laboratories, training and placements.
            </p>
          </div>
          <div className="mt-10 lg:mt-14">
            <LogoGrid logos={institutions} />
          </div>
          <h3 className="mt-14 text-sub">Registrations and affiliations</h3>
          <div className="mt-6">
            <LogoGrid logos={registrations} columns={4} />
          </div>
          <p className="mt-4 text-sm">
            Logos belong to their owners and are shown for reference. They do
            not imply endorsement.
          </p>
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="shell">
          <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-8">
            <p className="reveal font-display lg:col-span-8 text-[clamp(1.5rem,1.1rem+1.7vw,2.5rem)] font-medium leading-[1.25] tracking-[-0.02em] text-balance text-graphite">
              Technoledge is a multidisciplinary technology and education
              company. We build laboratories, train people and deliver
              technology projects, so that institutions teach what industry
              needs.
            </p>
            <Image
              src="/brand/3d/technoledge-icon-3d.webp"
              alt=""
              width={900}
              height={900}
              sizes="(min-width: 64rem) 22rem, 12rem"
              className="reveal mt-8 -ml-4 size-44 lg:col-span-3 lg:col-start-10 lg:mt-0 lg:ml-0 lg:h-auto lg:w-full"
            />
          </div>
          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:mt-20 lg:grid-cols-5">
            {figures.map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col-reverse justify-end border-t border-graphite pt-4"
              >
                <dt className="mt-1">{label}</dt>
                <dd className="font-display text-[clamp(1.875rem,1.25rem+1.9vw,3.5rem)] font-semibold leading-none tracking-[-0.04em] text-graphite tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <TextLink href="/about" className="mt-10">
            About Technoledge
          </TextLink>
        </div>
      </section>

      <Section
        title="Core solutions"
        intro="Six areas of work for institutions, businesses and professionals."
        id="solutions"
      >
        <ul className="grid gap-x-8 gap-y-12 lg:grid-cols-12 lg:gap-y-16">
          {solutions.map((item) => (
            <li key={item.title} className={`reveal ${item.span}`}>
              <Link href={item.href} className="group block">
                <span className="block overflow-hidden rounded-panel bg-surface">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={1000}
                    height={750}
                    sizes="(min-width: 64rem) 56vw, 100vw"
                    className="aspect-3/2 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] lg:aspect-auto lg:h-[26rem]"
                  />
                </span>
                <h3 className="mt-6 text-sub transition-colors duration-200 group-hover:text-blue-700">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-lg">{item.text}</p>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid gap-x-8 lg:mt-16 lg:grid-cols-2">
          {moreSolutions.map((item) => (
            <li key={item.title} className="reveal">
              <Link
                href={item.href}
                className="group block border-t border-graphite pt-6 pb-10"
              >
                <h3 className="text-sub transition-colors duration-200 group-hover:text-blue-700">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-lg">{item.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <section className="on-dark bg-navy-950 section-y">
        <div className="shell">
          <div className="reveal max-w-3xl">
            <h2 className="text-section">
              Centre of Excellence: a working laboratory on your campus
            </h2>
            <p className="mt-5 max-w-2xl text-lg">
              Select equipment to see what students, faculty and industry
              partners can work with.
            </p>
          </div>
          <div className="mt-10 lg:mt-14">
            <LabExplorer />
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-10 lg:grid-cols-12">
            {receives.map((item) => (
              <div key={item.title} className="lg:col-span-4">
                <h3 className="text-xl">{item.title}</h3>
                <p className="mt-2 max-w-md">{item.text}</p>
              </div>
            ))}
            <div className="flex flex-col items-start lg:col-span-4">
              <TextLink
                href="/centre-of-excellence"
                className="text-white hover:text-blue-300"
              >
                Explore the Centre of Excellence
              </TextLink>
              <TextLink
                href="/contact?topic=centre-of-excellence"
                className="text-white hover:text-blue-300"
              >
                Request a discussion
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      <Section
        title="Centres we have opened"
        intro="Laboratories installed and inaugurated with partner institutions."
        action={<TextLink href="/gallery">See all our work</TextLink>}
      >
        <ul className="grid gap-x-8 gap-y-12 md:grid-cols-3">
          {featured.map((event) => (
            <li key={event.title} className="reveal">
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
              <h3 className="mt-5 text-xl tracking-[-0.015em]">
                {event.title.replace("Centre of Excellence at ", "")}
              </h3>
              <EventMeta event={event} />
              <p className="mt-2">{event.description}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {otherOpenings.map((event) => (
            <li key={event.title} className="border-t border-line py-5">
              <h3 className="text-lg tracking-[-0.015em]">
                {event.title.replace("Centre of Excellence at ", "")}
              </h3>
              <EventMeta event={event} />
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Technology expertise"
        intro="Disciplines we teach, equip and deliver."
        split
        alt
      >
        <TechnologyIndex />
      </Section>

      <Section
        title="Services for business"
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
        title="New collaborations"
        intro="Universities that signed with us in 2026 to set up Centres of Excellence."
        action={<TextLink href="/blog#updates">See LinkedIn updates</TextLink>}
        alt
      >
        <ul className="grid gap-x-8 gap-y-10 lg:grid-cols-2">
          {collaborations.map((event) => (
            <li
              key={event.title}
              className="reveal border-t border-graphite pt-6"
            >
              <h3 className="text-sub">
                {event.title.replace("Collaboration with ", "")}
              </h3>
              <EventMeta event={event} />
              <p className="mt-3 max-w-xl">{event.description}</p>
              <EventSource event={event} />
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Events and impact"
        intro="Training, placement drives and national events since 2017."
        action={<TextLink href="/gallery">View the full record</TextLink>}
      >
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
          {moments.map((event, i) => (
            <li
              key={event.title}
              className={`reveal ${i % 3 === 0 ? "lg:col-span-7" : "lg:col-span-5"}`}
            >
              {event.image && (
                <Image
                  src={event.image.src}
                  alt={event.image.alt}
                  width={1000}
                  height={750}
                  sizes="(min-width: 64rem) 56vw, (min-width: 40rem) 48vw, 100vw"
                  className="aspect-3/2 w-full rounded-panel object-cover lg:aspect-auto lg:h-96"
                />
              )}
              <h3 className="mt-4 text-xl tracking-[-0.015em]">
                {event.title}
              </h3>
              <EventMeta event={event} />
              <p className="mt-1">{event.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="What institutions say" alt>
        <Quotes items={institutionQuotes} />
      </Section>

      <Enquiry title="Discuss your next technology initiative" />
    </>
  );
}
