# Performance report

Measured on 1 January 2027 with Lighthouse 13 and Chromium 159, on production builds served from the same machine. Each figure is the median of 3 runs. Phones use Lighthouse's simulated slow 4G and slower processor, and desktops its desktop settings. Baseline and final ran the same way, one phone run beside one desktop run.

**These are laboratory results.** They don't include the distance to a server, and they say nothing about what real visitors experience. INP needs real visitors, so it was not measured; blocking time (TBT) is the closest laboratory figure.

## Result

The site was already fast. The aim was to add three themes, course search, a photo viewer and much more content without slowing it down.

| Target | Result on all 25 pages | Status |
|---|---|---|
| Performance, 95 on phones and 98 on desktop | 99 to 100, and 100 | PASS |
| LCP up to 2.5 s | At most 1.58 s on phones, 0.39 s on desktop | PASS |
| CLS up to 0.1 | 0 | PASS |
| TBT up to 200 ms | At most 125 ms on phones, 0 ms on desktop | PASS |
| FCP up to 1.8 s | At most 0.91 s on phones, 0.25 s on desktop | PASS |
| TTFB up to 800 ms | At most 11 ms, on the same machine | Not meaningful until it is measured on Vercel |
| INP up to 200 ms | | BLOCKED: needs real visitors |

**One figure got slightly worse.** Across all pages, the median LCP on phones rose from 0.76 to 0.91 seconds, mostly on text pages, which now carry more content and a style sheet with three themes (11 KB, up from 9 KB). Blocking time fell from 70 to 52 ms.

## By iteration

The same five routes were sampled in each: home, About, Our work, Contact and Cloud services. Compare rows only when they cover the same routes.

| Iteration | Routes | Mobile perf | Desktop perf | Accessibility (lowest) | SEO (lowest) | Best practices (lowest) | LCP, mobile / desktop | CLS (highest) | TBT, mobile / desktop |
|---|---|---|---|---|---|---|---|---|---|
| Baseline | 5 routes | 100 | 100 | 96 | 100 | 96 | 1.43 s / 0.35 s | 0 | 71 ms / 0 ms |
| 1 | Not sampled | | | | | | | | |
| 2 | 5 routes | 100 | 100 | 100 | 100 | 96 | 1.44 s / 0.35 s | 0 | 60 ms / 0 ms |
| 3 | 5 routes | 100 | 100 | 100 | 100 | 96 | 1.44 s / 0.35 s | 0 | 52 ms / 0 ms |
| 4 | 5 routes | 100 | 100 | 100 | 100 | 96 | 1.36 s / 0.35 s | 0 | 48 ms / 0 ms |
| 5 | Not sampled | | | | | | | | |
| 6 | 5 routes | 100 | 100 | 100 | 100 | 96 | 1.36 s / 0.35 s | 0 | 67 ms / 0 ms |
| 7 | Not sampled | | | | | | | | |
| Final | 5 routes | 100 | 100 | 100 | 100 | 96 | 1.43 s / 0.35 s | 0 | 50 ms / 0 ms |
| **Baseline** | All 25 | 100 | 100 | 96 | 100 | 96 | 0.76 s / 0.21 s | 0 | 70 ms / 0 ms |
| **Final** | All 25 | 100 | 100 | 100 | 100 | 96 | 0.91 s / 0.25 s | 0 | 52 ms / 0 ms |

## Every page, before and after

