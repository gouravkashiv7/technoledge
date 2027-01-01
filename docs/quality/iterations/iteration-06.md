# Iteration 6: performance, accessibility and search

1 January 2027 · commit "Improve accessibility beyond automated checks, and search metadata"

**Objective.** Keep the speed while adding features, and test what automated tools miss.

| Issue | Change | Result |
|---|---|---|
| A class-merging library was sent to every visitor | Replaced by a size option on the button | 11 KB less script per page |
| The logo animation started while the page was loading | It waits until the page has loaded | |
| Service descriptions of 169 to 233 characters after iteration 5 | Written one by one | All within 160 |
| Wide text spacing pushed the header 123 px too wide at 1,024 px | The full menu starts at 1,152 px | PASS |
| Chosen options invisible in high-contrast modes | Outline added | PASS |
| Dark themes printed pale text on white | Print uses Light | PASS |

**Files.** `globals.css`, `Header`, `button.tsx`, `utils.ts`, `Wordmark`, `services.ts`, `sitemap.ts`, `check-pages.mjs`, `check-layout.mjs`.

| Script sent at 390 px | Baseline | After iteration 5 | Now |
|---|---|---|---|
| Home | 181 KB | 183 KB | 172 KB |
| About | 187 KB | 189 KB | 178 KB |
| Our work | 187 KB | 191 KB | 180 KB |
| Courses | 189 KB | 192 KB | 180 KB |

**Lighthouse, five-route sample.** Mobile 100 (lowest 99), desktop 100, accessibility 100.

**Tests.** All checks passed, with 1,404 layouts. **Evidence.** `artifacts/lh-it6-*.json`. **Next.** A fresh review.
