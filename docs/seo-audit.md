# Technoledge content and SEO audit

> A record of 30 December 2026. For the current state see [quality/seo-report.md](quality/seo-report.md). On 2 January 2027 the founder's search data gained a LinkedIn link, and no title, description or address changed.

30 December 2026 · Baseline at `b9dcbe6`

## Positioning

Lead with the decision a college principal or dean has to make. Can Technoledge plan a lab for our departments, equip it and help faculty teach with it? The [current homepage](https://www.technoledgeindia.com/) names multidisciplinary research but surrounds it with unrelated offers and a fraud notice. The [Vercel homepage](https://technoledge-zeta.vercel.app/) opens with a broad promise about the future of education and a concept render. Neither makes a campus installation easy to evaluate at first glance.

The redesign gives academic institutions the first enquiry route and employers a direct link to business services. It pairs real photographs with campus names and distinguishes signed agreements from completed installations. The sample gripper project explains how multiple departments could use a lab. It makes no claim that a specific college delivered it.

## Public checks before redesign

| Check | Finding | Action |
|---|---|---|
| Current domain | The homepage title was just Technoledge. No meta description or canonical appeared in the response. Both [robots.txt](https://www.technoledgeindia.com/robots.txt) and [sitemap.xml](https://www.technoledgeindia.com/sitemap.xml) returned HTTP 404. | Verify the replacement files and metadata immediately after cutover. |
| Vercel | All 25 paths from the [sitemap](https://technoledge-zeta.vercel.app/sitemap.xml) returned 200 on the preview host. Each had one H1, a title, a description and the corresponding www canonical. | Keep production canonicals and the existing organisation data. The redesign makes key titles more specific. |
| Duplicate host | The Vercel homepage allowed indexing. | Added a host-specific noindex header. Local tests confirmed the header on the Vercel hostname and its absence on www. Verify again after deployment. |
| Homepage | Roughly 1,126 words in the main HTML before and 880 after. Long logo lists and repeated offerings delayed the campus evidence. | Keep the detailed affiliation and institutional lists on About and Centre of Excellence. |
| Courses | The first response listed only the selected discipline. | All 56 programmes now appear initially. Visitors can still filter by field. |
| Service pages and articles | Eight individual IT pages had roughly 118–145 words each. Three articles had 111–130. | Prioritise decision-making detail and original examples. Word counts alone cannot establish quality or ranking potential. |

Counts use whitespace-separated text after stripping tags inside main, including collapsed sections. This review covered public HTML and local browser behaviour. It did not measure search traffic, rankings, field Core Web Vitals or enquiry delivery.

## Content priorities

1. **Document one completed centre.** Start with IEC Group of Institutions in Greater Noida. The gallery records the September 2022 opening. Add the original department brief, installed equipment, faculty training dates and one student project with permission. Keep the separate IEC University agreement in Himachal Pradesh distinct.
2. **Substantiate the figures.** Confirm the reporting period and source for 24+ centres, 72+ associations and 10,800+ candidates. The [company notes](company-facts.md) record conflicting training totals. Confirm the scope of the 60% practice commitment. Check logo rights and current registration status before implying active affiliations.
3. **Help buyers compare options.** For the most requested courses add prerequisites, duration, delivery mode, project output and assessment. For IT work show one approved engagement with the client's problem, scope, deliverables and how acceptance was measured. Avoid invented timeframes or placement guarantees.
4. **Turn short articles into useful resources.** Begin with a faculty-authored project brief, equipment list and assessment rubric. Credit the author and link to the relevant course and centre.

## Migration checks

Before DNS changes, export landing pages and backlinks from Search Console and compare them with the 30 redirects in [the redirect map](../lib/redirects.ts). Check the old post URLs that share destinations for topical fit. The automated checks verify response codes and destinations, not editorial equivalence. Follow the [launch checklist](launch.md) for mail, forms, backups and policies.

After cutover, confirm the apex redirects to www, test old paths including spaces, inspect the homepage and key landing pages in Search Console and submit the production sitemap. Compare clicks, impressions, 404s and qualified enquiries with the pre-launch baseline weekly for the first month.
