# Changelog

2 January 2027: Workeva renamed Workuva, and its page moved from `/workeva` to `/workuva`.

1 January 2027, from commit `2296411`. Each iteration report has the detail.

**Added**

- Light, Dark and Black themes, a selector, and a saved choice
- Founder profile, vision, mission, values, journey, company details
- 8 events and 8 photographs from 2023 to 2026; 2022, 2023 and 2026 milestones
- Course search, and enquiries that name the course
- Gallery filters and photo viewer
- Contents lists, breadcrumbs, related pages and sources
- "Before we talk" questions on service pages; who brings what on Centre of Excellence
- WebSite, AboutPage, Person, Service, BlogPosting and BreadcrumbList data
- `check:access` and `check:journeys`, also in GitHub Actions

**Changed**

- Every colour is a token named by purpose
- Homepage order and photographs; a layout of its own for each inner page
- Two-column footer, full menu from 1,152 px, contact button on tablets
- The form comes first on phones
- `check:layout` covers 17 sizes, three themes, wide text spacing, button sizes, overlaps and broken pictures
- `check:pages` covers titles, descriptions, canonical addresses, heading order and structured data
- Three articles extended; service titles and descriptions rewritten
- Wording corrections, listed in [content-audit.md](content-audit.md#corrections)

**Fixed**

- Half-faded text at the bottom of the screen
- Content behind the open phone menu could be reached, and going back left the menu open
- The moving logo kept the old theme's colours
- The contact form kept an earlier link's topic
- High contrast, print and wide text spacing
- Checks could run against an old server

**Removed**

- `tailwind-merge`, and the unused `outline` and `light` buttons
- Scroll-linked fading

**Dependencies:** `axe-core` added for tests only. Nothing was added to the pages.

**Not changed:** form handling, email, spam protection, analytics, security headers, redirects, addresses of pages, and the meaning of the policies.
