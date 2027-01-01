# Iteration 3: homepage and recent evidence

1 January 2027 · commit "Lead the homepage with recent campus evidence"

**Objective.** A clear order on the homepage: who, evidence, agreements, voices, capability, contact.

**Pages inspected.** Home at 390 and 1,440 px by eye, in Light; all 26 by script.

| Issue | Change |
|---|---|
| The newest dated work was from September 2022 | 8 events from 2023 to 2026, 7 with photographs, from the company's own news page |
| The same photograph appeared twice | Each section has its own |
| Three equal cards in every section | One large photograph with two smaller, numbered stages, a register of agreements, and a leading quote |
| Workux was missing | Added to the services for business |

**Files.** `app/page.tsx`, `Hero`, `CampusPhotos`, `Collaborations`, `Quotes`, `lib/gallery.ts`, 8 pictures.

**Corrected before committing.** A "Signed" label on undated agreements said more than is known, so it was removed.

**Lighthouse, five-route sample.** Mobile 100, desktop 100, accessibility 100. Mobile blocking time 52 ms (71 ms at baseline).

**Tests.** All checks passed. **Evidence.** `artifacts/it3`. **Next.** The founder has the same small card as seven others.
