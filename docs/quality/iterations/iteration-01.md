# Iteration 1: responsive foundation

1 January 2027 · commit `c0bcbae`

**Objective.** Make layout reliable from 320 to 2,560 px, and build checks that prove it.

**Pages inspected.** All 26 at baseline. After the changes: home, About, contact and gallery by eye, and all 26 by script.

| Issue | Cause | Change |
|---|---|---|
| Phone footer about 1,400 px tall on every page | Three link lists in one column | Two columns. Pages are about 600 px shorter |
| Links such as "View the full gallery" came before the content they belong to on phones | They sat in the heading | They now follow the content on phones |
| Text half-transparent at the bottom of the screen, which failed contrast | Sections faded in with the scroll position | Fade removed |
| Content was a narrow strip at 2,560 px | Fixed maximum width | Everything scales up from 1,920 px |
| The page behind the open phone menu could be reached with Tab | Only scrolling was blocked | The rest of the page is made inert |
| Empty space at the bottom of the enquiry form | The card stretched to match its neighbour | It keeps its own height |

**Files.** `globals.css`, `layout.tsx`, `PageSections`, `Header`, `Footer`, `Enquiry`, `WhatsAppButton`, `check-layout.mjs`, and new `browser.mjs` and `check-access.mjs`.

| Result | Before | After |
|---|---|---|
| axe problems | 176 | 0 |
| Sizes and themes checked per page | 5 | 51 |
| Homepage height at 390 px | see [responsive-audit](../responsive-audit.md) | |

**Tests.** Lint, build, `check:pages`, `check:layout` and `check:access` passed.

**Found along the way.** The new picture check first reported a broken picture on Workeva. It had looked before the picture loaded, so the check was fixed, not the page.

**Lighthouse.** Not sampled.

**Evidence.** `artifacts/it1`. **Next.** One theme only; colours are written into components.
