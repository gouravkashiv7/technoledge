import Link from "next/link";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";
import { updates } from "@/lib/updates";
import { PageHero, Section, TextLink } from "../components/PageSections";
import Updates from "../components/Updates";

const linkedIn = site.social[0];

export const metadata = pageMetadata(
  "Insights on Education & Smart Labs",
  "Articles and company updates on education policy, practical learning, smart laboratories and Centres of Excellence from Technoledge.",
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
                <h3 className="mt-1 text-sub transition-colors duration-200 group-hover:text-link">
                  {post.title}
                </h3>
                <p className="mt-2">{post.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section
        title="Updates from LinkedIn"
        intro="Recent posts from our company page, shortened. Each one links to the original."
        id="updates"
        action={<TextLink href={linkedIn.href}>Follow us on LinkedIn</TextLink>}
        alt
      >
        <Updates items={updates} />
      </Section>
    </>
  );
}
