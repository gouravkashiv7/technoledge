import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Arrow } from "./components/Icons";
import { PageHero, Section } from "./components/PageSections";

export const metadata: Metadata = {
  title: "Page not found",
  alternates: { canonical: null },
};

const places = [
  {
    label: "Centre of Excellence",
    text: "Laboratories for colleges and universities",
    href: "/centre-of-excellence",
  },
  {
    label: "Training",
    text: "Programmes by field, subject and tool",
    href: "/courses",
  },
  {
    label: "Technology services",
    text: "Software, cloud, data and testing",
    href: "/services",
  },
  {
    label: "Recruitment",
    text: "Hiring and campus drives with Workuva",
    href: "/workuva",
  },
  {
    label: "About Technoledge",
    text: "Our founder, history and partners",
    href: "/about",
  },
];

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="Error 404"
        title="We can’t find that page"
        actions={
          <>
            <Button asChild>
              <Link href="/">Go to the homepage</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/contact">Contact us</Link>
            </Button>
          </>
        }
      >
        It may have moved, or the address may be mistyped.
      </PageHero>
      <Section title="Try one of these" split>
        <ul className="border-b border-line">
          {places.map(({ label, text, href }) => (
            <li key={href} className="border-t border-line">
              <Link
                href={href}
                className="group flex items-center justify-between gap-6 py-5"
              >
                <span>
                  <span className="block font-display text-xl font-semibold tracking-[-0.015em] text-heading transition-colors duration-200 group-hover:text-link">
                    {label}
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
    </>
  );
}
