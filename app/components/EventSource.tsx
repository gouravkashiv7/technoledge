import type { GalleryEvent } from "@/lib/gallery";
import { ArrowOut } from "./Icons";

/** Links to the published report of an event, when there is one. */
export default function EventSource({ event }: { event: GalleryEvent }) {
  if (!event.source) return null;
  return (
    <a
      href={event.source.href}
      className="mt-2 inline-flex min-h-11 items-center gap-1 font-medium text-blue-700 underline-offset-4 hover:underline"
    >
      Read the report from {event.source.label}
      <ArrowOut />
    </a>
  );
}
