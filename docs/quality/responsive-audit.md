# Responsive audit

1 January 2027. `pnpm run check:layout` opens all 26 pages in three themes at 17 sizes: 320, 360, 375, 390, 414, 430, 600, 768, 820, 1,024, 1,280, 1,366, 1,440, 1,536, 1,920 and 2,560 px wide, and a phone on its side (844 by 390). It repeats three widths with wide text spacing. That is 1,404 layouts.

It reports sideways scrolling, cut-off or tiny text, controls under 24 px, headings that overlap, broken pictures and script errors. **Result: PASS, no problems.** By eye, pages were reviewed at 390, 820 and 1,440 px, and the homepage, About, contact and gallery also at 320 and 2,560 px.

| Range | What changes |
|---|---|
| Under 640 px | One column, two in the footer. The contact form comes before the details |
| 640 to 1,151 px | Phone menu, with the contact button beside it. Two or three columns |
| 1,152 px and up | The full menu |
| 1,920 px and up | Everything scales up: 9% from 1,920 px, 25% from 2,400 px |

Overflow is never hidden to pass a test. The phone menu stops the page behind it from scrolling only while it is open.

## Page heights, before and after

Phone pages became shorter through the footer, and longer where content was added.

| Page | 390 px | 1,440 px |
|---|---|---|
| `/` | 12,691 → 12,286 | 7,363 → 8,011 |
| `/about` | 7,638 → 14,377 | 5,091 → 10,150 |
| `/centre-of-excellence` | 9,852 → 10,423 | 6,414 → 6,871 |
| `/courses` | 10,324 → 9,617 | 5,699 → 5,657 |
| `/services` | 4,498 → 4,890 | 2,999 → 3,450 |
| `/workuva`, measured as `/workeva` | 7,300 → 7,023 | 4,641 → 5,065 |
| `/workux` | 4,959 → 4,123 | 2,670 → 2,576 |
| `/gallery` | 13,862 → 16,849 | 7,497 → 8,654 |
| `/careers` | 4,223 → 4,721 | 2,636 → 3,125 |
| `/blog` | 6,254 → 5,592 | 3,316 → 3,286 |
| `/contact` | 4,521 → 3,938 | 2,391 → 2,405 |
| `/privacy` | 4,522 → 4,248 | 2,717 → 2,929 |
| `/terms` | 3,646 → 3,317 | 2,163 → 2,378 |
| `/refund-policy` | 3,367 → 2,904 | 1,925 → 2,011 |
| `/services/cloud` | 4,709 → 5,249 | 2,865 → 3,448 |
| `/services/salesforce` | 4,762 → 4,835 | 2,886 → 3,018 |
| `/services/blockchain` | 4,681 → 5,167 | 2,832 → 3,366 |
| `/services/analytics` | 4,654 → 5,350 | 2,832 → 3,551 |
| `/services/education-software` | 4,628 → 4,754 | 2,832 → 3,017 |
| `/services/product-development` | 4,669 → 5,317 | 2,757 → 3,525 |
| `/services/test-automation` | 4,669 → 4,720 | 2,757 → 3,028 |
| `/services/billing-insurance` | 4,695 → 4,748 | 2,783 → 2,964 |
| `/blog/national-education-policy-2020` | 3,284 → 4,457 | 1,846 → 3,009 |
| `/blog/why-project-based-learning-works` | 3,116 → 4,060 | 1,774 → 2,740 |
| `/blog/building-research-skills` | 3,116 → 3,818 | 1,802 → 2,556 |
| `/no-such-page` | 2,779 → 2,596 | 1,504 → 1,910 |
