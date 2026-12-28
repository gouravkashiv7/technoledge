import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { galleryEvents } from "@/lib/gallery";
import { pageMetadata } from "@/lib/metadata";
import { CallToAction, PageHero, Section } from "../components/PageSections";

export const metadata = pageMetadata(
  "Gallery",
  "Lab inaugurations, placement drives, training and events by Technoledge across India.",
  "/gallery",
);

const years = [...new Set(galleryEvents.map(({ date }) => date.slice(0, 4)))];

const monthFormat = new Intl.DateTimeFormat("en-IN", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Moments that matter">
        Lab openings, placement drives and training programmes we&apos;ve
        delivered with institutions across India.
      </PageHero>
      {years.map((year, i) => (
        <Section key={year} title={year} alt={i % 2 === 0}>
          <ul className="flex flex-wrap justify-center gap-6">
            {galleryEvents
              .filter(({ date }) => date.startsWith(year))
              .map((event) => (
                <li key={event.title} className="w-full sm:w-80">
                  <Card className="h-full gap-3 p-6 rounded-2xl bg-surface border-accent/10 overflow-hidden">
                    {event.image && (
                      <div className="relative aspect-4/3 -mx-6 -mt-6 mb-2">
                        <Image
                          src={event.image.src}
                          alt={event.image.alt}
                          fill
                          sizes="320px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <Badge
                      variant="outline"
                      className="border-accent/30 text-accent"
                    >
                      {event.type}
                    </Badge>
                    <h3 className="text-lg font-bold text-text-primary">
                      {event.title}
                    </h3>
                    <p className="text-sm text-text-muted">
                      <time dateTime={event.date}>
                        {monthFormat.format(new Date(event.date))}
                      </time>
                      , {event.place}
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {event.description}
                    </p>
                  </Card>
                </li>
              ))}
          </ul>
        </Section>
      ))}
      <CallToAction
        title="Host an event with us"
        text="Plan a placement drive, workshop or lab opening at your institution."
      />
    </>
  );
}
