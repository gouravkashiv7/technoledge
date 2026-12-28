import Link from "next/link";
import { notFound } from "next/navigation";
import Article from "@/app/components/Article";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { posts } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

async function findPost(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { title, summary, slug } = await findPost(params);
  return pageMetadata(title, summary, `/blog/${slug}`);
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await findPost(params);
  return (
    <Article
      title={post.title}
      meta={<time dateTime={post.date}>{formatDate(post.date)}</time>}
    >
      {post.sections.map((section) => (
        <section key={section.heading} className="space-y-4">
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      <p className="pt-6">
        <Link href="/blog">Back to all posts</Link>
      </p>
    </Article>
  );
}
