import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { type ServiceGroup, serviceGroups, services } from "@/lib/services";
import { Arrow } from "../components/Icons";
import {
  CallToAction,
  PageHero,
  Section,
  TagList,
  TextLink,
} from "../components/PageSections";

export const metadata = pageMetadata(
  "IT Outsourcing & Software Development Services",
  "Cloud, Salesforce, blockchain, analytics, education software, product development, testing and medical billing services from Technoledge.",
  "/services",
);

const groups = Object.keys(serviceGroups) as ServiceGroup[];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Technology services and IT outsourcing"
        aside={
          <ul className="border-b border-band-line">
            {groups.map((group) => (
              <li key={group} className="border-t border-band-line">
                <Link
                  href={`#${group}`}
                  className="flex min-h-14 items-center justify-between gap-4 font-medium text-white underline-offset-4 hover:underline"
                >
                  {serviceGroups[group].title}
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        }
      >
        Our teams plan, build, test and support software and data systems for
        businesses and institutions.
      </PageHero>
      {groups.map((group, i) => (
        <Section
          key={group}
          id={group}
          title={serviceGroups[group].title}
          intro={serviceGroups[group].text}
          split
          alt={i % 2 === 1}
        >
          <ul className="border-b border-line">
            {services
              .filter((service) => service.group === group)
              .map((service) => (
                <li key={service.slug} className="border-t border-line">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex items-start justify-between gap-6 py-6"
                  >
                    <span>
                      <h3 className="text-sub transition-colors duration-200 group-hover:text-link">
                        {service.title}
                      </h3>
                      <span className="mt-1 block">{service.summary}</span>
                      <span className="mt-2 block text-sm">
                        {service.offerings
                          .slice(0, 4)
                          .map(({ title }) => title)
                          .join(", ")}
                      </span>
                    </span>
                    <span className="mt-1.5 shrink-0 text-link transition-transform duration-200 group-hover:translate-x-1">
                      <Arrow />
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </Section>
      ))}
      <Section
        title="Related capabilities"
        intro="Skills our teams bring to the services above."
        split
      >
        <TagList
          items={[
            "Cybersecurity",
            "DevOps",
            "Data engineering",
            "Mobile apps",
            "Digital marketing",
          ]}
        />
        <div className="mt-6">
          <TextLink href="/courses#catalogue">
            See the same subjects as training
          </TextLink>
        </div>
      </Section>
      <CallToAction
        title="Discuss your requirements"
        text="Share your project, timeline and existing systems."
        href="/contact?topic=it-services"
        label="Describe your project"
      />
    </>
  );
}
