# Theme system

Colours and their uses are in [design.md](../design.md#colour-and-themes). This page explains the mechanism.

| Part | File | What it does |
|---|---|---|
| Tokens | `app/globals.css` | `light-dark(light, dark)`, and the `dark:` variant for swapping an icon |
| Rules | `lib/theme.ts` | The bar colours, the script that runs before the page is drawn, saving, and changes from other tabs |
| Switch | `app/components/ThemeSwitch.tsx` | One button in the header, on every screen size |
| Logo | `app/components/Wordmark.tsx` | The flat logo uses tokens; the moving one picks its colours from them |

## How a theme is chosen

1. With nothing saved, `color-scheme: light dark` follows the device. This is plain CSS and needs no JavaScript.
2. A choice sets `data-theme` on `<html>` and is saved in `localStorage` under `theme`. Nothing in the header returns to the device's setting; clearing the site's data does.
3. On the next visit a short script at the top of `<body>` restores it before anything is drawn. Pages stay static.

Things to know before changing it:

- **The script is a function turned into text** (`paint` in `lib/theme.ts`). It can't use anything defined outside itself.
- **The browser bar has its own tag.** React puts its `theme-color` tags back if they are edited, so a chosen theme adds another in front of them. Browsers use the first match.
- **Older browsers are covered.** The build turns `light-dark()` into plain variables.
- **There used to be a Black theme.** The script gives Dark to anyone who had chosen it.
- **Print always uses Light**, so pale text never lands on white paper.
- **High-contrast modes** drop backgrounds, so a pressed button gets an outline.
