import type { EnquiryTopic } from "@/lib/enquiry";
import { site } from "@/lib/site";
import EnquiryForm from "./EnquiryForm";
import { ArrowOut } from "./Icons";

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
  defaultMessage,
}: {
  title: string;
  defaultTopic?: EnquiryTopic;
  defaultMessage?: string;
}) {
  return (
    <section className="section-y" id="enquiry">
      <div className="shell grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
        <div className="lg:col-span-5">
          <h2 className="text-section">{title}</h2>
          <p className="mt-5 max-w-md text-lg">
            Tell us about your institution, company or goals. The right team
            will reply by email.
          </p>
        </div>
        <div className="self-start rounded-panel border border-line bg-raised p-5 sm:p-10 lg:col-span-6 lg:col-start-7 lg:row-span-2">
          <EnquiryForm
            // Another link to this page starts the form again.
            key={`${defaultTopic} ${defaultMessage}`}
            defaultTopic={defaultTopic}
            defaultMessage={defaultMessage}
          />
        </div>
        <div className="lg:col-span-5">
          <dl className="gap-x-8 sm:max-lg:grid sm:max-lg:grid-cols-2 lg:max-w-md">
            {contacts.map(({ label, text, href }) => (
              <div key={label} className="border-t border-line py-3">
                <dt className="text-sm">{label}</dt>
                <dd>
                  <a
                    href={href}
                    className="inline-flex min-h-11 items-center font-medium text-heading underline-offset-4 hover:text-link hover:underline"
                  >
                    {text}
                  </a>
                </dd>
              </div>
            ))}
            <div className="border-t border-line py-4">
              <dt className="text-sm">Office</dt>
              <dd className="mt-1 text-heading">{site.address}</dd>
              <dd>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
                  className="inline-flex min-h-11 items-center gap-1 font-medium text-link underline-offset-4 hover:underline"
                >
                  Open in Google Maps
                  <ArrowOut />
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
