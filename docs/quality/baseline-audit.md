# Baseline audit

1 January 2027, at commit `2296411`, before any change.

**The starting point was good.** Lint, build and the existing checks passed. Pages were fast, static and well described. The weaknesses were in depth, variety and evidence, not in the foundations.

| Area | Finding |
|---|---|
| Routes | 25 in the sitemap, the missing page, and 30 redirects. No page was left out of the sitemap |
| Lighthouse, median of 3 runs on every page | Performance 99 to 100 on phones and 100 on desktop, accessibility 96 to 100, SEO 100, best practices 96 |
| axe | 176 problems, 8 of them serious. See [accessibility-report.md](accessibility-report.md) |
| Layout at 17 sizes | No sideways scrolling, clipped text or small buttons |
| Console | Only the statistics script, which exists only on Vercel |

**Design**

- One theme
- Nearly every inner page used the same heading on the left and ruled list on the right
- The founder had the same small card as seven colleagues
- On phones the footer was one long column, and links came before the content they belonged to
- At 2,560 px the content was a narrow strip

**Content**

- The newest dated event was from September 2022
- The same photograph appeared twice on the homepage
- Service pages and articles had 110 to 145 words each
- 7 of 25 descriptions were outside 70 to 160 characters

**A note on the measurements.** Three phone scores (Services, Workeva, Workux) were first measured while other checks were running and came out at 95 to 97. Measured again on an idle machine they were 99 to 100, and those results are used.

Screenshots are in `artifacts/baseline`, reports in `artifacts/lh-baseline-*.json`.
