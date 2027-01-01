"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const photos = [
  {
    file: "iec-lab-opening",
    alt: "Guests at the opening of the Centre of Excellence in the computer lab",
    campus: "IEC Group of Institutions",
    caption: "Centre opening, Greater Noida, 2022",
  },
  {
    file: "iec-college-lab",
    alt: "Students in uniform at computers in a full campus lab",
    campus: "IEC College",
    caption: "Students in the campus lab, Greater Noida, 2026",
  },
  {
    file: "solar-training",
    alt: "Students practising solar panel installation outdoors",
    campus: "CU Shah University",
    caption: "Solar installation training, Gujarat, 2019",
  },
];

export default function CampusPhotos() {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  return (
    <figure className="relative isolate flex flex-col sm:aspect-4/3 sm:justify-end overflow-hidden rounded-panel bg-band-raised lg:aspect-auto lg:h-full lg:min-h-[30rem]">
      <div className="relative aspect-4/3 sm:absolute sm:inset-0 sm:-z-10 sm:aspect-auto">
        <Image
          src={`/images/events/${photo.file}.webp`}
          alt={photo.alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 88rem) 685px, (min-width: 64rem) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <figcaption className="flex w-full flex-col sm:flex-row sm:items-end justify-between gap-2 sm:bg-linear-to-t from-scrim via-scrim/70 to-transparent px-4 pt-3 sm:pt-16 pb-4 text-white sm:pl-7 sm:pr-20 sm:pb-7 lg:pr-7">
        <div aria-live="polite" aria-atomic="true">
          <p className="font-display text-lg font-medium sm:text-xl">
            {photo.campus}
          </p>
          <p className="text-sm">{photo.caption}</p>
        </div>
        <div className="flex gap-2">
          {[-1, 1].map((step) => (
            <button
              key={step}
              type="button"
              aria-label={
                step === 1 ? "Next campus photo" : "Previous campus photo"
              }
              onClick={() =>
                setIndex((index + step + photos.length) % photos.length)
              }
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/65 hover:bg-white hover:text-scrim"
            >
              {step === 1 ? <ArrowRight size={20} /> : <ArrowLeft size={20} />}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
