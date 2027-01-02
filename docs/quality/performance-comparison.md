# Performance comparison

2 January 2027. Lighthouse 13.9.1 in Chromium 156, on production builds on one Mac. Each figure is the median of 3 runs. A small local proxy answered for Vercel's statistics script, which exists only on Vercel. Without it, best practices reads 96 on a local copy.

These are laboratory results, without the distance to a server.

| Metric | Baseline | Iteration 1 | Iteration 2 | Target | Status |
|---|---|---|---|---|---|
| Performance, phone (lowest of 5 pages) | 100 | 100 | 100 | 95 | PASS |
| Performance, desktop (lowest) | 100 | 100 | 100 | 98 | PASS |
| Accessibility (lowest) | 100 | 100 | 100 | 100 | PASS |
| SEO (lowest) | 100 | 100 | 100 | 100 | PASS |
| Best practices (lowest) | 100 | 100 | 100 | 100 | PASS |
| LCP, phone (slowest) | 1.50 s | 1.50 s | 1.50 s | 2.5 s | PASS |
| LCP, desktop (slowest) | 0.39 s | 0.39 s | 0.39 s | 2.5 s | PASS |
| CLS (highest) | 0 | 0 | 0 | 0.1 | PASS |
| TBT, phone (highest) | 2 ms | 3 ms | 2 ms | 200 ms | PASS |

## By page

| Page | LCP, phone | LCP, desktop | Download, phone |
|---|---|---|---|
| `/` | 1.43 → 1.50 → 1.50 s | 0.35 → 0.36 → 0.37 s | 411 → 416 → 412 KB |
| `/about` | 1.43 → 1.43 → 1.43 s | 0.39 → 0.39 → 0.39 s | 343 → 348 → 348 KB |
| `/gallery` | 1.50 → 1.50 → 1.50 s | 0.34 → 0.35 → 0.35 s | 386 → 358 → 358 KB |
| `/contact` | 0.90 → 0.90 → 0.90 s | 0.24 → 0.24 → 0.24 s | 299 → 300 → 300 KB |
| `/services/cloud` | 0.90 → 0.90 → 0.90 s | 0.24 → 0.24 → 0.24 s | 306 → 308 → 307 KB |

The homepage is 0.07 seconds slower on phones, because its new first photograph is a larger file. Nothing got faster: the site was already at the limit of this test. The work added content without a measurable cost elsewhere.

The other 20 pages were not measured in this round. Their own code did not change. Blocking time is lower than in [performance-report.md](performance-report.md) because this was a faster machine, so don't compare the two.

## After the photographs, the new header and the theme switch

Same day, same 5 pages, 3 runs each. Lighthouse gives 100 in all four categories on phones and desktops. The slowest LCP on phones is 1.53 s (the homepage), the highest TBT 36 ms, and CLS is 0. The pictures in the menu panels load only when a panel opens.
