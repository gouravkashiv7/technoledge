import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { mission, values, vision } from "@/lib/company";
import { pageMetadata } from "@/lib/metadata";
import { institutions, registrations } from "@/lib/organisations";
import { site } from "@/lib/site";
import { founder } from "@/lib/team";
import { institutionQuotes } from "@/lib/testimonials";
import Figures from "../components/Figures";
import { Arrow } from "../components/Icons";
import JsonLd from "../components/JsonLd";
import {
  Attribution,
  LogoGrid,
  Section,
  TextLink,
} from "../components/PageSections";
import Founder from "./Founder";
import Journey from "./Journey";
import People from "./People";

export const metadata = pageMetadata(
  "About Us: Founder, History and Partners",
  "Since 2010 Technoledge has worked with colleges and industry across India. Meet the founder and team, and see our history, values, partners and registrations.",
  "/about",
);

const work = [
  {
    title: "Centres of Excellence",
    text: "Laboratories planned, equipped and opened on campus",
    href: "/centre-of-excellence",
  },
  {
    title: "Training",
    text: "Project-based courses for students, faculty and teams",
    href: "/courses",
  },
  {
    title: "Recruitment",
    text: "Assessment, training and campus drives through Workuva",
    href: "/workuva",
  },
  {
    title: "Technology services",
    text: "Software, cloud, data and testing for businesses",
    href: "/services",
  },
];

const details = [
  { label: "Legal name", value: site.legalName },
  { label: "Company number (CIN)", value: site.cin },
  { label: "Founded", value: "2010. Present company incorporated in 2022" },
  { label: "Office", value: site.address },
];

const routes = [
  {
    title: "For institutions",
    text: "Plan a laboratory, a training programme or a placement partnership.",
    href: "/contact?topic=centre-of-excellence",
    label: "Discuss a collaboration",
  },
  {
    title: "For businesses",
    text: "See how we support companies with software, skills and people.",
    href: "/services",
    label: "Explore services",
  },
  {
    title: "For everyone else",
    text: "Ask a question, visit the office or check a job offer.",
    href: "/contact",
    label: "Contact us",
  },
];

const quote = institutionQuotes[1];

