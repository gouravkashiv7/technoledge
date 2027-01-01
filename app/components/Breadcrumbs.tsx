import Link from "next/link";
import { site } from "@/lib/site";
import JsonLd from "./JsonLd";

/** Where a page sits below its section. The last step is the page itself. */
export default function Breadcrumbs({
  parent,
  current,
}: {
  parent: { label: string; href: string };
  current: { label: string; href: string };
}) {
  const steps = [{ label: "Home", href: "/" }, parent];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center text-[0.9375rem]">
          {steps.map(({ label, href }, i) => (
            <li key={href} className="flex items-center">
              <Link
                href={href}
                className="inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline"
              >
                {label}
              </Link>
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="mx-2 opacity-60">
                  /
                </span>
              )}
            </li>
          ))}
          <li aria-current="page" className="sr-only">
            {current.label}
          </li>
        </ol>
      </nav>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [...steps, current].map(({ label, href }, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: label,
            item: new URL(href, site.url).href,
          })),
        }}
      />
    </>
  );
}
