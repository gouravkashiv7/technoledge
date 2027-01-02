import { formatMonth } from "@/lib/format";
import type { GalleryEvent } from "@/lib/gallery";

export default function EventMeta({ event }: { event: GalleryEvent }) {
  return (
    <p className="mt-1 text-sm">
      {event.place && `${event.place}, `}
      <time dateTime={event.date}>{formatMonth(event.date)}</time>
    </p>
  );
}
