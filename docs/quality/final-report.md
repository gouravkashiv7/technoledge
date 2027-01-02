# Final report

## LinkedIn upgrade, 2 January 2027

**Status: ready for the owner's review. Not committed, pushed or deployed.**

| | |
|---|---|
| Research | [linkedin-research-summary.md](linkedin-research-summary.md), [leadership-verification.md](leadership-verification.md) |
| Changes | [website-improvements.md](website-improvements.md), [team-updates.md](team-updates.md), [gallery-updates.md](gallery-updates.md), [company-content-audit.md](company-content-audit.md) |
| Iterations | [1](iteration-01.md) and [2](iteration-02.md), after a baseline |
| Checks | All passed in Chromium. Lighthouse 100 in all four categories on the 5 pages measured: [performance-comparison.md](performance-comparison.md) |
| Photographs | [image-inventory.md](image-inventory.md), [image-permissions.md](image-permissions.md) |

**Completed:** founder profile, team structure, three new people, journey, gallery, agreements, homepage. Added later the same day: LinkedIn photographs and portraits, a new header, and two themes instead of three.

**Pending, from the owner**

1. Anand Thakur's title: Founder, or Founder and CEO
2. That Dr. Aditi Sharma and Gitansh Kumar agree to appear, with these titles
3. That the people and institutions in the LinkedIn photographs agree to them: [image-permissions.md](image-permissions.md)
4. Main figures and office address, open since [the last round](remaining-issues.md)

**Being checked with the company:** the roles of Rehan Haque, Satyanshu Srivastava, Shweta Jha, Dr. Sandeep Inamdar and GN Wang, and the other people who name Technoledge on LinkedIn.

**Not verified:** the items left out in [gallery-updates.md](gallery-updates.md).

**Not tested:** Safari, Firefox, real phones and screen readers in this round.

---

The rest of this page is the report of the earlier audit.

## Earlier audit

1 January 2027 · branch `claude/bold-fermi-w35sai`, from `2296411`

### Status: READY WITH DOCUMENTED LIMITATIONS

The site is live at its Vercel address. On 2 January 2027 the owner confirmed that it will replace the one at technoledgeindia.com. Before the domain moves, the figures and the office address need a yes. See [remaining-issues.md](remaining-issues.md).

| | |
|---|---|
| Iterations | 8, after a baseline |
| Pages | 26: 25 in the sitemap and the missing page. All opened and looked at |
| Problems fixed | 176 axe reports, and about 60 other fixes and improvements listed in the iteration reports |
| Deployed | On Vercel, from `main`, on 1 January 2027 |

## Before and after

| Metric | Before | After | Improvement | Target | Status |
|---|---|---|---|---|---|
| Performance, phone (lowest of 25) | 99 | 99 | None | 95 | PASS |
| Performance, desktop (lowest) | 100 | 100 | None | 98 | PASS |
| Accessibility (lowest) | 96 | 100 | +4 | 100 | PASS |
| SEO | 100 | 100 | None | 100 | PASS |
| Best practices, local copy | 96 | 96 | None | 100 | 100 with Vercel's script answered |
| LCP, phone (median of 25) | 0.76 s | 0.91 s | 0.15 s slower | 2.5 s | PASS |
| TBT, phone (median) | 70 ms | 52 ms | 18 ms less | 200 ms | PASS |
| CLS (highest) | 0 | 0 | None | 0.1 | PASS |
| axe problems | 176 | 0 | 176 fewer | 0 serious | PASS |
| Script on the homepage | 181 KB | 172 KB | 9 KB less | | |
| Descriptions of 70 to 160 characters | 18 of 25 | 25 of 25 | +7 | 25 | PASS |
| Themes | 1 | 3, and the device's | +2 | 3 | PASS |
| Newest dated work shown | September 2022 | October 2026 | | | |

## What changed

- **Design.** Each page has a layout that fits its content. The homepage moves from introduction to evidence, agreements, voices, capability and contact
- **About.** A company profile with a founder section, the company's own vision and values, 8 milestones, leadership before team, partners and company details
- **Themes.** Light and Dark. Black was removed on 2 January 2027. The choice is kept and never flashes. [How it works](theme-system.md)
- **Small screens.** Shorter pages through a two-column footer, the form before the details, a contact button on tablets. Tested from 320 to 2,560 px
- **Useful tools.** Course search, enquiries that name the course, gallery filters and a photo viewer
- **Accessibility.** Also tested by keyboard, with wide text spacing, in high contrast and on paper
- **Search.** Better titles and descriptions, and structured data for the company, founder, services and articles

## Tests

| Check | Result |
|---|---|
| `pnpm lint`, `pnpm build` | PASS |
| `check:pages`: 25 pages, 155 links, 81 pictures, 30 redirects | PASS |
| `check:layout`: 1,404 layouts | PASS |
| `check:access`: 156 combinations of page, theme and size, plus menus, photo viewer and form errors | PASS |
| `check:journeys`: 20 journeys in Chromium and in Firefox | PASS |
| WebKit: 168 checks | PASS |
| The form sent through a local test mail server, with a CV | PASS |
| Screen readers, Safari, real phones, a real enquiry, field speed | NOT TESTED |

## Confirmed by the owner

On 2 January 2027: the titles of Anand Thakur (Founder) and Dr. Vikas Dhawan (Chief Operating Officer), the new wording, the photographs, and the name Workuva. Sources: [leadership-research.md](leadership-research.md), [content-audit.md](content-audit.md).

## Evidence

Screenshots and Lighthouse reports are in `artifacts/` on the machine that ran the audit: `baseline`, `review` and `final`, and `lh-baseline-*`, `lh-final-*`. They are not in Git.
