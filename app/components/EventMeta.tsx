import type { GalleryEvent } from "@/lib/gallery";

const monthFormat = new Intl.DateTimeFormat("en-IN", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default function EventMeta({ event }: { event: GalleryEvent }) {
  return (
    <p className="mt-1 text-sm">
      {event.place},{" "}
      <time dateTime={event.date}>
        {monthFormat.format(new Date(event.date))}
      </time>
    </p>
  );
}
