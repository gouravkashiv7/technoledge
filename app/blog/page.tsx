import Link from "next/link";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { posts } from "@/lib/posts";
import { PageHero, Section } from "../components/PageSections";

export const metadata = pageMetadata(
  "Blog",
  "Ideas on education policy, project-based learning and research skills from Technoledge.",
  "/blog",
);

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Blog" title="Ideas for better learning">
        Practical thoughts on education, skills and research.
      </PageHero>
      <Section title="Latest Posts" alt>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <li key={post.slug}>
              <Card className="relative h-full gap-3 p-6 rounded-2xl bg-surface border-accent/10 hover:border-accent/50 focus-within:border-accent transition-colors">
                <time dateTime={post.date} className="text-sm text-text-muted">
                  {formatDate(post.date)}
                </time>
                <h3 className="text-xl font-bold text-text-primary">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="after:absolute after:inset-0"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="text-text-secondary">{post.summary}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
