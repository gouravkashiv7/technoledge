import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import Article from "../components/Article";

export const metadata = pageMetadata(
  "Refund Policy",
  "How to cancel or reschedule a Technoledge training course or internship, when you receive a refund, and what happens if we cancel a class.",
  "/refund-policy",
);

export default function RefundPolicyPage() {
  return (
    <Article
      title="Refund Policy"
      meta={`Last updated ${formatDate("2026-12-28")}`}
    >
      <h2>Registration</h2>
      <p>
        A training course registration is confirmed once registration is
        complete and we have received full billing information.
      </p>
      <h2>Cancelling or rescheduling</h2>
      <ul>
        <li>
          To cancel or reschedule, email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </li>
        <li>
          Cancel within 10 calendar days of registering to receive a full refund
          of the registration fees you paid.
        </li>
        <li>
          If you cancel later than that, or do not attend, the full cost of
          registration applies.
        </li>
        <li>There is no refund if you choose to transfer.</li>
        <li>Internship fees are not returned if you withdraw after joining.</li>
      </ul>
      <h2>If we cancel a class</h2>
      <p>
        We may cancel a class if too few students enrol. If we do, you will
        receive a full refund of all fees paid.
      </p>
      <h2>Ending a student&apos;s place</h2>
      <p>
        We may end a student&apos;s place immediately for unsatisfactory
        progress, breaking safety rules, disrupting other students, abusive
        behaviour, being under the influence of alcohol or drugs, or late
        payment of fees.
      </p>
    </Article>
  );
}
