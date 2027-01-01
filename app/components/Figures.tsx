import { figures } from "@/lib/company";

/** The company's main figures on a dark band. */
export default function Figures() {
  return (
    <div className="border-y border-band-edge bg-band">
      <dl className="shell grid grid-cols-2 gap-y-7 py-8 text-white lg:grid-cols-4 lg:py-10">
        {figures.map(({ value, label }) => (
          <div
            key={label}
            className="flex flex-col-reverse justify-end border-white/20 even:border-l even:pl-4 sm:even:pl-5 lg:not-first:border-l lg:not-first:pl-12"
          >
            <dt className="mt-2 text-sm text-band-text sm:text-base">
              {label}
            </dt>
            <dd className="font-display text-[clamp(1.75rem,1.3rem+2vw,3rem)] font-medium leading-none tracking-[-0.035em]">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
