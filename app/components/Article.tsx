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
    <article className="shell section-y">
      <div className="max-w-3xl space-y-4 text-[1.0625rem] [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-8 [&_h2]:text-sub [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
        <h1 className="text-title">{title}</h1>
        <p className="text-sm">{meta}</p>
        {children}
      </div>
    </article>
  );
}
