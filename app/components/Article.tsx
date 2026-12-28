import type { ReactNode } from "react";

/** A plain, readable page for blog posts and policies. */
export default function Article({
  title,
  meta,
  children,
}: {
  title: string;
  meta: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="bg-primary pt-36 pb-20">
      <div className="container mx-auto px-4 max-w-3xl text-text-secondary leading-relaxed space-y-4 [&_h2]:text-2xl [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-text-primary [&_h2]:pt-6 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_a]:text-accent-dark [&_a]:underline dark:[&_a]:text-accent-light">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-text-primary">
          {title}
        </h1>
        <p className="text-sm text-text-muted">{meta}</p>
        {children}
      </div>
    </article>
  );
}
