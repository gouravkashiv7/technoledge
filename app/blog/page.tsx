import Link from "next/link";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { posts } from "@/lib/posts";
import { PageHero, Section } from "../components/PageSections";

export const metadata = pageMetadata(
  "Insights",
  "Articles on education policy, project based learning and research skills from Technoledge.",
  "/blog",
);

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Notes on education, skills and research"
      >
        Short articles for institutions, faculty and students.
      </PageHero>
      <Section title="Articles" split>
        <ul className="border-b border-line">
          {posts.map((post) => (
            <li key={post.slug} className="border-t border-line">
              <Link href={`/blog/${post.slug}`} className="group block py-7">
                <time dateTime={post.date} className="text-sm">
                  {formatDate(post.date)}
                </time>
                <h3 className="mt-1 text-sub transition-colors duration-200 group-hover:text-blue-700">
                  {post.title}
                </h3>
                <p className="mt-2">{post.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
