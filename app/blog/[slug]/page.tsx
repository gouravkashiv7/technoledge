import Link from "next/link";
import { notFound } from "next/navigation";
import Article from "@/app/components/Article";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import JsonLd from "@/app/components/JsonLd";
import { TextLink } from "@/app/components/PageSections";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

async function findPost(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { title, description, slug, date, updated } = await findPost(params);
  const metadata = pageMetadata(title, description, `/blog/${slug}`);
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: date,
      modifiedTime: updated,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await findPost(params);
  const path = `/blog/${post.slug}`;
  const others = posts.filter(({ slug }) => slug !== post.slug);
  return (
    <>
      <Article
        title={post.title}
        lead={post.summary}
        before={
          <Breadcrumbs
            parent={{ label: "Insights", href: "/blog" }}
            current={{ label: post.title, href: path }}
          />
        }
        meta={
          <>
            By {site.name},{" "}
            <time dateTime={post.date}>{formatDate(post.date)}</time>. Updated{" "}
            <time dateTime={post.updated}>{formatDate(post.updated)}</time>.
          </>
        }
        after={
          <div className="grid gap-x-8 gap-y-12 border-t border-line pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-sub">Put it into practice</h2>
              <p className="mt-2 max-w-sm">{post.next.text}</p>
              <TextLink href={post.next.href}>{post.next.label}</TextLink>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h2 className="text-sub">More articles</h2>
              <ul className="mt-4 border-b border-line">
                {others.map(({ slug, title, summary }) => (
                  <li key={slug} className="border-t border-line">
                    <Link href={`/blog/${slug}`} className="group block py-5">
                      <h3 className="text-lg transition-colors duration-200 group-hover:text-link">
                        {title}
                      </h3>
                      <p className="mt-1">{summary}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        }
      >
        {post.sections.flatMap(({ heading, paragraphs, list }) => [
          <h2 key={heading}>{heading}</h2>,
          ...paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>),
          list && (
            <ul key={`${heading} list`}>
              {list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ),
        ])}
        {post.sources && (
          <p className="border-t border-line pt-6 text-base">
            Source:{" "}
            {post.sources.map(({ label, href }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </p>
        )}
      </Article>
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.updated,
          inLanguage: "en-IN",
          mainEntityOfPage: site.url + path,
          image: `${site.url}/opengraph-image.png`,
          author: { "@id": `${site.url}/#organisation` },
          publisher: { "@id": `${site.url}/#organisation` },
        }}
      />
    </>
  );
}
