import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FadeIn, StaggerContainer, StaggerItem } from "./MotionWrappers";

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-icons-round ${className}`}>
      {name}
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-primary pt-40 pb-20">
      <div className="absolute top-0 right-0 w-150 h-150 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
      <FadeIn className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
        <p className="text-accent font-semibold tracking-wider uppercase text-sm">
          {eyebrow}
        </p>
        <h1 className="text-4xl md:text-6xl font-display font-bold text-text-primary mt-4">
          {title}
        </h1>
        <p className="text-lg text-text-secondary leading-relaxed mt-6">
          {children}
        </p>
      </FadeIn>
    </section>
  );
}

export function Section({
  title,
  intro,
  id,
  alt = false,
  children,
}: {
  title: string;
  intro?: string;
  id?: string;
  alt?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`py-20 scroll-mt-20 ${alt ? "bg-surface-alt" : "bg-primary"}`}
    >
      <div className="container mx-auto px-4">
        <FadeIn className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-text-primary">
            {title}
          </h2>
          {intro && (
            <p className="text-text-secondary leading-relaxed mt-4">{intro}</p>
          )}
        </FadeIn>
        {children}
      </div>
    </section>
  );
}

export function FeatureGrid({
  items,
  columns = 3,
}: {
  items: Feature[];
  columns?: 3 | 4;
}) {
  return (
    <StaggerContainer
      className={`grid grid-cols-1 sm:grid-cols-2 gap-6 ${columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
    >
      {items.map((item) => (
        <StaggerItem key={item.title} className="h-full">
          <Card className="h-full gap-3 p-6 rounded-2xl bg-surface/60 border-accent/10 hover:border-accent/40 transition-colors">
            <Icon name={item.icon} className="text-4xl! text-accent" />
            <h3 className="text-lg font-bold text-text-primary">
              {item.title}
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              {item.description}
            </p>
          </Card>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}

export function Steps({
  items,
}: {
  items: { title: string; description: string }[];
}) {
  return (
    <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {items.map((step, i) => (
        <li key={step.title}>
          <FadeIn delay={i * 0.1}>
            <span
              aria-hidden="true"
              className="w-12 h-12 rounded-full bg-accent text-text-inverse font-display font-bold text-xl flex items-center justify-center"
            >
              {i + 1}
            </span>
            <h3 className="text-xl font-bold text-text-primary mt-4">
              {step.title}
            </h3>
            <p className="text-text-secondary leading-relaxed mt-2">
              {step.description}
            </p>
          </FadeIn>
        </li>
      ))}
    </ol>
  );
}

export function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
      {items.map((item) => (
        <li
          key={item}
          className="px-5 py-2 rounded-full border border-accent/20 bg-surface/60 text-text-secondary font-medium"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function CallToAction({
  title,
  text,
  href = "/contact",
  label = "Contact Us",
}: {
  title: string;
  text: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="py-20 bg-primary">
      <FadeIn className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center rounded-3xl border border-accent/20 bg-accent/10 px-6 py-12">
          <h2 className="text-3xl font-display font-bold text-text-primary">
            {title}
          </h2>
          <p className="text-text-secondary mt-4 mb-8">{text}</p>
          <Button
            asChild
            size="lg"
            className="rounded-full h-14 px-8 bg-accent hover:bg-accent-dark text-text-inverse font-bold shadow-glow"
          >
            <Link href={href}>{label}</Link>
          </Button>
        </div>
      </FadeIn>
    </section>
  );
}

export function LogoGrid({
  logos,
}: {
  logos: { name: string; src: string }[];
}) {
  return (
    <ul className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
      {logos.map((logo) => (
        <li
          key={logo.src}
          className="relative w-40 h-24 rounded-2xl bg-white border border-accent/10"
        >
          <Image
            src={logo.src}
            alt={logo.name}
            fill
            sizes="160px"
            className="object-contain p-4"
          />
        </li>
      ))}
    </ul>
  );
}
