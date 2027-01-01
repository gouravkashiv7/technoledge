import Image from "next/image";
import { milestones } from "@/lib/company";

export default function Journey() {
  return (
    <ol className="border-b border-line">
      {milestones.map(({ year, title, text, image }) => (
        <li
          key={year}
          className="grid gap-x-8 gap-y-2 border-t border-line py-7 sm:grid-cols-[8rem_1fr] lg:grid-cols-12 lg:py-9"
        >
          <p className="font-display text-section font-medium leading-none tracking-[-0.04em] text-link tabular-nums lg:col-span-3">
            {year}
          </p>
          <div className="lg:col-span-5">
            <h3 className="text-sub">{title}</h3>
            <p className="mt-2 max-w-prose">{text}</p>
          </div>
          {image && (
            <Image
              {...image}
              alt={image.alt}
              sizes="(min-width: 88rem) 26rem, (min-width: 64rem) 32vw, 100vw"
              className="mt-4 aspect-16/9 w-full rounded-panel object-cover sm:max-lg:col-start-2 lg:col-span-4 lg:mt-0"
            />
          )}
        </li>
      ))}
    </ol>
  );
}
