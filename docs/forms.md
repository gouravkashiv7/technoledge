# Forms

One form handles every enquiry. It is on the homepage and `/contact`, and sends email with [Nodemailer](https://nodemailer.com).

| Topic | Link that preselects it |
|---|---|
| General enquiry | `/contact` |
| Centre of Excellence | `/contact?topic=centre-of-excellence` |
| Course registration | `/contact?topic=courses`, or add `&course=Java` to name a programme in the message |
| IT services | `/contact?topic=it-services` |
| Hire through Workuva | `/contact?topic=hiring` |
| Job application (adds a CV upload) | `/contact?topic=job-application` |
| Workux office space | `/contact?topic=office-space` |

Replying to an enquiry email replies to the visitor.

CVs arrive as email attachments and are not stored on the server. The form accepts PDF, DOC and DOCX files up to 3 MB. Open attachments with care, because the form checks the file type but does not scan for viruses.

## Set up email sending

The form signs in to the mail server with an app password, not OAuth 2.0. These steps are for Gmail and Google Workspace.

1. Turn on 2-Step Verification for the Google account that will send the email.
2. Create an app password at https://myaccount.google.com/apppasswords. Do not use the normal account password.
3. Add these environment variables in the hosting dashboard, then redeploy:

| Variable | Value |
|---|---|
| `EMAIL_USER` | The address that sends the email |
| `EMAIL_APP_PASSWORD` | The 16-character app password |
| `CONTACT_FORM_TO` | Optional: the inbox that receives enquiries (defaults to `EMAIL_USER`) |

For local development, copy `.env.example` to `.env.local` and fill it in. Git ignores `.env.local`. Never commit real values, because this repository is public.

If Google does not host the address, use the mailbox password from your email provider and also set `EMAIL_HOST` and `EMAIL_PORT`. Port 465 uses TLS from the start; other ports must support STARTTLS.

## Hosting

The form runs on the server, so the site needs hosting that runs Node.js and allows outgoing SMTP. Static file hosting will not work.

## Spam protection

- **Vercel BotID, Basic level:** an invisible check that the message comes from a real browser. It is free on every Vercel plan and needs no keys. If the check itself fails, the message is allowed.
- A hidden field that catches simple bots
- Checks on every field, on the server as well as in the browser
- No more than 3 links in a message
- A limit of 5 messages in 10 minutes per visitor

BotID runs only on Vercel, so local copies skip it. Pages with the form are listed in `instrumentation-client.ts`. Add any new page that gets the form there, or BotID will refuse its messages.

The 10-minute limit is kept in memory on each server instance, so it only slows down simple abuse. If spam still gets through, change `basic` to `deepAnalysis` in `instrumentation-client.ts` and `app/actions.ts`. That needs a Vercel Pro plan and has a cost per check.

Refused messages appear in the Vercel logs as "Enquiry refused by the bot check".

## If sending fails

Visitors see an error with the company email and phone number, and what they typed is kept. The cause is in the server log under "Enquiry could not be sent".

## Code

- `app/components/EnquiryForm.tsx`: the form
- `scripts/check-journeys.mjs`: tests of the form that can't send anything
- `app/actions.ts`: submission, spam checks and rate limit
- `instrumentation-client.ts`: pages protected by BotID
- `lib/enquiry.ts`: topics and validation
- `lib/mailer.ts`: Nodemailer setup and email content
