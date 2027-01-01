import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CampusPhotos from "./CampusPhotos";

const figures = [
  ["24+", "Centres of Excellence"],
  ["72+", "Academic associations"],
  ["200+", "Corporate partners"],
  ["10,800+", "Candidates trained"],
];

export default function Hero() {
  return (
    <section>
      <div className="shell grid items-center gap-7 py-8 lg:grid-cols-[46fr_54fr] lg:gap-12 lg:py-16 xl:py-16">
        <div>
          <p className="flex items-center gap-3 text-sm font-medium text-body">
            <span className="h-0.5 w-9 bg-brand-red" />
            Across India since 2010
          </p>
          <h1 className="mt-6 text-hero tracking-[-0.045em] text-heading">
            Centres of Excellence for applied research
          </h1>
          <p className="mt-5 max-w-lg sm:text-lg">
            Technoledge helps colleges and universities set up smart labs, train
            faculty and bring industry projects into the curriculum.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-6">
            <Button asChild className="max-sm:px-4">
              <Link href="/contact?topic=centre-of-excellence">
                Plan a campus lab <ArrowRight size={18} />
              </Link>
            </Button>
            <Link
              href="#business"
              className="inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-heading underline decoration-body/50 underline-offset-6 hover:text-link"
            >
              Business services
            </Link>
          </div>
        </div>
        <CampusPhotos />
      </div>
      <div className="border-y border-band-edge bg-band">
        <dl className="shell grid grid-cols-2 gap-y-7 py-8 text-white lg:grid-cols-4 lg:py-10">
          {figures.map(([value, label]) => (
            <div
              key={label}
              className="flex flex-col-reverse justify-end border-white/20 even:border-l even:pl-5 lg:not-first:border-l lg:not-first:pl-12"
            >
              <dt className="mt-2 text-sm text-band-text sm:text-base">
                {label}
              </dt>
              <dd className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-none tracking-[-0.035em]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
