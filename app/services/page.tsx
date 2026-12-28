import Link from "next/link";
import { Card } from "@/components/ui/card";
import { pageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";
import {
  CallToAction,
  PageHero,
  Section,
  TagList,
} from "../components/PageSections";

export const metadata = pageMetadata(
  "IT Services",
  "Cloud, Salesforce, blockchain, analytics, education software, product development, testing and medical billing services from Technoledge.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="IT Services" title="Technology that moves you forward">
        Tell us what you want to achieve. Our teams can plan it, build it, test
        it and support it.
      </PageHero>
      <Section title="What We Do" alt>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <li key={service.slug}>
              <Card className="relative h-full gap-3 p-6 rounded-2xl bg-surface border-accent/10 hover:border-accent/50 focus-within:border-accent transition-colors">
                <span
                  aria-hidden="true"
                  className="material-icons-round text-4xl! text-accent"
                >
                  {service.icon}
                </span>
                <h3 className="text-lg font-bold text-text-primary">
                  <Link
                    href={`/services/${service.slug}`}
                    className="after:absolute after:inset-0"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="text-sm text-text-secondary">{service.tagline}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="We Also Help With">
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
        title="Start a project"
        text="Share your requirements and we'll suggest a way forward."
        href="/contact?topic=it-services"
      />
    </>
  );
}