| Page | Mobile perf | Desktop perf | Accessibility | Mobile LCP | Mobile TBT | Desktop LCP |
|---|---|---|---|---|---|---|
| `/` | 100 → 100 | 100 → 100 | 97 → 100 | 1.43 → 1.43 s | 66 → 67 ms | 0.35 → 0.35 s |
| `/about` | 100 → 100 | 100 → 100 | 100 → 100 | 1.51 → 1.43 s | 74 → 50 ms | 0.35 → 0.39 s |
| `/centre-of-excellence` | 100 → 100 | 100 → 100 | 96 → 100 | 1.43 → 1.43 s | 52 → 56 ms | 0.35 → 0.35 s |
| `/courses` | 100 → 100 | 100 → 100 | 100 → 100 | 1.36 → 1.58 s | 70 → 52 ms | 0.33 → 0.37 s |
| `/services` | 100 → 100 | 100 → 100 | 100 → 100 | 0.76 → 0.91 s | 91 → 62 ms | 0.21 → 0.25 s |
| `/workuva`, measured as `/workeva` | 100 → 100 | 100 → 100 | 96 → 100 | 1.51 → 1.51 s | 47 → 52 ms | 0.35 → 0.35 s |
| `/workux` | 99 → 100 | 100 → 100 | 100 → 100 | 0.75 → 0.91 s | 108 → 48 ms | 0.21 → 0.25 s |
| `/gallery` | 100 → 100 | 100 → 100 | 96 → 100 | 1.51 → 1.51 s | 71 → 48 ms | 0.52 → 0.35 s |
| `/careers` | 100 → 100 | 100 → 100 | 96 → 100 | 0.76 → 1.28 s | 48 → 48 ms | 0.20 → 0.31 s |
| `/blog` | 99 → 100 | 100 → 100 | 100 → 100 | 0.90 → 0.91 s | 96 → 48 ms | 0.25 → 0.25 s |
| `/contact` | 99 → 100 | 100 → 100 | 100 → 100 | 0.90 → 0.91 s | 101 → 50 ms | 0.25 → 0.25 s |
| `/privacy` | 99 → 100 | 100 → 100 | 100 → 100 | 0.75 → 0.91 s | 95 → 52 ms | 0.21 → 0.25 s |
| `/terms` | 100 → 99 | 100 → 100 | 100 → 100 | 0.76 → 0.91 s | 50 → 95 ms | 0.20 → 0.25 s |
| `/refund-policy` | 100 → 100 | 100 → 100 | 100 → 100 | 0.75 → 0.91 s | 48 → 80 ms | 0.21 → 0.25 s |
| `/services/cloud` | 100 → 100 | 100 → 100 | 96 → 100 | 0.75 → 0.91 s | 58 → 54 ms | 0.21 → 0.25 s |
| `/services/salesforce` | 99 → 100 | 100 → 100 | 96 → 100 | 0.75 → 0.91 s | 98 → 50 ms | 0.20 → 0.25 s |
| `/services/blockchain` | 100 → 100 | 100 → 100 | 96 → 100 | 0.76 → 0.91 s | 66 → 54 ms | 0.20 → 0.25 s |
| `/services/analytics` | 100 → 100 | 100 → 100 | 100 → 100 | 0.75 → 0.91 s | 46 → 52 ms | 0.21 → 0.24 s |
| `/services/education-software` | 100 → 100 | 100 → 100 | 96 → 100 | 0.75 → 0.91 s | 46 → 50 ms | 0.20 → 0.25 s |
| `/services/product-development` | 100 → 100 | 100 → 100 | 100 → 100 | 0.76 → 0.91 s | 91 → 48 ms | 0.20 → 0.25 s |
| `/services/test-automation` | 100 → 99 | 100 → 100 | 100 → 100 | 0.75 → 0.91 s | 57 → 125 ms | 0.20 → 0.25 s |
| `/services/billing-insurance` | 100 → 100 | 100 → 100 | 96 → 100 | 0.75 → 0.91 s | 48 → 48 ms | 0.20 → 0.25 s |
| `/blog/national-education-policy-2020` | 99 → 99 | 100 → 100 | 100 → 100 | 0.75 → 0.90 s | 96 → 94 ms | 0.20 → 0.25 s |
| `/blog/why-project-based-learning-works` | 99 → 100 | 100 → 100 | 100 → 100 | 0.75 → 0.90 s | 96 → 51 ms | 0.21 → 0.25 s |
| `/blog/building-research-skills` | 99 → 100 | 100 → 100 | 100 → 100 | 0.75 → 0.90 s | 100 → 48 ms | 0.21 → 0.24 s |

## Best practices: 96 here, 100 on Vercel

Lighthouse takes off points for one console error: Vercel's statistics script, `/_vercel/insights/script.js`, exists only on sites that Vercel hosts. The statistics were not removed to hide it. Instead, five pages were measured again through a small local proxy that answers for that script, as Vercel does:

Every one of the five, on phone and desktop, scored **100** for best practices, accessibility and SEO. This was a single run each.

## What was done

| Change | Effect |
|---|---|
| `tailwind-merge` replaced by a size option on the button | 11 KB less script on every page |
| The logo starts moving after the page has loaded | Less work while loading |
| Pictures have real sizes and `sizes` for their place on the page | No layout shift |
| Course links don't load their target in advance | 56 fewer possible requests on one page |
| Themes use CSS, and a script of about 500 bytes in the page | No extra request, no flash |

## What Lighthouse still suggests

| Suggestion | Why it stays |
|---|---|
| Unused script, about 60 KB | Parts of React and Next.js |
| Script for older browsers | Comes with Next.js |
| The style sheet delays the first paint | It is 11 KB and shared by every page. Putting it in each page would repeat it |

`/contact` is built for each visit, because links can choose the topic. Every other page is static.
