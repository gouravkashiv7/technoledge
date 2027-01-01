import {
  Children,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

const toId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const isHeading = (
  node: ReactNode,
): node is ReactElement<{ id?: string; children: string }> =>
  isValidElement<{ children?: unknown }>(node) &&
  node.type === "h2" &&
  typeof node.props.children === "string";

/**
 * A plain, readable page for blog posts and policies. Each h2 gets an address
 * of its own, and wide screens list them beside the text.
 */
export default function Article({
  title,
  meta,
  lead,
  before,
  after,
  children,
}: {
  title: string;
  meta: ReactNode;
  lead?: string;
  before?: ReactNode;
  after?: ReactNode;
  children: ReactNode;
}) {
  const headings: string[] = [];
  const content = Children.toArray(children).map((node) => {
    if (!isHeading(node)) return node;
    const heading = node.props.children;
    headings.push(heading);
    return cloneElement(node, { id: toId(heading) });
  });

  return (
    <article className="shell grid grid-cols-1 gap-x-8 pt-8 pb-16 lg:grid-cols-12 lg:pt-14 lg:pb-24">
      <header className="lg:col-span-9">
        {before}
        <h1 className="mt-4 text-title">{title}</h1>
        {lead && (
          <p className="mt-5 max-w-3xl text-lg sm:text-xl sm:leading-relaxed">
            {lead}
          </p>
        )}
        <p className="mt-5 text-sm">{meta}</p>
      </header>
      <div className="mt-10 max-w-[42rem] space-y-4 border-t border-line pt-10 text-lg leading-[1.7] lg:col-span-8 lg:mt-12 [&>:first-child]:mt-0 [&_a]:text-link [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:text-sub [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
        {content}
      </div>
      <nav
        aria-label="On this page"
        className="mt-12 self-start max-lg:hidden lg:sticky lg:top-28 lg:col-span-3 lg:col-start-10"
      >
        <p className="text-sm font-medium text-heading">On this page</p>
        <ul className="mt-3 border-l border-line text-[0.9375rem]">
          {headings.map((heading) => (
            <li key={heading}>
              <a
                href={`#${toId(heading)}`}
                className="-ml-px block border-l border-transparent py-1.5 pl-4 transition-colors duration-200 hover:border-link hover:text-link"
              >
                {heading}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {after && <div className="mt-16 lg:col-span-12">{after}</div>}
    </article>
  );
}