export default function AboutPage() {
  return (
    <>
      <section className="shell pt-12 pb-14 lg:pt-20 lg:pb-20">
        <p className="text-[0.9375rem] font-medium text-link">Company</p>
        <h1 className="mt-4 max-w-5xl text-hero tracking-[-0.04em]">
          We build the parts of a campus that are hardest to build alone
        </h1>
        <div className="mt-10 grid gap-x-8 gap-y-8 lg:mt-14 lg:grid-cols-12">
          <figure className="lg:col-span-8">
            <Image
              src="/images/events/team-at-centre.webp"
              alt="Eight people standing at the entrance of a Centre of Excellence"
              width={1200}
              height={727}
              priority
              sizes="(min-width: 88rem) 54rem, (min-width: 64rem) 64vw, 100vw"
              className="aspect-3/2 w-full rounded-panel object-cover lg:aspect-16/9"
            />
            <figcaption className="mt-3 text-sm">
              At a Centre of Excellence on the campus of a partner college
            </figcaption>
          </figure>
          <div className="lg:col-span-4 lg:pl-4">
            <p className="text-lg text-heading sm:text-xl sm:leading-relaxed">
              Technoledge is an academic solutions company. Since 2010 we have
              worked inside campuses and beside the faculty, connecting what
              students learn with what industry does.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 lg:flex-col lg:items-start">
              <Button asChild>
                <Link href="/contact?topic=centre-of-excellence">
                  Discuss a collaboration
                </Link>
              </Button>
              <TextLink href="#founder">Meet the founder</TextLink>
            </div>
          </div>
        </div>
      </section>
      <Figures />

      <Section title="What we do, and why" split>
        <div className="max-w-prose space-y-5 text-lg">
          <p>
            Technology moves faster than a syllabus can. Many students meet the
            tools of their industry for the first time at work, and a modern
            laboratory is hard for a college to plan, equip and staff on its
            own.
          </p>
          <p>
            We take on that work together. Our teams plan and install
            laboratories, train the faculty who run them, teach through projects
            and bring employers to campus.
          </p>
          <p>
            What sets us apart is that the pieces connect. Laboratories,
            training, technology services and recruitment belong to one company,
            so a student can learn on the equipment, build a project and meet an
            employer along the same path.
          </p>
        </div>
        <ul className="mt-10 border-b border-line">
          {work.map(({ title, text, href }) => (
            <li key={title} className="border-t border-line">
              <Link
                href={href}
                className="group flex items-center justify-between gap-6 py-4"
              >
                <span className="grid gap-x-8 sm:grow sm:grid-cols-[12rem_1fr]">
                  <span className="font-medium text-heading transition-colors duration-200 group-hover:text-link">
                    {title}
                  </span>
                  <span>{text}</span>
                </span>
                <span className="shrink-0 text-link">
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <section id="vision" className="section-y bg-surface">
        <div className="shell">
          <h2 className="text-lg font-medium tracking-normal text-link">
            Our vision
          </h2>
          <p className="mt-4 max-w-5xl font-display text-section font-medium tracking-[-0.03em] text-balance text-heading">
            {vision}
          </p>
          <div className="mt-14 grid gap-x-8 gap-y-12 lg:mt-20 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-lg font-medium tracking-normal text-link">
                Our mission
              </h2>
              <dl className="mt-4 border-b border-line">
                {mission.map(({ title, text }) => (
                  <div
                    key={title}
                    className="grid gap-x-6 gap-y-1 border-t border-line py-5 sm:grid-cols-[9rem_1fr]"
                  >
                    <dt className="font-display text-sub font-semibold tracking-[-0.025em] text-heading">
                      {title}
                    </dt>
                    <dd className="sm:pt-1">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <h2 className="text-lg font-medium tracking-normal text-link">
                What we stand for
              </h2>
              <dl className="mt-4 space-y-5">
                {values.map(({ title, text }) => (
                  <div key={title}>
                    <dt className="font-medium text-heading">{title}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <Founder />

      <Section
        title="Our journey"
        intro="From an incubation cell to laboratories on campuses across India."
        id="story"
        action={<TextLink href="/gallery">See our work by year</TextLink>}
      >
        <Journey />
      </Section>

      <Section
        title="Leadership and team"
        intro="The people who run our laboratories, technology, training and placements, and the advisors who guide them."
        id="team"
        alt
      >
        <People />
      </Section>

      <Section
        title="Who we work with"
        intro="Universities, colleges and employers across India."
        id="partners"
        action={
          <TextLink href="/gallery#collaborations">
            Read our university agreements
          </TextLink>
        }
      >
        <LogoGrid logos={institutions} />
        <figure className="mt-12 max-w-4xl lg:mt-16">
          <blockquote className="font-display text-quote tracking-[-0.02em] text-heading">
            <p>&ldquo;{quote.quote}&rdquo;</p>
          </blockquote>
          <Attribution item={quote} />
        </figure>
      </Section>

      <Section
        title="Registrations and company details"
        intro="Shown for reference. A registration is not an endorsement."
        id="registrations"
        alt
      >
        <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <LogoGrid logos={registrations} columns={4} />
          </div>
          <dl className="border-b border-line lg:col-span-4 lg:col-start-9">
            {details.map(({ label, value }) => (
              <div key={label} className="border-t border-line py-3">
                <dt className="text-sm">{label}</dt>
                <dd className="font-medium text-heading [overflow-wrap:anywhere]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <section className="on-dark border-t border-band-edge bg-band-raised">
        <div className="shell py-16 lg:py-20">
          <h2 className="text-section">Work with Technoledge</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
            {routes.map(({ title, text, href, label }, i) => (
              <li
                key={title}
                className="flex flex-col items-start border-t border-white/25 pt-5"
              >
                <h3 className="text-sub">{title}</h3>
                <p className="mt-2 mb-6 max-w-sm">{text}</p>
                <Button
                  asChild
                  variant={i === 0 ? "primary" : "ghost"}
                  className="mt-auto"
                >
                  <Link href={href}>{label}</Link>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <JsonLd
        data={{
          "@type": "AboutPage",
          url: `${site.url}/about`,
          mainEntity: {
            "@type": "Organization",
            "@id": `${site.url}/#organisation`,
            founder: {
              "@type": "Person",
              name: founder.name,
              jobTitle: founder.role,
              image: site.url + founder.image,
              sameAs: founder.linkedin,
              worksFor: { "@id": `${site.url}/#organisation` },
            },
          },
        }}
      />
    </>
  );
}
