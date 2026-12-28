import Link from "next/link";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import {
  CallToAction,
  FeatureList,
  PageHero,
  Section,
} from "../components/PageSections";

export const metadata = pageMetadata(
  "Workux Office Spaces",
  "Flexible, secure office spaces from 1,000 to 15,000 sq ft with hostel, transport, canteen and round-the-clock access.",
  "/workux",
);

const figures = [
  { value: "12", label: "Workspaces" },
  { value: "600+", label: "Hostel rooms" },
  { value: "500+", label: "Employees" },
  { value: "30+", label: "Active companies" },
];

const facilities = [
  {
    title: "24-hour access",
    description: "Space by the hour, day, month or year, always open.",
  },
  {
    title: "Hostel",
    description: "Accommodation for your employees on the same campus.",
  },
  {
    title: "Transport",
    description: "Safe, reliable travel with GPS-enabled vehicles.",
  },
  {
    title: "Security",
    description: "Guards at key points and CCTV throughout the campus.",
  },
  {
    title: "Leased line",
    description: "A dedicated fibre connection for dependable operations.",
  },
  {
    title: "Canteen",
    description: "Fresh meals without leaving the workplace.",
  },
  {
    title: "Auditorium",
    description:
      "An air-conditioned venue for conferences, seminars and presentations.",
  },
  {
    title: "Lockers",
    description: "Secure storage for belongings and confidential documents.",
  },
  {
    title: "Parking",
    description: "Ample car parking close to your office.",
  },
  {
    title: "Gym",
    description: "Fitness facilities for your team on campus.",
  },
  {
    title: "Games",
    description: "Game rooms and a playground.",
  },
  {
    title: "Green campus",
    description: "A green, pollution-free setting to work in.",
  },
];

export default function WorkuxPage() {
  return (
    <>
      <PageHero
        eyebrow="Workux"
        title="Managed office spaces on a full-service campus"
        actions={
          <Button asChild>
            <Link href="/contact?topic=office-space">Book a visit</Link>
          </Button>
        }
      >
        Flexible offices for businesses of every size, from 1,000 to 15,000 sq
        ft, with the facilities your team needs on site.
      </PageHero>
      <section className="bg-surface">
        <dl className="shell grid grid-cols-2 gap-8 py-12 lg:grid-cols-4 lg:py-16">
          {figures.map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col-reverse justify-end border-t border-graphite pt-4"
            >
              <dt className="mt-1">{label}</dt>
              <dd className="font-display text-5xl font-semibold leading-none tracking-[-0.04em] text-graphite tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <Section title="Campus facilities" id="facilities">
        <FeatureList items={facilities} columns={3} />
      </Section>
      <CallToAction
        title="Find an office for your team"
        href="/contact?topic=office-space"
        text="Tell us the size of your team and when you need the space."
        label="Book a visit"
      />
    </>
  );
}
