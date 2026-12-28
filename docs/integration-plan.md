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

## Phase 3: supporting content

IT service pages, gallery, government registrations, careers, blog.

Done: `/privacy`, `/terms` and `/refund-policy`. The old `/privacy.html` and `/termsofuse.html` addresses redirect to them.

## Phase 4: forms (built, needs email settings)

Contact, course registration and job applications use one form with spam protection. See [forms.md](forms.md) for setup.

## Phase 5: switch over

Redirect old addresses such as `/COE.html`, test, then move the domain.

## Open items

- **Photos and logos:** the live server refused direct image downloads (403). Phase 1 uses icons and initials. We need the original files from the owner.
- **Form email settings:** add `SMTP_USER`, `SMTP_PASS` and `CONTACT_FORM_TO` in the hosting dashboard, then send a real test message before launch.
- **Hosting:** the new site needs hosting that runs Node.js. Confirm where it will run before phase 5.
- **CV uploads:** job applicants send a link for now. File uploads can come with the careers page in phase 3.
- **Legal review:** the privacy policy and terms are new, because the live versions name a different company, cite US law and describe accounts and payments this site doesn't have. The refund policy keeps the live rules in simpler words. A lawyer should review all three before launch, including the governing law, data retention and grievance contact details that Indian law may require.
- **Marketing copy to confirm:** the hiring section's AI matching and psychometric profiling, and the staff section's shared-success pay model.
- **Phase 2 details to confirm as current:** the team list and roles, Workux facility figures, Workeva's free training with food and lodging, and no fee for employers.

## Claims left out on purpose

- "100% employment guarantee" (PBL and COE pages): a guarantee needs evidence and terms.
- 40K candidates placed, 85K projects and 100K students trained: these don't fit the homepage's 10,800+ candidates trained.
- "3,583 happy users", course star ratings and the 37% sales increase: no source given.
