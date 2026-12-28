import { notFound } from "next/navigation";
import {
  CallToAction,
  FeatureGrid,
  PageHero,
  Section,
  TagList,
} from "@/app/components/PageSections";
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
  return (
    <>
      <PageHero eyebrow={service.tagline} title={service.title}>
        {service.summary}
      </PageHero>
      <Section title="How We Can Help" alt>
        <FeatureGrid
          items={service.offerings.map((item) => ({
            ...item,
            icon: "check_circle",
          }))}
        />
      </Section>
      <Section title={service.extrasTitle}>
        <TagList items={service.extras} />
      </Section>
      <CallToAction
        title="Talk to our team"
        text="Tell us about your project and what you need."
        href="/contact?topic=it-services"
      />
    </>
  );
}
