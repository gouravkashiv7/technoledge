# SEO report

1 January 2027. The earlier audit, with migration advice, is [seo-audit.md](../seo-audit.md). Rankings, traffic and Search Console data were not available.

`pnpm run check:pages` now fails if any page breaks one of these, and it runs before every deployment:

| Rule | Baseline | Now |
|---|---|---|
| One h1, and no skipped heading levels | PASS | PASS |
| A unique title of up to 65 characters | PASS | PASS |
| A unique description of 70 to 160 characters | FAIL on 7 of 25 pages | PASS |
| Canonical address matches the page | PASS | PASS |
| Share image | PASS | PASS |
| Structured data that can be read | PASS, Organization only | PASS |
| No broken links, pictures or old addresses | PASS | PASS: 155 links, 81 pictures, 30 redirects |
| Lighthouse SEO | 100 | 100 |

## Structured data

| Type | Where |
|---|---|
| Organization and WebSite | Every page |
| AboutPage, with the founder as Person | About |
| Service | 8 service pages |
| BlogPosting | 3 articles |
| BreadcrumbList | Service pages and articles |

**Course data was left out on purpose.** Google expects each course to have its own page and a description. The 56 programmes are a list with tool names.

**`foundingDate` is 2010**, as the owner confirmed, although the legal entity dates from 2022. Change it in `app/layout.tsx` if the owner prefers.

## Other changes

- Service titles and descriptions written for what people search for, such as "Cloud Consulting & Migration Services"
- Courses link to an enquiry that names the course; services link to matching training, and articles to related pages
- The three articles grew from 110 to 129 words each to between 196 and 306, with a source for the policy figures
- The sitemap gives dates for articles, the only pages that record one
- The Vercel address stays out of search results, and the production addresses are unchanged

## Open

- technoledgeindia.com serves a different website. Until that is settled, canonical addresses such as `/centre-of-excellence` point to pages that don't exist there. See [remaining-issues.md](remaining-issues.md).
- One share image serves every page.
