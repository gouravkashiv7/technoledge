import { pageMetadata } from "@/lib/metadata";
import {
  CallToAction,
  FeatureGrid,
  PageHero,
  Section,
} from "../components/PageSections";
import StatsSection from "../components/StatsSection";

export const metadata = pageMetadata(
  "Workux Office Spaces",
  "Flexible, secure office spaces from 1,000 to 15,000 sq ft with hostel, transport, canteen and round-the-clock access.",
  "/workux",
);

const stats = [
  { value: 12, suffix: "", label: "Workspaces" },
  { value: 600, suffix: "+", label: "Hostel Rooms" },
  { value: 500, suffix: "+", label: "Employees" },
  { value: 30, suffix: "+", label: "Active Companies" },
];

const facilities = [
  {
    icon: "schedule",
    title: "24x7 Access",
    description: "Space by the hour, day, month or year, always open.",
  },
  {
    icon: "hotel",
    title: "Hostel",
    description: "Accommodation for your employees on the same campus.",
  },
  {
    icon: "directions_bus",
    title: "Transport",
    description: "Safe, reliable travel with GPS-enabled vehicles.",
  },
  {
    icon: "security",
    title: "Security",
    description: "Guards at key points and CCTV throughout the campus.",
  },
  {
    icon: "lan",
    title: "Leased Line",
    description: "A dedicated fibre connection for dependable operations.",
  },
  {
    icon: "restaurant",
    title: "Canteen",
    description: "Fresh meals without leaving the workplace.",
  },
  {
    icon: "theaters",
    title: "Auditorium",
    description:
      "An air-conditioned venue for conferences, seminars and presentations.",
  },
  {
    icon: "lock",
    title: "Lockers",
    description: "Secure storage for belongings and confidential documents.",
  },
  {
    icon: "local_parking",
    title: "Parking",
    description: "Ample car parking close to your office.",
  },
  {
    icon: "fitness_center",
    title: "Gym",
    description: "A healthy perk that helps you attract and keep talent.",
  },
  {
    icon: "sports_esports",
    title: "Games",
    description: "Game rooms and a playground where teams can unwind.",
  },
  {
    icon: "park",
    title: "Green Campus",
    description: "A green, pollution-free setting to work in.",
  },
];

export default function WorkuxPage() {
  return (
    <>
      <PageHero eyebrow="Workux" title="A better place to work">
        Flexible, affordable offices for businesses of every size, from 1,000 to
        15,000 sq ft, on a campus with everything your team needs.
      </PageHero>
      <StatsSection stats={stats} />
      <Section title="Campus Facilities" id="facilities" alt>
        <FeatureGrid items={facilities} columns={4} />
      </Section>
      <CallToAction
        title="Find your space"
        href="/contact?topic=office-space"
        text="Tell us the size of your team and we'll suggest an office."
        label="Book a Visit"
      />
    </>
  );
}
