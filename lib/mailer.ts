import nodemailer from "nodemailer";
import { type Enquiry, enquiryTopics } from "@/lib/enquiry";
import { site } from "@/lib/site";

/** Sends an enquiry to the company inbox. Settings are described in docs/forms.md. */
export async function sendEnquiry(enquiry: Enquiry) {
  const {
    EMAIL_USER,
    EMAIL_APP_PASSWORD,
    EMAIL_HOST,
    EMAIL_PORT,
    CONTACT_FORM_TO,
  } = process.env;
  if (!EMAIL_USER || !EMAIL_APP_PASSWORD)
    throw new Error(
      "EMAIL_USER and EMAIL_APP_PASSWORD must be set to send enquiries",
    );

  const port = Number(EMAIL_PORT || 465);
  const transport = nodemailer.createTransport({
    host: EMAIL_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: EMAIL_USER, pass: EMAIL_APP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const name = `${enquiry.firstName} ${enquiry.lastName}`;
  const topic =
    enquiryTopics.find(({ value }) => value === enquiry.topic)?.label ??
    enquiry.topic;

  await transport.sendMail({
    from: { name: `${site.name} website`, address: EMAIL_USER },
    to: CONTACT_FORM_TO || EMAIL_USER,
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
