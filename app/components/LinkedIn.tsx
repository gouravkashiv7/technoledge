import { ArrowOut } from "./Icons";

/** A link to a person's own profile. */
export default function LinkedIn({
  name,
  href,
}: {
  name: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="inline-flex min-h-11 items-center gap-1 font-medium text-link underline-offset-4 hover:underline in-[.on-dark]:text-band-accent"
    >
      LinkedIn<span className="sr-only"> profile of {name}</span>
      <ArrowOut />
    </a>
  );
}
