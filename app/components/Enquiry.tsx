import type { EnquiryTopic } from "@/lib/enquiry";
import { site } from "@/lib/site";
import EnquiryForm from "./EnquiryForm";

const contacts = [
  { label: "Phone", text: site.phone.label, href: site.phone.href },
  { label: "WhatsApp", text: site.whatsapp.label, href: site.whatsapp.href },
  { label: "Email", text: site.email, href: `mailto:${site.email}` },
  {
    label: "Recruitment and trainers",
    text: site.hrEmail,
    href: `mailto:${site.hrEmail}`,
  },
];

/** Contact details beside the enquiry form. */
export default function Enquiry({
  title,
  defaultTopic,
}: {
  title: string;
  defaultTopic?: EnquiryTopic;
}) {
  return (
    <section className="section-y" id="enquiry">
      <div className="shell grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-section">{title}</h2>
          <p className="mt-5 max-w-md text-lg">
            Tell us about your institution, company or goals. The right team
            will reply by email.
          </p>
          <dl className="mt-10 max-w-md">
            {contacts.map(({ label, text, href }) => (
              <div key={label} className="border-t border-line py-3">
                <dt className="text-sm">{label}</dt>
                <dd>
                  <a
                    href={href}
                    className="inline-flex min-h-11 items-center font-medium text-graphite underline-offset-4 hover:text-blue-700 hover:underline"
                  >
                    {text}
                  </a>
                </dd>
              </div>
            ))}
            <div className="border-t border-line py-4">
              <dt className="text-sm">Office</dt>
              <dd className="mt-1 text-graphite">{site.address}</dd>
            </div>
          </dl>
        </div>
        <div className="self-start rounded-panel border border-line bg-white p-5 sm:p-10 lg:col-span-6 lg:col-start-7">
          <EnquiryForm defaultTopic={defaultTopic} />
        </div>
      </div>
    </section>
  );
}
