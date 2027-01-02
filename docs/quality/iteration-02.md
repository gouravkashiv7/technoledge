# LinkedIn upgrade, iteration 2

2 January 2027.

**Goal:** fix what the review of iteration 1 found, and check every requested width in every theme.

| Problem | Fix |
|---|---|
| Empty column beside the founder's story | Education and early career moved under the portrait |
| Biographies in a narrow column on phones and tablets | They now run the full width below the portrait, and move beside it from 1,024 px |
| Uneven spacing beside a longer biography at 768 px | Rows keep their own height |
| Poor crop on the homepage | Replaced with the September 2026 campus drive |
| 2026 milestone and its photograph didn't match | The text now mentions IIMT |
| Repeated "Sikkim", and wording beyond the source | Corrected |
| Homepage length on phones | Four agreements there, all seven in the gallery |
| "IIT Delhi" could split over two lines | Kept together |

**Test added:** the year links follow the gallery filter (`check:journeys`).

**Looked at:** the homepage opening, founder introduction, founder profile, team and gallery were captured at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px in Light, Dark and Black: 135 pictures, no sideways scrolling and no script errors. About 20 of them, covering every theme, were opened and looked at. The automatic layout check covered the rest.

**Checks:** lint, types, build, 25 pages, 162 links, 83 pictures, 31 redirects, 1,404 layouts, 156 accessibility runs and 20 journeys passed in Chromium. Lighthouse: [performance-comparison.md](performance-comparison.md).
