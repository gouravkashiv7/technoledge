import Link from "next/link";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import {
  CallToAction,
  FactRow,
  PageHero,
  Section,
} from "../components/PageSections";

export const metadata = pageMetadata(
  "Workux Managed Office Spaces",
  "Rent flexible, secure office space from 1,000 to 15,000 sq ft on a serviced campus, with a hostel, transport, canteen and round-the-clock access.",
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
    group: "To work",
    items: [
      {
        title: "24-hour access",
        description: "Space by the hour, day, month or year, always open.",
      },
      {
        title: "Leased line",
        description: "A dedicated fibre connection for dependable operations.",
      },
      {
        title: "Auditorium",
        description:
          "An air-conditioned venue for conferences, seminars and presentations.",
      },
      {
        title: "Lockers",
        description:
          "Secure storage for belongings and confidential documents.",
      },
    ],
  },
  {
    group: "To arrive and stay",
    items: [
      {
        title: "Hostel",
        description: "Accommodation for your employees on the same campus.",
      },
      {
        title: "Transport",
        description: "Safe, reliable travel with GPS-enabled vehicles.",
      },
      {
        title: "Parking",
        description: "Ample car parking close to your office.",
      },
      {
        title: "Security",
        description: "Guards at key points and CCTV throughout the campus.",
      },
    ],
  },
  {
    group: "To take a break",
    items: [
      {
        title: "Canteen",
        description: "Fresh meals without leaving the workplace.",
      },
      {
        title: "Gym",
        description: "Fitness facilities for your team on campus.",
      },
      { title: "Games", description: "Game rooms and a playground." },
      {
        title: "Green campus",
        description: "A green, pollution-free setting to work in.",
      },
    ],
  },
];

export default function WorkuxPage() {
  return (
    <>
      <PageHero
        eyebrow="Workux"
        title="Managed office spaces on a full-service campus"
        actions={
          <>
            <Button asChild>
              <Link href="/contact?topic=office-space">Book a visit</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="#facilities">See the facilities</Link>
            </Button>
          </>
        }
      >
        Flexible offices for businesses of every size, from 1,000 to 15,000 sq
        ft, with the facilities your team needs on site.
      </PageHero>
      <FactRow items={figures} />
      <Section
        title="Campus facilities"
        intro="What is on site, by when you need it."
        id="facilities"
      >
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-3">
          {facilities.map(({ group, items }) => (
            <div key={group} className="border-t border-strong pt-5">
              <h3 className="text-sub">{group}</h3>
              <dl className="mt-5 space-y-5 sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:gap-x-8 sm:max-lg:space-y-0 sm:max-lg:gap-y-5">
                {items.map(({ title, description }) => (
                  <div key={title}>
                    <dt className="font-medium text-heading">{title}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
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
