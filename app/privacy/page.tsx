import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import Article from "../components/Article";

export const metadata = pageMetadata(
  "Privacy Policy",
  "What information this website collects, how we use it and how to contact us about it.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <Article
      title="Privacy Policy"
      meta={`Last updated ${formatDate("2026-12-28")}`}
    >
      <p>
        This policy explains how {site.legalName} (&ldquo;Technoledge&rdquo;,
        &ldquo;we&rdquo;) handles personal information collected through this
        website.
      </p>
      <h2>Information you give us</h2>
      <p>
        When you use our contact form, we receive your name, email address,
        topic and message. You can also choose to give us your phone number and,
        for job applications, your CV.
      </p>
      <h2>Information collected automatically</h2>
      <ul>
        <li>
          Your IP address, which our server uses to limit repeated form
          submissions. Our hosting provider may also record it in server logs.
        </li>
        <li>
          Your colour theme, which is saved in your own browser and not sent to
          us.
        </li>
      </ul>
      <p>
        Fonts and some images on this site load from Google and other external
        services, which receive your IP address when your browser requests them.
        This website does not set advertising or analytics cookies.
      </p>
      <h2>How we use your information</h2>
      <p>
        We use the details you send to reply to you, handle your enquiry or
        registration, and consider your job application. Form messages reach us
        by email, so our email provider also processes them.
      </p>
      <h2>Children</h2>
      <p>
        If you are under 18, please ask a parent or guardian before you send us
        your details.
      </p>
      <h2>Your choices</h2>
      <p>
        To see, correct or delete the information you sent us, or to withdraw
        your consent, email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <h2>Changes</h2>
      <p>
        If we change this policy, we will update this page and the date above.
      </p>
    </Article>
  );
}
