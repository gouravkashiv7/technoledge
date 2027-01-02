"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryEvent, Photo } from "@/lib/gallery";
import { cn } from "@/lib/utils";
import EventMeta from "../components/EventMeta";
import { Arrow, ArrowBack, CloseIcon, ExpandIcon } from "../components/Icons";

const types = ["Inauguration", "Training", "Placement", "Event"] as const;
const labels: Record<GalleryEvent["type"], string> = {
  Inauguration: "Lab openings",
  Training: "Training",
  Placement: "Placement",
  Event: "Events",
};

/** Our work by year. Visitors can filter it and open any photograph. */
export default function GalleryBrowser({ events }: { events: GalleryEvent[] }) {
  const [type, setType] = useState<GalleryEvent["type"]>();
  const [open, setOpen] = useState<string>();

  const shown = events.filter((event) => !type || event.type === type);
  const years = [...new Set(shown.map(({ date }) => date.slice(0, 4)))].map(
    (year) => {
      const all = shown.filter(({ date }) => date.startsWith(year));
      // Entries without a photograph close the year, so the rows stay even.
      return {
        year,
        pictured: all.filter(({ image }) => image),
        plain: all.filter(({ image }) => !image),
      };
    },
  );
  const album = years.flatMap(({ pictured }) =>
    pictured.flatMap((event) =>
      [event.image ?? [], event.more ?? []]
        .flat()
        .map((photo) => ({ event, photo })),
    ),
  );

  return (
    <>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Show</legend>
        {[undefined, ...types].map((value) => (
          <button
            key={value ?? "all"}
            type="button"
            aria-pressed={type === value}
            onClick={() => setType(value)}
            className={cn(
              "min-h-11 cursor-pointer rounded-control border px-4 text-[0.9375rem] font-medium transition-colors duration-200",
              type === value
                ? "border-link bg-selected text-link"
                : "border-line hover:border-strong hover:text-heading",
            )}
          >
            {value ? labels[value] : "All work"}
          </button>
        ))}
      </fieldset>
      <p aria-live="polite" className="sr-only">
        {shown.length} entries
      </p>
      <nav aria-label="Years" className="mt-4">
        <ul className="-mx-2 flex flex-wrap">
          {years.map(({ year }) => (
            <li key={year}>
              <a
                href={`#year-${year}`}
                className="inline-flex min-h-11 items-center px-2 font-medium text-link tabular-nums underline-offset-4 hover:underline"
              >
                {year}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {years.map(({ year, pictured, plain }) => (
        <section
          key={year}
          id={`year-${year}`}
          className="mt-10 grid gap-x-8 gap-y-6 border-t border-line pt-8 lg:mt-14 lg:grid-cols-12 lg:pt-10"
        >
          <h3 className="text-section tabular-nums lg:col-span-2">{year}</h3>
          <div className="lg:col-span-10">
            {pictured.length > 0 && (
              <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                {pictured.map((event) => (
                  <li key={event.title}>
                    {event.image && (
                      <button
                        type="button"
                        aria-label={`Enlarge photo: ${event.title}${event.more ? `, ${event.more.length + 1} photos` : ""}`}
                        onClick={() => setOpen(event.image?.src)}
                        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-panel"
                      >
                        <Image
                          src={event.image.src}
                          alt={event.image.alt}
                          width={event.image.width}
                          height={event.image.height}
                          sizes="(min-width: 80rem) 24rem, (min-width: 64rem) 38vw, (min-width: 40rem) 46vw, 100vw"
                          className="aspect-4/3 w-full object-cover"
                        />
                        {event.more && (
                          <span className="absolute bottom-3 left-3 flex h-9 items-center rounded-control bg-scrim/80 px-3 text-sm font-medium text-white">
                            {event.more.length + 1} photos
                          </span>
                        )}
                        <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-control bg-scrim/80 text-white transition-colors duration-200 group-hover:bg-scrim">
                          <ExpandIcon />
                        </span>
                      </button>
                    )}
                    <EventText event={event} className="mt-4" />
                  </li>
                ))}
              </ul>
            )}
            {plain.length > 0 && (
              <ul
                className={cn(
                  "grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-3",
                  pictured.length > 0 && "mt-10",
                )}
              >
                {plain.map((event) => (
                  <li key={event.title} className="border-t border-line pt-4">
                    <EventText event={event} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
      <Viewer
        src={open}
        album={album}
        onChange={setOpen}
        onClose={() => setOpen(undefined)}
      />
    </>
  );
}

function EventText({
  event,
  className,
}: {
  event: GalleryEvent;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="text-sm font-medium text-link">
        {event.type === "Inauguration" ? "Lab opening" : event.type}
      </p>
      <h4 className="mt-1 font-display text-xl font-semibold tracking-[-0.015em] text-balance text-heading">
        {event.title}
      </h4>
      <EventMeta event={event} />
      <p className="mt-2">{event.description}</p>
    </div>
  );
}

/** The browser's own dialog keeps focus inside, closes with Escape and returns focus. */
function Viewer({
  src,
  album,
  onChange,
  onClose,
}: {
  src?: string;
  album: { event: GalleryEvent; photo: Photo }[];
  onChange: (src: string) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = src !== undefined;

  useEffect(() => {
    if (!isOpen) return;
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const index = album.findIndex(({ photo }) => photo.src === src);
  if (index === -1) return null;
  const { event, photo } = album[index];
  const step = (by: number) =>
    onChange(album[(index + by + album.length) % album.length].photo.src);
  const control =
    "grid size-11 cursor-pointer place-items-center rounded-control border border-white/40 text-white transition-colors duration-200 hover:bg-white hover:text-scrim focus-visible:outline-white";

  return (
    <dialog
      ref={dialog}
      aria-label={event.title}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-4 text-white backdrop:bg-black sm:p-8"
    >
      <div className="pointer-events-none mx-auto flex h-full max-w-6xl flex-col *:pointer-events-auto">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm tabular-nums">
            {index + 1} of {album.length}
          </p>
          <button
            type="button"
            aria-label="Close photo"
            onClick={() => dialog.current?.close()}
            className={control}
          >
            <CloseIcon />
          </button>
        </div>
        <div className="relative my-4 grid min-h-0 grow place-items-center">
          {/* The photo covers this as soon as it arrives. */}
          <span aria-hidden="true" className="text-sm text-white/70">
            Loading photo…
          </span>
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 72rem) 72rem, 100vw"
            className="object-contain"
          />
        </div>
        <div className="flex items-end justify-between gap-6">
          <div aria-live="polite">
            <p className="font-display text-lg font-medium sm:text-xl">
              {event.title}
            </p>
            <EventMeta event={event} />
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => step(-1)}
              className={control}
            >
              <ArrowBack />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => step(1)}
              className={control}
            >
              <Arrow />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
