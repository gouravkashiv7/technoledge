# Website improvements

2 January 2027. What a visitor will notice, and where it is in the code.

| Page | Improvement | File |
|---|---|---|
| Home | Opens with students in a campus lab in January 2026 | `app/components/home/CampusPhotos.tsx` |
| Home | Recent events, newest first. They come from the gallery list, so they stay current | `app/page.tsx` |
| Home | A short founder introduction that leads to the full profile | `app/page.tsx` |
| About | Founder profile with background, public appearances and LinkedIn | `app/about/Founder.tsx` |
| About | Leadership, team and advisors, readable on a small phone | `app/about/People.tsx` |
| About | Journey without the gap between 2023 and 2026 | `lib/company.ts` |
| Our work | Links to each year, 6 more events, 2 more agreements, sources named | `app/gallery/GalleryBrowser.tsx`, `lib/gallery.ts`, `lib/collaborations.ts` |

No dependency was added. Nothing changed in the themes, form, policies, redirects or page addresses.

The homepage link to LinkedIn updates now leads to all agreements. The updates are still on the Insights page.
