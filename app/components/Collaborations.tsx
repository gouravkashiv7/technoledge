import { collaborations } from "@/lib/collaborations";
import { formatMonth } from "@/lib/format";
import { ArrowOut } from "./Icons";

export default function Collaborations() {
  return (
    <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {collaborations.map(({ name, place, date, description, source }) => (
        <li key={name} className="reveal border-t border-graphite pt-6">
          <h3 className="text-xl tracking-[-0.015em]">{name}</h3>
          <p className="mt-1 text-sm">
            {place}
            {date && (
              <>
                , <time dateTime={date}>{formatMonth(date)}</time>
              </>
            )}
          </p>
          <p className="mt-3">{description}</p>
          {source && (
            <a
              href={source.href}
              className="mt-2 inline-flex min-h-11 items-center gap-1 font-medium text-blue-700 underline-offset-4 hover:underline"
            >
              Read the report from {source.label}
              <ArrowOut />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
