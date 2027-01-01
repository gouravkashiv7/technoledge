import Link from "next/link";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import Article from "../components/Article";

export const metadata = pageMetadata(
  "Terms of Use",
  "The terms that apply when you use the Technoledge website: our content, courses, services and jobs, links, availability and liability.",
  "/terms",
);

export default function TermsPage() {
  return (
    <Article
      title="Terms of Use"
      meta={`Last updated ${formatDate("2026-12-28")}`}
    >
      <p>
        These terms apply to this website, which is run by {site.legalName}. By
        using the website, you agree to them.
      </p>
      <h2>Using the website</h2>
      <p>
        Please give accurate details when you contact us. Do not use the website
        to break the law, send harmful or offensive content, spread malware or
        disrupt the service.
      </p>
      <h2>Our content</h2>
      <p>
        The text, design, logos and images on this website belong to Technoledge
        or its licensors. Please ask us before you copy or reuse them for
        commercial purposes.
      </p>
      <h2>Courses, services and jobs</h2>
      <p>
        Information here is a general guide. Details can change, and any course,
        service or job is subject to its own agreement. Sending us an enquiry
        does not guarantee admission, placement or employment. Course fees are
        covered by our <Link href="/refund-policy">refund policy</Link>.
      </p>
      <h2>Links to other websites</h2>
      <p>
        We are not responsible for the content or privacy practices of other
        websites we link to.
      </p>
      <h2>Availability and liability</h2>
      <p>
        We work to keep the website accurate and available, but provide it
        &ldquo;as is&rdquo; and cannot promise that it will always be free of
        errors. As far as the law allows, we are not liable for losses caused by
        using the website.
      </p>
      <h2>Privacy and contact</h2>
      <p>
        Our <Link href="/privacy">privacy policy</Link> explains how we handle
        your information. Questions about these terms? Email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </Article>
  );
}
