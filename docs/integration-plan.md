# Integration plan

Keep this repo's design and move the live site's content into it.

## Phase 1: correct the basics (done)

- Contact details, domain, social links and legal name
- Statistics, timeline, testimonials and organisations
- Navigation, buttons and footer links, including mobile menu scrolling
- Invented placements and events replaced with events from the live gallery
- Unsupported staff and lab figures removed

## Phase 2: main pages

About and Team, Centre of Excellence, Courses, Workeva, Workux, Contact.

## Phase 3: supporting content

IT service pages, gallery, government registrations, careers, blog, legal pages.

## Phase 4: forms

Contact, course registration and job applications, with spam protection. Needs an email-sending service and its API key.

## Phase 5: switch over

Redirect old addresses such as `/COE.html`, test, then move the domain.

## Open items

- **Photos and logos:** the live server refused direct image downloads (403). Phase 1 uses icons and initials. We need the original files from the owner.
- **Contact form:** it still sends nothing until phase 4. Do not launch before then.
- **Legal links:** the footer points to the current live site. Migrate those pages before moving the domain, or the links will break.
- **Marketing copy to confirm:** the hiring section's AI matching and psychometric profiling, and the staff section's shared-success pay model.
