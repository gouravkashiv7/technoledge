import Image from "next/image";
import { galleryEvents } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import Collaborations from "../components/Collaborations";
import EventMeta from "../components/EventMeta";
import { CallToAction, PageHero, Section } from "../components/PageSections";

export const metadata = pageMetadata(
  "Campus Labs, Training & Placement Gallery",
  "University collaborations, laboratory inaugurations, placement drives, training programmes and events delivered by Technoledge across India.",
  "/gallery",
);

const years = [...new Set(galleryEvents.map(({ date }) => date.slice(0, 4)))];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Laboratories, training and placement drives across India"
        image={{
          src: "/images/events/bncet-lab-opening.webp",
          alt: "Guests beside a student project vehicle at the BNCET laboratory opening, Lucknow",
        }}
      >
        A record of the laboratories we have opened and the programmes we have
        run with institutions since 2017.
      </PageHero>
      <Section title="Collaborations" id="collaborations">
        <Collaborations />
      </Section>
      {years.map((year, i) => (
        <Section key={year} title={year} alt={i % 2 === 0}>
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {galleryEvents
              .filter(({ date }) => date.startsWith(year))
              .map((event) => (
                <li key={event.title} className="reveal">
                  {event.image && (
                    <Image
                      src={event.image.src}
                      alt={event.image.alt}
                      width={1000}
                      height={750}
                      sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 48vw, 100vw"
                      className="mb-5 aspect-4/3 w-full rounded-panel object-cover"
                    />
                  )}
                  <p className="text-sm font-medium text-blue-700">
                    {event.type}
                  </p>
                  <h3 className="mt-1 text-xl tracking-[-0.015em]">
                    {event.title}
                  </h3>
                  <EventMeta event={event} />
                  <p className="mt-2">{event.description}</p>
                </li>
              ))}
          </ul>
        </Section>
      ))}
      <CallToAction
        title="Plan a programme with us"
        text="Arrange a placement drive, workshop or laboratory at your institution."
      />
    </>
  );
}
