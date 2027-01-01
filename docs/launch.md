# Launch checklist

> On 1 January 2027 the domain already served a newer website that is not built from this repository. Settle which site should be live, and the [conflicting facts](company-facts.md), before following this list. Its addresses, such as `/about/` and `/centres-of-excellence/robotics/`, would also need redirects.

## Before moving the domain

- [ ] Get the policies reviewed and the open items in [integration-plan.md](integration-plan.md) settled
- [ ] Confirm consent and permission for the photos and logos
- [ ] Set up hosting that runs Node.js 20.9 or later and allows outgoing SMTP
- [x] Add the email settings from [forms.md](forms.md)
- [ ] Deploy to a temporary address and send one test enquiry and one test job application with a CV
- [ ] Check that both arrive in the right inbox and not in spam
- [ ] Save a full backup of the old site, including its form database
- [ ] Write down every current DNS record

## Protect company email

DNS on 28 December 2026: the domain uses Google Workspace for email, but the first mail record (`MX`, priority 0) still points to `technoledgeindia.com` itself, which is the old web host. Google's records come after it. Mail from outside may therefore arrive in the old host's webmail (`technoledgeindia.com:2096`) and not in Gmail.

- [ ] Send a message from an outside address and see whether it arrives in Gmail or in the old webmail
- [ ] Check that every address in use, such as `info@`, `hr@` and `online@`, exists in Google Workspace
- [ ] Copy anything needed from the old webmail
- [ ] Remove the priority 0 `MX` record for `technoledgeindia.com`, and keep the five Google ones. Do this before the website moves
- [ ] Send another outside message to confirm that Gmail receives it
- [ ] For the website move, change only the `A` record for the bare domain and the `CNAME` for `www`
- [ ] Keep the old hosting account until DNS has moved elsewhere: its name servers (`webhostbox.net`) answer for the whole domain, email included

## Moving the domain

- [ ] Lower the DNS TTL to 5 minutes a day before
- [ ] Make `www.technoledgeindia.com` the main address and redirect `technoledgeindia.com` to it
- [ ] Turn on HTTPS for both
- [ ] If you own `technoledge.in`, redirect it too

## After the move

- [ ] Open a few old addresses, such as `/COE.html` and `/contact%20page.html`, and check that they redirect
- [ ] Send a test enquiry from the live site
- [ ] Send and receive a message with `info@technoledgeindia.com`
- [ ] Submit `https://www.technoledgeindia.com/sitemap.xml` in Google Search Console
- [ ] Watch for "page not found" errors for a few weeks
- [ ] Keep the redirects for at least a year
