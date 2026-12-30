# Design

The site should look established, precise and engineering-led to a vice-chancellor, a procurement committee or a CTO.

## Logo

The name is the logo. The letters are based on Geist SemiBold (SIL Open Font License). The T is custom: a diagonal cut splits it into two parts that fit together, for academia and industry. The left part is the company red.

| File in `public/brand` | Use |
|---|---|
| `technoledge-logo.svg` | White and light backgrounds |
| `technoledge-logo-on-dark.svg` | Navy and dark backgrounds |
| `technoledge-logo-navy.svg`, `-white.svg`, `-black.svg` | One-colour printing, stamps and engraving |
| `technoledge-icon.svg`, `technoledge-icon-512.png` | Social profiles and app icons |
| `3d/` | 3D versions with transparent backgrounds, for slides, banners and video |

- In code, use `app/components/Wordmark.tsx`, with `onDark` on navy.
- On the site, the header and footer logo is flat and sharp at rest. Its letters sway slowly in 3D when the page opens, about every 16 seconds and under the pointer, and the red part lifts from the T and locks back in. The name stays readable throughout. Speeds are at the top of `Wordmark.tsx`. It stays still for visitors who ask for reduced motion.
- In documents and at small sizes, use the flat logo. Use the 3D files only when they can be large.
- Keep red for the logo. Buttons and links stay blue, because red reads as an error.
- Don't add gradients, glows, outlines or extra icons.
- The earlier shield logo is kept in `docs/brand-archive`. The 3D source is in `docs/logo-3d`.

## Colour

| Token | Hex | Use |
|---|---|---|
| `navy-950` | `#071525` | Hero, page openings, footer |
| `navy-900` | `#0C2037` | Closing call to action |
| `brand-red` | `#D5151B` | Logo only (`#FF5A5F` on navy) |
| `blue-700` | `#0057D9` | Buttons and links |
| `blue-500` | `#377DFF` | Highlights on dark |
| `graphite` | `#182230` | Headings |
| `slate` | `#526174` | Body text |
| `surface` | `#F4F7FA` | Alternate sections |
| `line` | `#DCE3EB` | Rules and borders |

There is one theme. Tokens are in `app/globals.css`.

## Type

Geist for headings, Inter for text, IBM Plex Mono only for technical labels. Sizes scale with the screen. The fonts are served from this site.

## Layout

A 12-column grid up to 1,408 px wide. Ruled lists come before cards. Controls have 6 px corners and pictures 8 px.

## Motion

Sections ease in with CSS as they enter the screen. Visitors control the campus photographs with previous and next buttons.

## Lab images

Use photographs of actual installations with campus names. Keep concept renders, the 3D logo files and illustrated social graphics off the site. The moving logo in the header and footer is the one exception.

## Wording

Plain Indian English in sentence case. State what is done, for whom, and with what. Leave out claims that can't be shown to be true.
