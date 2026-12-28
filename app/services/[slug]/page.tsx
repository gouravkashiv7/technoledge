import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CallToAction,
  FeatureList,
  PageHero,
  Section,
  TagList,
} from "@/app/components/PageSections";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";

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
  const { title, summary, slug } = await findService(params);
  return pageMetadata(title, summary, `/services/${slug}`);
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const service = await findService(params);
  const others = services.filter(({ slug }) => slug !== service.slug);
  return (
    <>
      <PageHero
        eyebrow={service.tagline}
        title={service.title}
        actions={
          <Button asChild>
            <Link href="/contact?topic=it-services">
              Discuss your requirements
            </Link>
          </Button>
        }
      >
        {service.summary}
      </PageHero>
      <Section title="What we do" split>
        <FeatureList items={service.offerings} />
      </Section>
      <Section title={service.extrasTitle} split alt>
        <TagList items={service.extras} />
      </Section>
      <Section title="Other services" split>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {others.map(({ slug, title }) => (
            <li key={slug} className="border-t border-line">
              <Link
                href={`/services/${slug}`}
                className="flex min-h-13 items-center font-medium text-graphite transition-colors duration-200 hover:text-blue-700"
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
      />
    </>
  );
}
