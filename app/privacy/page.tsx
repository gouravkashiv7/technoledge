import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import Article from "../components/Article";

export const metadata = pageMetadata(
  "Privacy Policy",
  "What information the Technoledge website collects, how we use it, and how to see, correct or delete the details you sent us.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <Article
      title="Privacy policy"
      meta={`Last updated ${formatDate("2026-12-30")}`}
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
      <p>
        Our server uses your IP address to limit repeated form submissions. Our
        hosting provider may also record it in server logs.
      </p>
      <p>
        To stop spam, Vercel BotID checks technical signals from your browser
        when you use a page with our contact form. It decides only whether a
        message comes from a person or an automated program.
      </p>
      <p>
        Fonts and images load from this website, not from other companies. This
        website does not set advertising or analytics cookies.
      </p>
      <h2>Visitor statistics</h2>
      <p>
        We count visits with Vercel Web Analytics to see which pages are useful.
        It records the page, the site that linked to it, the country, and the
        type of device and browser. We also count how many enquiries are sent on
        each topic and how often the WhatsApp button is used.
      </p>
      <p>
        It works without cookies and does not show us who you are. To tell one
        visit from another, it uses a code made from the request, which resets
        every day.
      </p>
      <h2>WhatsApp</h2>
      <p>
        If you message us on WhatsApp, we receive your phone number, profile
        name and message. WhatsApp also handles this information under its own
        privacy policy. The button only opens WhatsApp when you select it.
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
