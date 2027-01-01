// Tests every page with axe against WCAG 2.2 AA, in every theme, on a phone
// and a desktop, and again with the menus open. Automated tests find only some
// accessibility problems. See docs/quality/accessibility-report.md.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { launch, openPage, themes } from "./browser.mjs";
import { checkSite } from "./site.mjs";

const axe = readFileSync(
  createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
  "utf8",
);
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const sizes = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
];
const lanes = 4;

await checkSite(3212, async ({ origin, paths, report }) => {
  const browser = await launch();
  const jobs = [...paths, "/no-such-page"].flatMap((path) =>
    themes.flatMap((theme) =>
      sizes.map((viewport) => ({ path, theme, viewport })),
    ),
  );
  const total = jobs.length;

  const test = async (page, where) => {
    const violations = await page.evaluate(
      (values) =>
        window.axe
          .run({ runOnly: [...values, "best-practice"] })
          .then((result) =>
            result.violations.map(({ id, impact, nodes }) => ({
              id,
              impact,
              targets: nodes.map((node) => node.target.join(" ")),
            })),
          ),
      tags,
    );
    for (const { id, impact, targets } of violations)
      report(
        `${where}: ${id} (${impact}), ${targets.length} place(s), such as ${targets[0]}`,
      );
  };

  await Promise.all(
    Array.from({ length: lanes }, async () => {
      for (let job = jobs.shift(); job; job = jobs.shift()) {
        const { path, theme, viewport } = job;
        const page = await openPage(browser, {
          theme,
          report,
          name: path,
          viewport,
          // Content that is still fading in would fail the contrast test.
          reducedMotion: "reduce",
        });
        await page.goto(origin + path, { waitUntil: "load" });
        await page.evaluate(axe);
        const where = `${path} at ${viewport.width}px, ${theme}`;
        await test(page, where);
        if (path === "/") {
          for (const button of await page
            .locator("header button[aria-expanded]:visible")
            .all()) {
            await button.click();
            await test(page, `${where}, menu open`);
            await page.keyboard.press("Escape");
          }
        }
        await page.context().close();
      }
    }),
  );
  await browser.close();
  console.log(`Tested ${total} pages and themes for accessibility.`);
});
