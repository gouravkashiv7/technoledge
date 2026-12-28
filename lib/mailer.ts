import nodemailer from "nodemailer";
import { type Enquiry, enquiryTopics } from "@/lib/enquiry";
import { site } from "@/lib/site";

/** Sends an enquiry to the company inbox. Settings are described in docs/forms.md. */
export async function sendEnquiry(enquiry: Enquiry) {
  const { SMTP_USER, SMTP_PASS, SMTP_HOST, SMTP_PORT, CONTACT_FORM_TO } =
    process.env;
  if (!SMTP_USER || !SMTP_PASS)
    throw new Error("SMTP_USER and SMTP_PASS must be set to send enquiries");

  const port = Number(SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const name = `${enquiry.firstName} ${enquiry.lastName}`;
  const topic =
    enquiryTopics.find(({ value }) => value === enquiry.topic)?.label ??
    enquiry.topic;

  await transport.sendMail({
    from: { name: `${site.name} website`, address: SMTP_USER },
    to: CONTACT_FORM_TO || SMTP_USER,
    replyTo: { name, address: enquiry.email },
    subject: `${topic}: ${name}`,
    text: [
      `Topic: ${topic}`,
      `Name: ${name}`,
      `Email: ${enquiry.email}`,
      enquiry.phone && `Phone: ${enquiry.phone}`,
      `\n${enquiry.message}`,
    ]
      .filter(Boolean)
      .join("\n"),
    attachments: enquiry.cv && [
      {
        filename: `CV - ${name}.${enquiry.cv.extension}`,
        content: enquiry.cv.content,
      },
    ],
  });
}
