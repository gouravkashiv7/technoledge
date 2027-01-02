import Image from "next/image";
import { formatMonth } from "@/lib/format";
import { founder } from "@/lib/team";
import { ArrowOut } from "../components/Icons";
import LinkedIn from "../components/LinkedIn";

/** The founder's profile. */
export default function Founder() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-name"
      className="on-dark section-y border-y border-band-edge bg-band"
    >
      <div className="shell grid gap-x-8 gap-y-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
        {/* The portrait is 420px wide, so it is never shown larger. */}
        <div className="sm:max-lg:w-80 lg:col-span-4">
          <Image
            src={founder.image}
            alt="Anand Thakur speaking on stage at Innofest, Jaipur"
            width={420}
            height={525}
            sizes="(min-width: 64rem) 25rem, (min-width: 40rem) 20rem, 100vw"
            className="aspect-4/5 w-full max-w-100 rounded-panel object-cover"
          />
        </div>
        <div className="lg:col-span-8 lg:row-span-2 xl:col-span-7 xl:col-start-6">
          <p className="text-[0.9375rem] font-medium text-band-accent">
            About the founder
          </p>
          <h2 id="founder-name" className="mt-3 text-hero tracking-[-0.045em]">
            {founder.name}
          </h2>
          <p className="mt-3 text-lg text-white">{founder.role}, Technoledge</p>
          <LinkedIn name={founder.name} href={founder.linkedin} />
          <p className="mt-6 font-display text-quote tracking-[-0.02em] text-white">
            {founder.lead}
          </p>
          <div className="mt-6 max-w-prose space-y-4 text-lg">
            {founder.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <h3 className="mt-10 text-base tracking-normal">In public</h3>
          <ul className="mt-3 max-w-prose border-b border-band-line">
            {founder.record.map(({ date, text, source }) => (
              <li
                key={date}
                className="grid gap-x-6 gap-y-1 border-t border-band-line py-4 sm:grid-cols-[9rem_1fr]"
              >
                <time dateTime={date} className="font-medium text-white">
                  {formatMonth(date)}
                </time>
                <div>
                  <p>{text}</p>
                  {source && (
                    <a
                      href={source.href}
                      className="inline-flex min-h-11 items-center gap-1 font-medium text-band-accent underline-offset-4 hover:underline"
                    >
                      Post by {source.label}
                      <ArrowOut />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <dl className="max-w-100 self-start border-b border-band-line lg:col-span-4">
          {founder.background.map(({ label, text }) => (
            <div key={label} className="border-t border-band-line py-4">
              <dt className="text-sm">{label}</dt>
              <dd className="mt-0.5 font-medium text-white">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
