# Quality records

One set of records, started on 1 January 2027.

| Read this | For |
|---|---|
| [final-report.md](final-report.md) | The outcome, with before and after |
| [remaining-issues.md](remaining-issues.md) | What is open, and what only the owner can settle |
| [route-inventory.md](route-inventory.md) | Every page and its status |
| [theme-system.md](theme-system.md) | How themes work and how to add one |
| [leadership-research.md](leadership-research.md) | The source of every claim about a person |
| [content-audit.md](content-audit.md) | New and changed wording, with sources |
| [performance-report.md](performance-report.md), [accessibility-report.md](accessibility-report.md), [seo-report.md](seo-report.md), [responsive-audit.md](responsive-audit.md), [visual-review.md](visual-review.md) | Results by subject |
| [baseline-audit.md](baseline-audit.md), [iterations](iterations), [changelog.md](changelog.md), [progress.md](progress.md) | How it got here |

Screenshots and Lighthouse reports are in `artifacts/`, which Git ignores. They exist only where the audit ran.

## Repeat the checks

```bash
pnpm build
```

```bash
pnpm check:pages && pnpm check:layout && pnpm check:access && pnpm check:journeys
```

GitHub runs all four on every push to `main` and every pull request. Vercel runs only the first before it publishes.
