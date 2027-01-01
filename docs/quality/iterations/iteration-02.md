# Iteration 2: design tokens and three themes

1 January 2027 · commit following `c0bcbae`

**Objective.** Light, Dark and Black, with a saved choice, no flash and no hydration errors.

**Pages inspected.** Home and contact by eye in Dark and Black; the header, theme menu and phone menu in all three; all 26 by script in all three.

| Issue | Change |
|---|---|
| Colours named by hue and written into components | Tokens named by purpose, in one place |
| One theme | Light and Dark follow the device; Black and the others can be picked |
| Partner logos have dark text or white boxes | They keep a white tile in every theme. Nothing is inverted |
| The moving logo had fixed colours | It reads them from the theme |
| Menus faded in even with reduced motion | They don't any more |
| Body text in Light could be stronger | 6.3:1 raised to 7.3:1 on white |

**Files.** `globals.css`, `lib/theme.ts`, `ThemePicker.tsx`, `check-journeys.mjs`, and every component that used a colour.

**Regression found and fixed.** After a reload in Dark, the browser bar colour went back to white. React restores the tag it manages, so the theme now adds its own in front.

**Lighthouse, five-route sample.** Mobile 100, desktop 100, accessibility 100 (96 before).

**Tests.** All checks passed, including 15 visitor journeys.

**Evidence.** `artifacts/it2`. **Next.** The homepage repeats one photograph and its newest evidence is from 2022.
