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

- In code, use `app/components/Wordmark.tsx`. It follows the theme. Add `onDark` where the background is dark in every theme, such as the footer.
- On the site, the header and footer logo is flat and sharp at rest. Its letters sway slowly in 3D when the page opens, about every 16 seconds and under the pointer, and the red part lifts from the T and locks back in. The name stays readable throughout. Speeds are at the top of `Wordmark.tsx`. It starts after the page has loaded, and stays still for visitors who ask for reduced motion.
- In documents and at small sizes, use the flat logo. Use the 3D files only when they can be large.
- Keep red for the logo. Buttons and links stay blue, because red reads as an error.
- Don't add gradients, glows, outlines or extra icons.
- The earlier shield logo is kept in `docs/brand-archive`. The 3D source is in `docs/logo-3d`.

## Colour and themes

There are two themes: Light and Dark. The device's setting decides until a visitor uses the switch in the header.

Tokens are in `app/globals.css`. Use them by purpose and never write a colour into a component.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#FFFFFF` | `#0D1826` | Page background |
| `surface` | `#F4F7FA` | `#122033` | Alternate sections |
| `raised` | `#FFFFFF` | `#182840` | Menus and the form |
| `heading` | `#182230` | `#F2F6FB` | Headings and strong text |
| `body` | `#4A5868` | `#B4C1D1` | Body text |
| `link` | `#0057D9` | `#8DB4FF` | Links and highlights |
| `action` | `#0057D9` | `#1F63E0` | Main buttons, always with white text |
| `line`, `strong`, `control` | | | Rules, strong rules, form borders |
| `band`, `band-raised` | `#071525` | `#08111D` | Page openings, figures and footer, dark in both themes |
| `tile` | `#FFFFFF` | `#FFFFFF` | Behind partner logos, which are drawn for white paper |
| `brand-red` | `#D5151B` | `#FF5A5F` | Logo, and the short rule above the homepage title |

- Light and dark values sit side by side as `light-dark(light, dark)`. To add a colour, add it there. `dark:` classes are only for what a colour can't do, such as the icon in the theme switch.
- Don't invert photographs or partner logos.
- Pages print in Light, whatever the screen shows.
- How it works: [quality/theme-system.md](quality/theme-system.md).

## Header

The logo, then the menu beside it. On the right: the phone number from 1,408 px, the theme switch and "Contact us".

- A blue line under an item marks the current page, the open panel, or the item being pointed at.
- "Company", "Solutions" and "Platforms" open a panel as wide as the page: what the menu is for, its links in two columns, and one real photo with its place named. The links and photos are in `navigation` in `lib/site.ts`.
- The background lets a little of the page through as it scrolls.
- Below 72 rem the same links are in a full-screen menu, which ends with "Contact us" and the phone number.

## Type

Geist for headings, Inter for text, IBM Plex Mono only for technical labels. Sizes scale with the screen, and everything scales up together on screens wider than 1,920 px. The fonts are served from this site.

## Layout

A 12-column grid up to 1,408 px wide. Ruled lists come before cards. Choose the layout for the content: steps when the order matters, a register for dated agreements, a large quote with smaller ones beside it. The full menu needs 1,152 px; below that the phone menu is used. Controls have 6 px corners and pictures 8 px.

## People

The founder has a dark band with a large name. Everyone else is grouped as executive leadership, core team or advisors. Portraits are square. Someone without one gets their initials on a plain tile, never a stock picture. Biographies run below the portrait on phones and tablets, and beside it from 1,024 px.

## Motion

Sections don't animate as they enter the screen, because half-faded text is hard to read. Menu panels come down from the header briefly, and nothing moves for visitors who ask for reduced motion. Visitors control the campus photographs with previous and next buttons.

## Lab images

Use photographs of actual installations with campus names. Keep concept renders, the 3D logo files and illustrated social graphics off the site. The moving logo in the header and footer is the one exception.

## Wording

Plain Indian English in sentence case. State what is done, for whom, and with what. Leave out claims that can't be shown to be true.
