import { collaborations } from "@/lib/collaborations";
import { formatMonth } from "@/lib/format";
import { ArrowOut } from "./Icons";

/** Signed agreements, one per row, so they can be scanned like a register. */
export default function Collaborations({ limit }: { limit?: number }) {
  return (
    <ul className="border-b border-line">
      {collaborations
        .slice(0, limit)
        .map(({ name, place, date, description, source }) => (
          <li
            key={name}
            className="grid gap-x-8 gap-y-2 border-t border-line py-6 md:grid-cols-12 lg:py-7"
          >
            <div className="md:col-span-5">
              <h3 className="text-xl tracking-[-0.015em]">{name}</h3>
              <p className="mt-1 text-sm">
                {place}
                {date && (
                  <>
                    , <time dateTime={date}>{formatMonth(date)}</time>
                  </>
                )}
              </p>
            </div>
            <div className="md:col-span-7">
              <p className="max-w-prose">{description}</p>
              {source && (
                <a
                  href={source.href}
                  className="mt-1 inline-flex min-h-11 items-center gap-1 font-medium text-link underline-offset-4 hover:underline"
                >
                  Source: {source.label}
                  <ArrowOut />
                </a>
              )}
            </div>
          </li>
        ))}
    </ul>
  );
}
