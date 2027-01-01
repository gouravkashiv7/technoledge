import { collaborations } from "@/lib/collaborations";
import { formatMonth } from "@/lib/format";
import { ArrowOut } from "./Icons";

/** Signed agreements, one per row, so they can be scanned like a register. */
export default function Collaborations() {
  return (
    <ul className="border-b border-line">
      {collaborations.map(({ name, place, date, description, source }) => (
        <li
          key={name}
          className="grid gap-x-8 gap-y-2 border-t border-line py-6 md:grid-cols-12 lg:py-7"
        >
          <div className="md:col-span-5 lg:col-span-4">
            <h3 className="text-xl tracking-[-0.015em]">{name}</h3>
            <p className="mt-1 text-sm">{place}</p>
          </div>
          {date && (
            <p className="text-sm font-medium text-heading tabular-nums max-md:-order-1 md:col-span-2 md:pt-1">
              <time dateTime={date}>{formatMonth(date)}</time>
            </p>
          )}
          <div className="md:col-span-5 md:col-start-8 lg:col-span-6 lg:col-start-7">
            <p className="max-w-prose">{description}</p>
            {source && (
              <a
                href={source.href}
                className="mt-1 inline-flex min-h-11 items-center gap-1 font-medium text-link underline-offset-4 hover:underline"
              >
                Read the report from {source.label}
                <ArrowOut />
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
