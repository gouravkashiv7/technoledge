import { formatMonth } from "@/lib/format";
import type { Update } from "@/lib/updates";
import { ArrowOut } from "./Icons";

/** LinkedIn posts. Each one links to the original. */
export default function Updates({ items }: { items: Update[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.href} className="reveal border-t border-line">
          <a href={item.href} className="group block">
            <p className="mt-5 text-sm">
              LinkedIn,{" "}
              <time dateTime={item.month}>{formatMonth(item.month)}</time>
            </p>
            <h3 className="mt-1 text-xl tracking-[-0.015em] transition-colors duration-200 group-hover:text-blue-700">
              {item.title}
            </h3>
            <p className="mt-2">{item.text}</p>
            <span className="mt-3 inline-flex items-center gap-1 font-medium text-blue-700 underline-offset-4 group-hover:underline">
              Read on LinkedIn
              <ArrowOut />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
