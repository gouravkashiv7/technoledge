# Integration plan

Move the live site's content into this repo. The design is described in [design.md](design.md).

## Phase 1: correct the basics (done)

- Contact details, domain, social links and legal name
- Statistics, timeline, testimonials and organisations
- Navigation, buttons and footer links, including mobile menu scrolling
- Invented placements and events replaced with events from the live gallery
- Unsupported staff and lab figures removed

## Phase 2: main pages (done)

| Page | Source on the live site |
|---|---|
| `/about` | `aboutmain.html`, `infinite-team.html` |
| `/centre-of-excellence` | `COE.html` |
| `/courses` | `PBL.html`, `more-courses.html` |
| `/workuva` (earlier `/workeva`) | `Workeva.html` |
| `/workux` | `workux.html` |
| `/contact` | `contact page.html` |

The header and footer are in the shared layout. Menus are in `navigation` in `lib/site.ts`, footer columns are in `app/components/Footer.tsx`, and new pages also go in `sitePaths` for the sitemap. The course list is in `lib/courses.ts`.

## Phase 3: supporting content (done)

| Page | Notes |
|---|---|
| `/services` and 8 service pages | Same services as the live site, with new wording. Content is in `lib/services.ts` |
| `/gallery` | 19 dated events, 18 with photos. Content is in `lib/gallery.ts` |
| `/careers` | How to apply, with CV upload. No vacancies are listed |
| `/blog` and 3 posts | New posts on the live blog's topics. Content is in `lib/posts.ts` |
| `/privacy`, `/terms`, `/refund-policy` | See "Legal review" below |

Registrations and affiliations are on `/about#registrations`.

## Phase 4: forms (built, needs email settings)

Contact, course registration and job applications use one form with spam protection. See [forms.md](forms.md) for setup.

## Phase 5: switch over (code done, domain not moved)

All 27 working page addresses on the old site redirect permanently to their new pages. The list is in `lib/redirects.ts`. The old login page has no replacement and shows the "page not found" page.

Follow [launch.md](launch.md) to move the domain.

## Open items

- **Photos and logos:** all images come from technoledgeindia.com and are in `public/images`. Check that you have consent from the people shown and permission to show each client, institution and registration logo. The academic logos include IIT Delhi, IIT Madras and NIT Tiruchirappalli.
- **Workux photos:** the live site uses stock photos from a website template, so none are shown. Add real campus photos when you have them.
- **Form email settings:** `EMAIL_USER` and `EMAIL_APP_PASSWORD` were added in Vercel for Production on 29 December 2026. Preview deployments do not have them, so their forms show the "could not send" message.
- **Hosting:** the new site needs hosting that runs Node.js. Confirm where it will run before phase 5.
- **Legal review:** the privacy policy and terms are new. The live versions name a different company, cite US law, describe accounts and payments this site doesn't have, and allow personal data to be sold. The refund policy keeps the live rules in simpler words. A lawyer should review all three before launch, including the governing law, data retention and grievance contact details that Indian law may require.
- **WhatsApp:** the button uses the main phone number. Confirm that WhatsApp is active on it, or change `whatsapp` in `lib/site.ts`.
- **Visitor statistics:** turn on Web Analytics for the project in Vercel, then redeploy. Counts of enquiries by topic and WhatsApp clicks need a Vercel Pro plan.
- **LinkedIn updates:** 10 posts from November and December 2026 are in `lib/updates.ts`, shortened, with their graphics. They do not refresh by themselves. The graphics carry the shield logo.
- **LinkedIn details that differ from this site:** the page gives H 151, Sector 63, Noida as the headquarters and 2022 as the founding year. This site uses the Greater Noida address and 2010.
- **Collaborations:** five are in `lib/collaborations.ts`. IEC University and RIMT University come from published reports. The owner confirmed CSIT Durg, Government Engineering College Ajmer and IIMT University on 30 December 2026. Add the signing months for Ajmer and IIMT when known, and photos when you have the originals. When a centre opens, add it to `lib/gallery.ts` as an inauguration. Jaipur Engineering College is on hold.
- **Posts by Dr Aditi Sharma:** wanted on the site in place of the company's LinkedIn posts, including the Telangana event. LinkedIn shows personal profiles only after sign-in, so the text and photos must be supplied, with her agreement. Also waiting for details of UPITS 2026.
- **Blog posts:** approve the 3 posts and set their publication dates in `lib/posts.ts`.
- **Registrations:** confirm each one is current, and add certificate numbers if you want them shown.
- **Homepage wording to confirm:** how a Centre of Excellence project runs (discussion, scope, installation, staff training), and that faculty support is included.
- **Case studies:** each installation needs its scope of work, facilities installed and results before it can have its own page. We have only the name, place, month and one photo.
- **Institutions and clients:** confirm that each logo reflects real work, especially IIT Delhi, IIT Madras and NIT Tiruchirappalli.
- **Photos of real equipment:** the robotic arm, printer and electronics pictures are concept renders and are labelled as such. Replace them with photographs of your own labs when you have them.
- **Staff links on the old site:** `login.html` and webmail (`technoledgeindia.com:2096`) are not on this site. Tell staff the new webmail address before moving the domain.
- **Phase 2 details to confirm as current:** the team list and roles, Workux facility figures, Workuva's free training with food and lodging, and no fee for employers.

## Content left out on purpose

- AI matching, psychometric profiling, predictive hiring and the shared-success pay model: there was no evidence for them, so the sections were removed.
- The 5 full blog posts (`post_1.html` to `post_5.html`): they include template filler, and their wording suggests they were copied. For example, one is addressed to "UK institutions". New posts cover the same topics.
- "Complies with ISMS and SOC standards" (billing page) and "certified Salesforce consultants": add them once there is proof.
- The original service page wording: one page names another company ("Itransition's team"), so it may have been copied.
- A meeting with a political party official in the gallery: left out to keep the site neutral.
- "100% employment guarantee" (PBL and COE pages): a guarantee needs evidence and terms.
- 40K candidates placed, 85K projects and 100K students trained: these don't fit the homepage's 10,800+ candidates trained.
- "3,583 happy users", course star ratings and the 37% sales increase: no source given.
