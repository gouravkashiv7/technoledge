# Integration plan

Keep this repo's design and move the live site's content into it.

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
| `/workeva` | `Workeva.html` |
| `/workux` | `workux.html` |
| `/contact` | `contact page.html` |

The navbar and footer are now in the shared layout. Add new pages to `site.pages` in `lib/site.ts` to put them in the menu, footer and sitemap. The course list is in `lib/courses.ts`.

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
- **Form email settings:** add `SMTP_USER`, `SMTP_PASS` and `CONTACT_FORM_TO` in the hosting dashboard, then send a real test message before launch.
- **Hosting:** the new site needs hosting that runs Node.js. Confirm where it will run before phase 5.
- **Legal review:** the privacy policy and terms are new. The live versions name a different company, cite US law, describe accounts and payments this site doesn't have, and allow personal data to be sold. The refund policy keeps the live rules in simpler words. A lawyer should review all three before launch, including the governing law, data retention and grievance contact details that Indian law may require.
- **Blog posts:** approve the 3 posts and set their publication dates in `lib/posts.ts`.
- **Registrations:** confirm each one is current, and add certificate numbers if you want them shown.
- **Marketing copy to confirm:** the hiring section's AI matching and psychometric profiling, and the staff section's shared-success pay model.
- **Phase 2 details to confirm as current:** the team list and roles, Workux facility figures, Workeva's free training with food and lodging, and no fee for employers.

## Content left out on purpose

- The 5 full blog posts (`post_1.html` to `post_5.html`): they include template filler, and their wording suggests they were copied. For example, one is addressed to "UK institutions". New posts cover the same topics.
- "Complies with ISMS and SOC standards" (billing page) and "certified Salesforce consultants": add them once there is proof.
- The original service page wording: one page names another company ("Itransition's team"), so it may have been copied.
- A meeting with a political party official in the gallery: left out to keep the site neutral.
- "100% employment guarantee" (PBL and COE pages): a guarantee needs evidence and terms.
- 40K candidates placed, 85K projects and 100K students trained: these don't fit the homepage's 10,800+ candidates trained.
- "3,583 happy users", course star ratings and the 37% sales increase: no source given.
