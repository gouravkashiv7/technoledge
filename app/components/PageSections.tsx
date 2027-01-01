import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Arrow } from "./Icons";

export interface Feature {
  title: string;
  description: string;
}

export interface Photo {
  src: string;
  alt: string;
}

/** The opening of every inner page. */
export function PageHero({
  eyebrow,
  title,
  children,
  image,
  imageNote,
  aside,
  actions,
}: {
  eyebrow: ReactNode;
  title: string;
  children: ReactNode;
  image?: Photo;
  /** Shown over the picture, for example to mark a concept image. */
  imageNote?: string;
  /** Shown where the picture would be. */
  aside?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="on-dark overflow-hidden border-b border-band-edge bg-band">
      <div
        className={cn(
          "shell grid grid-cols-1 gap-x-12 gap-y-10 py-14 lg:py-20",
          image && "items-center lg:grid-cols-12",
          aside && "lg:grid-cols-12",
        )}
      >
        <div
          className={cn(
            "min-w-0",
            image && "lg:col-span-6",
            aside && "lg:col-span-7",
            !image && !aside && "max-w-4xl",
          )}
        >
          <div className="text-[0.9375rem] font-medium text-band-accent">
            {eyebrow}
          </div>
          <h1 className="mt-4 text-title">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg">{children}</p>
          {actions && (
            <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
          )}
        </div>
        {image && (
          <figure className="relative lg:col-span-6">
            <Image
              src={image.src}
              alt={image.alt}
              width={1000}
              height={750}
              priority
              sizes="(min-width: 64rem) 46vw, 100vw"
              className="aspect-4/3 w-full rounded-panel object-cover"
            />
            {imageNote && (
              <figcaption className="label absolute bottom-3 left-3 rounded bg-scrim/85 px-2 py-1 text-white">
                {imageNote}
              </figcaption>
            )}
          </figure>
        )}
        {aside && (
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}

/** Heading on the left, content on the right or below. */
export function Section({
  title,
  intro,
  id,
  alt = false,
  split = false,
  action,
  children,
}: {
  title: string;
  intro?: ReactNode;
  id?: string;
  alt?: boolean;
  /** Puts the heading beside the content on wide screens. */
  split?: boolean;
  /** A link to more. It follows the content on phones. */
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("section-y", alt && "bg-surface")}>
      <div className="shell grid grid-cols-1 gap-x-8 gap-y-9 lg:grid-cols-12 lg:gap-y-14">
        <div className={split ? "lg:col-span-4" : "max-w-3xl lg:col-span-8"}>
          <h2 className="text-section">{title}</h2>
          {intro && <p className="mt-4 max-w-2xl text-lg sm:mt-5">{intro}</p>}
        </div>
        <div
          className={cn(
            "min-w-0",
            split ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-12",
          )}
        >
          {children}
        </div>
        {action && (
          <div className="lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-end lg:justify-self-end">
            {action}
          </div>
        )}
      </div>
    </section>
  );
}

/** Figures about one service, under its opening. */
export function FactRow({
  items,
}: {
  items: { value: string; label: string }[];
}) {
  return (
    <section aria-label="Key figures" className="bg-surface">
      <dl className="shell grid grid-cols-2 gap-x-8 gap-y-8 py-10 lg:grid-cols-4 lg:py-14">
        {items.map(({ value, label }) => (
          <div
            key={label}
            className="flex flex-col-reverse justify-end border-t border-strong pt-4"
          >
            <dt className="mt-1.5 max-w-60">{label}</dt>
            <dd className="font-display text-section font-semibold leading-none tracking-[-0.04em] text-heading tabular-nums">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** A plain ruled list of titled points. */
export function FeatureList({
  items,
  columns = 2,
}: {
  items: Feature[];
  columns?: 1 | 2 | 3;
}) {
  return (
    <ul
      className={cn(
        "grid gap-x-8",
        columns > 1 && items.length !== 3 && "sm:grid-cols-2",
        columns === 3 && items.length === 3 && "md:grid-cols-3",
        columns === 3 && "lg:grid-cols-3",
      )}
    >
      {items.map((item) => (
        <li key={item.title} className="border-t border-line py-6">
          <h3 className="text-xl tracking-[-0.015em]">{item.title}</h3>
          <p className="mt-2 max-w-prose">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}

/** Numbered because the order matters. */
export function Steps({ items }: { items: Feature[] }) {
  return (
    <ol
      className={cn(
        "grid gap-x-8 gap-y-10",
        items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3",
      )}
    >
      {items.map((step, i) => (
        <li key={step.title} className="border-t-2 border-strong pt-5">
          <span aria-hidden="true" className="label text-link">
            Step {i + 1}
          </span>
          <h3 className="mt-2 text-sub">{step.title}</h3>
          <p className="mt-2">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}

export function TagList({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
      {items.map((item) => (
        <li
          key={item}
          className="border-t border-line py-3 font-medium text-heading"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export interface Logo {
  name: string;
  src: string;
}

export function LogoGrid({
  logos,
  columns = 6,
  rest,
}: {
  logos: Logo[];
  columns?: 4 | 6;
  /** A line of text that completes the last row. */
  rest?: string;
}) {
  const gap = (perRow: number) => perRow - (logos.length % perRow);
  return (
    <ul
      className={cn(
        "grid overflow-hidden rounded-panel border-l border-t border-tile-line bg-tile",
        columns === 6
          ? "grid-cols-3 lg:grid-cols-6"
          : "grid-cols-2 sm:grid-cols-4",
      )}
    >
      {logos.map(({ name, src }) => (
        <li
          key={name}
          className="relative h-24 border-b border-r border-tile-line sm:h-28 lg:h-32"
        >
          <Image
            src={src}
            alt={name}
            fill
            sizes="(min-width: 64rem) 220px, 40vw"
            className="object-contain px-4 py-5 sm:px-6 sm:py-7"
          />
        </li>
      ))}
      {rest && (
        <li
          style={
            {
              "--gap": gap(columns / 2),
              "--gap-wide": gap(columns),
            } as CSSProperties
          }
          className="col-[span_var(--gap)] flex items-center border-b border-r border-tile-line px-4 text-sm font-medium text-[#182230] sm:px-6 sm:text-base lg:col-[span_var(--gap-wide)]"
        >
          {rest}
        </li>
      )}
    </ul>
  );
}

export interface Quote {
  name: string;
  role: string;
  quote: string;
  image: string;
}

export function Attribution({ item }: { item: Quote }) {
  return (
    <figcaption className="mt-6 flex items-center gap-4">
      <Image
        src={item.image}
        alt=""
        width={48}
        height={48}
        className="size-12 rounded-full object-cover"
      />
      <span>
        <span className="block font-medium text-heading">{item.name}</span>
        <span className="block text-sm">{item.role}</span>
      </span>
    </figcaption>
  );
}

/** The first quote leads, and the others support it. */
export function Quotes({ items: [lead, ...others] }: { items: Quote[] }) {
  return (
    <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
      <figure className="lg:col-span-7 lg:pr-8">
        <blockquote className="font-display text-quote tracking-[-0.02em] text-heading">
          <p>&ldquo;{lead.quote}&rdquo;</p>
        </blockquote>
        <Attribution item={lead} />
      </figure>
      <div className="grid gap-10 md:max-lg:grid-cols-2 lg:col-span-5">
        {others.map((item) => (
          <figure
            key={item.name}
            className="flex flex-col border-t border-line pt-6"
          >
            <blockquote className="text-heading">
              <p>&ldquo;{item.quote}&rdquo;</p>
            </blockquote>
            <Attribution item={item} />
          </figure>
        ))}
      </div>
    </div>
  );
}

export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/link inline-flex min-h-11 items-center gap-2 font-medium text-link underline-offset-4 hover:underline",
        className,
      )}
    >
      {children}
      <span className="transition-transform duration-200 group-hover/link:translate-x-0.5">
        <Arrow />
      </span>
    </Link>
  );
}

export function CallToAction({
  title,
  text,
  href = "/contact",
  label = "Contact us",
  second,
}: {
  title: string;
  text: string;
  href?: string;
  label?: string;
  second?: { href: string; label: string };
}) {
  return (
    <section className="on-dark border-t border-band-edge bg-band-raised">
      <div className="shell py-16 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-8 lg:py-20">
        <div className="lg:col-span-7">
          <h2 className="text-section">{title}</h2>
          <p className="mt-4 max-w-xl text-lg">{text}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3 lg:col-span-5 lg:mt-0 lg:justify-end">
          <Button asChild>
            <Link href={href}>{label}</Link>
          </Button>
          {second && (
            <Button asChild variant="ghost">
              <Link href={second.href}>{second.label}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
