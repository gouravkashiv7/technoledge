import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";
import { Arrow } from "../components/Icons";
import {
  CallToAction,
  PageHero,
  Section,
  TagList,
} from "../components/PageSections";

export const metadata = pageMetadata(
  "IT Outsourcing & Software Development Services",
  "Cloud, Salesforce, blockchain, analytics, education software, product development, testing and medical billing services from Technoledge.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Technology services and IT outsourcing"
      >
        Our teams plan, build, test and support software and data systems for
        businesses and institutions.
      </PageHero>
      <Section title="Services" split>
        <ul className="border-b border-line">
          {services.map((service) => (
            <li key={service.slug} className="reveal border-t border-line">
              <Link
                href={`/services/${service.slug}`}
                className="group flex items-center justify-between gap-6 py-6"
              >
                <span>
                  <h3 className="text-sub transition-colors duration-200 group-hover:text-blue-700">
                    {service.title}
                  </h3>
                  <span className="mt-1 block">{service.summary}</span>
                </span>
                <span className="shrink-0 text-blue-700 transition-transform duration-200 group-hover:translate-x-1">
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Related capabilities" split alt>
        <TagList
          items={[
            "Cybersecurity",
            "DevOps",
            "Data engineering",
            "Mobile apps",
            "Digital marketing",
          ]}
        />
      </Section>
      <CallToAction
        title="Discuss your requirements"
        text="Share your project, timeline and existing systems."
        href="/contact?topic=it-services"
      />
    </>
  );
}
