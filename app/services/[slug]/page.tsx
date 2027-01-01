import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import JsonLd from "@/app/components/JsonLd";
import {
  CallToAction,
  FeatureList,
  PageHero,
  Section,
} from "@/app/components/PageSections";
import { Button } from "@/components/ui/button";
import { courses } from "@/lib/courses";
import { pageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function findService(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return services.find((service) => service.slug === slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">) {
  const { title, tagline, summary, offerings, slug } =
    await findService(params);
  const first = offerings
    .slice(0, 3)
    .map((offering) => offering.title.toLowerCase())
    .join(", ");
  return pageMetadata(
    `${title}: ${tagline}`,
    `${summary} Includes ${first} and more, from Technoledge in Greater Noida.`,
    `/services/${slug}`,
  );
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const service = await findService(params);
  const path = `/services/${service.slug}`;
  const others = services.filter(({ slug }) => slug !== service.slug);
  const training = courses.filter(({ title }) =>
    service.courses.includes(title),
  );
  return (
    <>
      <PageHero
        eyebrow={
          <Breadcrumbs
            parent={{ label: "Services", href: "/services" }}
            current={{ label: service.title, href: path }}
          />
        }
        title={service.title}
        actions={
          <Button asChild>
            <Link href="/contact?topic=it-services">
              Discuss your requirements
            </Link>
          </Button>
        }
        aside={
          <>
            <h2 className="text-base tracking-normal">{service.extrasTitle}</h2>
            <ul className="mt-3 border-b border-band-line">
              {service.extras.map((extra) => (
                <li key={extra} className="border-t border-band-line py-2.5">
                  {extra}
                </li>
              ))}
            </ul>
          </>
        }
      >
        {service.summary}
      </PageHero>
      <Section title="What we do" intro={`${service.tagline}.`}>
        <FeatureList items={service.offerings} columns={3} />
      </Section>
      <Section
        title="Before we talk"
        intro="You don't need every answer. These are the questions that shape the work, so a few notes on each will make the first conversation more useful."
        split
        alt
      >
        <ol className="border-b border-line">
          {service.questions.map((question, i) => (
            <li
              key={question}
              className="flex gap-5 border-t border-line py-5 text-lg text-heading"
            >
              <span
                aria-hidden="true"
                className="font-display font-medium text-link tabular-nums"
              >
                {i + 1}
              </span>
              {question}
            </li>
          ))}
        </ol>
      </Section>
      {training.length > 0 && (
        <Section
          title="Train your own team"
          intro="We also teach this subject to students, faculty and company teams."
          split
        >
          <ul className="border-b border-line">
            {training.map(({ title, detail }) => (
              <li key={title} className="border-t border-line py-4">
                <h3 className="text-lg tracking-[-0.015em]">{title}</h3>
                <p>{detail}</p>
                <Link
                  href={`/contact?topic=courses&course=${encodeURIComponent(title)}`}
                  className="inline-flex min-h-11 items-center font-medium text-link underline-offset-4 hover:underline"
                >
                  Ask about {title}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <Section title="Other services" split alt={training.length > 0}>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {others.map(({ slug, title }) => (
            <li key={slug} className="border-t border-line">
              <Link
                href={`/services/${slug}`}
                className="flex min-h-13 items-center font-medium text-heading transition-colors duration-200 hover:text-link"
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CallToAction
        title="Discuss your requirements"
        text="Tell us about your project and what you need."
        href="/contact?topic=it-services"
        label="Describe your project"
      />
      <JsonLd
        data={{
          "@type": "Service",
          name: service.title,
          serviceType: service.tagline,
          description: service.summary,
          url: site.url + path,
          areaServed: "IN",
          provider: { "@id": `${site.url}/#organisation` },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: service.title,
            itemListElement: service.offerings.map(
              ({ title, description }) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: title, description },
              }),
            ),
          },
        }}
      />
    </>
  );
}
