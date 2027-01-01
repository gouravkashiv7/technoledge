# Accessibility report

Target: WCAG 2.2 AA in all three themes. Last tested 1 January 2027. A clean automated result is not proof of conformance: no screen reader and no person with a disability has tested the site.

## Automated

axe-core 4.14 with the WCAG 2.0 to 2.2 A and AA rules and its best-practice rules, on 26 pages (including the missing page), in three themes, at 390 and 1,440 px. Also with every header menu open, a gallery photo open, and the contact form showing errors. Run it with `pnpm run check:access`.

| | Baseline | Now |
|---|---|---|
| Problems reported | 176 | 0 |
| Serious, all contrast | 8 | 0 |
| Moderate, content outside a landmark | 168 | 0 |

The baseline had one theme, but the test visits each page three times, so its moderate count is about three times the number of distinct problems.

## By hand or by script

| Check | Result | How |
|---|---|---|
| Every Tab stop is visible and clear of the header | PASS | 6 pages walked in Chromium; the homepage and courses are in `check:journeys`, also run in Firefox |
| Menus, themes and photos by keyboard, Escape, focus returns | PASS | `check:journeys` |
| Nothing behind the open phone menu can be reached | PASS | `check:journeys` |
| Text spacing (1.4.12) at 320, 1,024 and 1,280 px | PASS, after fixes | `check:layout` |
| Reflow at 320 px, the same as 400% zoom at 1,280 | PASS | `check:layout` |
| 200% zoom | PASS | The same as 640 px and 720 px at 1,280 and 1,440; 600 and 768 px are tested |
| Touch targets of at least 24 px | PASS | `check:layout`. Most controls are 44 px or more |
| High contrast (forced colours) | PASS, after fixes | Seen in Chromium on the homepage and courses |
| Reduced motion | PASS | The logo stays flat, menus don't fade, and there are no transitions |
| Screen readers (NVDA, VoiceOver, TalkBack) | NOT TESTED | Not available here |

## Fixed

- Text faded in while scrolling, so it was half-transparent at the bottom of the screen and failed contrast
- The WhatsApp button sat outside every landmark
- The phone menu left the page behind it reachable with Tab
- Wide text spacing pushed the header, the main figures and long words off the screen
- Chosen themes and filters were invisible in high-contrast modes, and buttons had no edge
- Dark themes printed pale text on white paper
- The current page is now marked inside menus, not only at the top level
