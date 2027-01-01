# Iteration 7: independent review

1 January 2027 · commit "Fix what an independent review found"

**Objective.** See the site as a new senior reviewer would. Two reviewers who had not built it worked from 234 screenshots (26 pages, 3 sizes, 3 themes) and from the code.

**Browsers.** Firefox 162 and WebKit (WebKitGTK 2.52) joined Chromium. See [visual-review.md](../visual-review.md).

| Found | Fixed |
|---|---|
| The moving logo kept the old theme's colours, so it nearly vanished after a change to Dark | Colours are read as it moves |
| Going back with the phone menu open left the page covered and blocked | The menu closes when the address changes |
| "Contact us" kept the topic of an earlier link, or still said "Thank you" | Each link starts the form again |
| "Registered in 2015" beside a company number from 2022 | A 2022 milestone and a clear line in the company details |
| "Passes 24 centres" in 2021 beside 24+ today | Removed |
| On phones the contact form came after five rows of contact details | The form comes first |
| The same photographs opened several pages | Each page has its own |
| "Comprehensive", "Complete" and similar notes on courses | Removed |
| A search inside one field said that no programme matched at all | It names the field and offers a wider search |
| Checks could pass against an old server, or without testing anything | They now stop with an error |

Also: sentence case, Bengaluru, a double full stop in the terms, a contact button on tablets, and footer rows that line up.

**Not changed.** All ten LinkedIn posts stay, because the owner asked for them. The fraud notice stays in the footer of every page.

**Tests.** All checks passed: 20 journeys in Chromium. The form was also sent through a local test mail server, which received the right message with its CV.

**Evidence.** `artifacts/review`, `artifacts/it7`. **Next.** Full measurements, and the other browsers again.
