# Launch checklist

## Before moving the domain

- [ ] Get the policies reviewed and the open items in [integration-plan.md](integration-plan.md) settled
- [ ] Confirm consent and permission for the photos and logos
- [ ] Set up hosting that runs Node.js 20.9 or later and allows outgoing SMTP
- [ ] Add the email settings from [forms.md](forms.md)
- [ ] Deploy to a temporary address and send one test enquiry and one test job application with a CV
- [ ] Check that both arrive in the right inbox and not in spam
- [ ] Save a full backup of the old site, including its form database
- [ ] Write down every current DNS record

## Protect company email

The old site links to webmail on the same domain (`technoledgeindia.com:2096`). Company email such as `info@` may depend on the current hosting account.

- [ ] Find out where company email is hosted
- [ ] Change only the website records (`A`, `AAAA` or `CNAME` for `www` and the bare domain)
- [ ] Leave the `MX`, SPF, DKIM and DMARC records as they are
- [ ] If the `MX` record points to `technoledgeindia.com` itself, point it to the mail server's own name first, or email will stop when the website moves
- [ ] Do not cancel the old hosting until email works without it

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
