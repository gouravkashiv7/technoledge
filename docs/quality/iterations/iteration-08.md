# Iteration 8: final verification

1 January 2027

**Objective.** Measure everything again, and make sure no check can be fooled.

| Found | Change |
|---|---|
| Page openings still hid overflow, which could have masked what the layout check looks for | Removed. All 1,404 layouts still pass |

**Files.** `PageSections.tsx`.

**Pages inspected.** Every page in its final state, at 1,440 px in at least one theme (About at 820 px).

**Lighthouse, all 25 pages, 3 runs.** Phones 99 to 100, desktop 100, accessibility 100, SEO 100. Best practices 96 here and 100 when Vercel's statistics script is answered. This run came just before the change above, which only removes one style rule.

**Tests.** Lint, build, `check:pages`, `check:layout`, `check:access` and 20 journeys passed in Chromium. The 20 journeys passed in Firefox, and 168 checks in WebKit.

**Evidence.** `artifacts/final`, `artifacts/lh-final-*.json`, `artifacts/lh-vercel-*.json`.

**Remaining.** [remaining-issues.md](../remaining-issues.md). What is left needs the owner, real devices or live traffic.
