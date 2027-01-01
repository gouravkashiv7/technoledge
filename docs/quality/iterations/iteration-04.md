# Iteration 4: company and founder

1 January 2027 · commit "Rebuild the About page as a company profile"

**Objective.** A profile that can be sent to a vice-chancellor or an investor, with nothing unsourced.

**Research.** [leadership-research.md](../leadership-research.md). The title of chief executive could not be confirmed, so the page says "Founder".

**Pages inspected.** About at 1,440 px in Light and 390 px in Black by eye; all three themes and 820 px by script and in the review in iteration 7.

| Section | Change |
|---|---|
| Opening | A statement, a team photograph, and the main figures |
| What we do, and why | New. Problem, approach and difference, with links to the four lines of work |
| Vision, mission, values | The company's current statements, set large |
| Founder | New section: portrait, role, story, and two dated appearances with a source |
| Journey | 7 milestones with photographs |
| Leadership and team | Leadership and advisors first and larger; the team in compact rows that stay readable on phones |
| Partners, registrations | Logos, a quote, company number and office |
| Closing | Three ways in: institutions, businesses, everyone else |

**Files.** `app/about/*`, `lib/company.ts`, `lib/team.ts`, `Figures`, `JsonLd`.

**Lighthouse, five-route sample.** Mobile 100, desktop 100, accessibility 100.

**Tests.** All checks passed. **Evidence.** `artifacts/it4`. **Next.** Inner pages share one layout, and service pages are thin.
