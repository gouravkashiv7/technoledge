# Route inventory

1 January 2027, updated on 2 January for the move to `/workuva`. Routes were found in the App Router folders, `lib/services.ts`, `lib/posts.ts`, the sitemap, the menus, and every link on every page. Nothing was found outside the sitemap except the missing page, and no link leads to an unknown page.

**What a PASS means.** Mobile, tablet, desktop and the three themes: no problem found by `check:layout` at 17 sizes and by `check:access`, and every page was also looked at in its final state at 1,440 px in at least one theme (About at 820 px). Not every page was looked at in every combination: [visual-review.md](visual-review.md) says what was. Performance is the Lighthouse score on phone / desktop.

| Page | Source | Mobile | Tablet | Desktop | Light | Dark | Black | Performance | Accessibility | SEO | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | `app/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/about` | `app/about/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/centre-of-excellence` | `app/centre-of-excellence/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/courses` | `app/courses/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/services` | `app/services/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/workuva` | `app/workuva/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/workux` | `app/workux/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/gallery` | `app/gallery/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/careers` | `app/careers/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/blog` | `app/blog/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/contact` | `app/contact/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/privacy` | `app/privacy/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/terms` | `app/terms/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 99 / 100 | PASS | PASS | PASS |
| `/refund-policy` | `app/refund-policy/page.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/services/cloud` | `lib/services.ts` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/services/salesforce` | `lib/services.ts` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/services/blockchain` | `lib/services.ts` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/services/analytics` | `lib/services.ts` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/services/education-software` | `lib/services.ts` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/services/product-development` | `lib/services.ts` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/services/test-automation` | `lib/services.ts` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 99 / 100 | PASS | PASS | PASS |
| `/services/billing-insurance` | `lib/services.ts` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/blog/national-education-policy-2020` | `lib/posts.ts` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 99 / 100 | PASS | PASS | PASS |
| `/blog/why-project-based-learning-works` | `lib/posts.ts` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| `/blog/building-research-skills` | `lib/posts.ts` | PASS | PASS | PASS | PASS | PASS | PASS | PASS 100 / 100 | PASS | PASS | PASS |
| Missing page (404) | `app/not-found.tsx` | PASS | PASS | PASS | PASS | PASS | PASS | NOT TESTED | PASS | NOT APPLICABLE | PASS |

## Also served

| Address | Status |
|---|---|
| 30 addresses from the earlier website, and `/workeva`, in `lib/redirects.ts` | PASS: each answers 308 and leads to a page that exists |
| `/sitemap.xml`, `/robots.txt`, icons, share image | PASS |
| The pages of the website at technoledgeindia.com today | NOT APPLICABLE: the owner decided that they don't need redirects |
