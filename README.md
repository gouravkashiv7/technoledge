# Technoledge website

The website of [Technoledge](https://www.technoledgeindia.com): Centres of Excellence, smart laboratories, training, IT services and recruitment for institutions and businesses in India.

Built with Next.js 16, React 19, TypeScript and Tailwind CSS 4. Hosted on Vercel, which deploys every push to `main`.

## Run it locally

You need Node.js 20.9 or later and [pnpm](https://pnpm.io).

```bash
pnpm install
```

```bash
pnpm dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `pnpm dev` | Starts the site and reloads as you edit |
| `pnpm build` | Builds the production version and checks types |
| `pnpm start` | Runs the production version |
| `pnpm lint` | Checks code style and common mistakes |
| `pnpm format` | Fixes formatting |
| `pnpm run verify` | Runs every check that Vercel runs before publishing |
| `pnpm run check:layout` | Checks every page at 17 sizes in every theme |
| `pnpm run check:access` | Tests every page for accessibility in every theme |
| `pnpm run check:journeys` | Uses menus, themes, forms, filters and the keyboard as a visitor would |

## Email settings

The enquiry form needs `EMAIL_USER` and `EMAIL_APP_PASSWORD`. Without them the site works, but the form shows a "couldn't send" message. Copy `.env.example` to `.env.local` and fill it in, or set them in Vercel. See [docs/forms.md](docs/forms.md).

This repository is public. Never commit passwords or real settings.

## Change the content

| To change | Edit |
|---|---|
| Contact details, WhatsApp number, social links and the main menu | `lib/site.ts` |
| Events and lab openings under Our Work | `lib/gallery.ts` |
| University and college collaborations | `lib/collaborations.ts` |
| LinkedIn updates | `lib/updates.ts` |
| Articles | `lib/posts.ts` |
| IT services | `lib/services.ts` |
| Training programmes | `lib/courses.ts` |
| Client, institution and registration logos | `lib/organisations.ts` |
| Testimonials | `lib/testimonials.ts` |
| Founder, leadership and team | `lib/team.ts` |
| Vision, mission, values, milestones and main figures | `lib/company.ts` |
| Redirects from the previous website | `lib/redirects.ts` |
| Page text | The page's folder in `app` |

Pictures go in `public/images`. When you add a page, also add its address to `sitePaths` in `lib/site.ts` so that it appears in the sitemap.

## Where things are

- `app`: pages, with shared parts in `app/components`
- `components/ui`: buttons and form fields
- `lib`: content and helper code
- `public/brand`: logo files, flat and 3D
- `docs`: [design rules and themes](docs/design.md), [quality reports](docs/quality/README.md), [team](docs/quality/team-updates.md), [company facts](docs/company-facts.md), [open items](docs/integration-plan.md) and the [launch checklist](docs/launch.md)

## Checks before a change goes live

Every push to `main` goes to the live site, after these checks:

| Where | What it checks | If it fails |
|---|---|---|
| Vercel, `pnpm run verify` | Code mistakes, the build, every page, link, picture and old address | The change is not published and the current site stays online |
| GitHub, `.github/workflows/checks.yml` | The same, plus the layout, accessibility and visitor journeys in a browser, and known security problems in the libraries. Also runs every Monday | GitHub marks the change as failed and emails whoever pushed it. The change may already be live |

Run `pnpm run verify` before you push to see problems early. The three browser checks need a build first, and `pnpm exec playwright install chromium` once. To test another browser, set `BROWSER=firefox` or `BROWSER=webkit`.

The checks never send the enquiry form. After changing the form, send a test message from the live site.

The laboratory pictures in `public/images/lab` are concept images. Keep their "Concept visualisation" label.
