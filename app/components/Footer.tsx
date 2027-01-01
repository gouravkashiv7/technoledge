import Link from "next/link";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import Wordmark from "./Wordmark";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About Technoledge", href: "/about" },
      { label: "Leadership and team", href: "/about#team" },
      { label: "Registrations", href: "/about#registrations" },
      { label: "Our work", href: "/gallery" },
      { label: "Careers", href: "/careers" },
      { label: "Insights", href: "/blog" },
    ],
  },
  {
    title: "Institutions",
    links: [
      { label: "Centre of Excellence", href: "/centre-of-excellence" },
      { label: "Smart laboratories", href: "/centre-of-excellence#smart-labs" },
      {
        label: "Career development",
        href: "/centre-of-excellence#career-development",
      },
      { label: "Training", href: "/courses" },
      { label: "Workeva recruitment", href: "/workeva" },
      { label: "Workux offices", href: "/workux" },
    ],
  },
  {
    title: "IT services",
    links: services.map(({ title, slug }) => ({
      // Short enough for two columns on a phone.
      label: title.replace(" and quality", ""),
      href: `/services/${slug}`,
    })),
  },
];

const legal = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of use", href: "/terms" },
  { label: "Refund policy", href: "/refund-policy" },
];

const linkClass =
  "inline-flex min-h-9 items-center transition-colors duration-200 hover:text-white max-lg:min-h-11 pointer-coarse:min-h-11";

export default function Footer() {
  return (
    <footer className="on-dark border-t border-band-edge bg-band text-[0.9375rem]">
      <div className="shell">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:gap-x-8 md:grid-cols-4 lg:grid-cols-12 lg:py-20">
          <div className="col-span-full lg:col-span-4">
            <Wordmark onDark className="h-7 w-auto" />
            <address className="mt-8 max-w-xs not-italic">
              {site.address}
            </address>
            <p className="mt-4 flex flex-col items-start">
              <a href={site.phone.href} className={linkClass}>
                {site.phone.label}
              </a>
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </p>
          </div>
          {columns.map((column) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className="last-of-type:col-span-2 lg:col-span-2 lg:first-of-type:col-start-6 lg:last-of-type:col-span-3"
            >
              <h2 className="text-[0.9375rem] tracking-normal">
                {column.title}
              </h2>
              <ul
                className={`mt-3 lg:mt-4 ${column === columns.at(-1) ? "max-lg:grid max-lg:grid-cols-2 max-lg:gap-x-6 sm:max-lg:gap-x-8" : ""}`}
              >
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="grid gap-x-8 gap-y-3 border-t border-band-line py-8 lg:grid-cols-12">
          <h2 className="text-[0.9375rem] tracking-normal lg:col-span-4">
            Recruitment fraud notice
          </h2>
          <p className="lg:col-span-8">
            Technoledge never asks for money in exchange for a job offer. If you
            receive such a request, do not pay. Check it with us at{" "}
            <a
              href={`mailto:${site.hrEmail}`}
              className="text-white underline underline-offset-4"
            >
              {site.hrEmail}
            </a>
            .
          </p>
        </div>

        <div className="flex flex-col gap-x-8 gap-y-4 border-t border-band-line pt-6 pb-20 text-sm lg:pt-8 lg:pb-24 lg:flex-row lg:items-center lg:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}
          </p>
          <ul className="flex flex-wrap gap-x-6">
            {legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-6">
            {site.social.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
