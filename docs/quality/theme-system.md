# Theme system

Colours and their uses are in [design.md](../design.md#colour-and-themes). This page explains the mechanism.

| Part | File | What it does |
|---|---|---|
| Tokens | `app/globals.css` | `light-dark(light, dark)` for two themes, overrides for Black |
| Rules | `lib/theme.ts` | The choices, the script that runs before the page is drawn, saving, and changes from other tabs |
| Selector | `app/components/ThemePicker.tsx` | A button with a menu on wide screens, a row of four in the phone menu |
| Logo | `app/components/Wordmark.tsx` | The flat logo uses tokens; the moving one picks its colours from them |

## How a theme is chosen

1. With nothing saved, `color-scheme: light dark` follows the device. This is plain CSS and needs no JavaScript.
2. A choice sets `data-theme` on `<html>` and is saved in `localStorage` under `theme`. "System" removes both.
3. On the next visit a short script at the top of `<body>` restores it before anything is drawn. Pages stay static.

Things to know before changing it:

- **The script is a function turned into text** (`paint` in `lib/theme.ts`). It can't use anything defined outside itself.
- **The browser bar has its own tag.** React puts its `theme-color` tags back if they are edited, so a chosen theme adds another in front of them. Browsers use the first match.
- **Older browsers are covered.** The build turns `light-dark()` into plain variables.
- **Print always uses Light**, so pale text never lands on white paper.
- **High-contrast modes** drop backgrounds, so selected options get an outline.

## Add a theme

1. Add its name to `themeChoices` and its bar colour to `themeColors` in `lib/theme.ts`.
2. Add a `:root[data-theme="name"]` block in `app/globals.css`, and the name to the rule that sets its `color-scheme`.
3. Add a label and icon in `ThemePicker.tsx`, and the name to `themes` in `scripts/browser.mjs`.
4. Run `check:access`, which tests the contrast of every page in every listed theme.
