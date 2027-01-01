// Opens every page in a browser, in every theme and from small phones to very
// wide screens, and looks for sideways scrolling, clipped or overlapping text,
// small buttons, broken pictures and script errors.
import { launch, openPage, themes } from "./browser.mjs";
import { checkSite } from "./site.mjs";

const widths = [
  320, 360, 375, 390, 414, 430, 600, 768, 820, 1024, 1280, 1366, 1440, 1536,
  1920, 2560,
];
const landscape = { width: 844, height: 390 };
const textSpacing = `* {
  line-height: 1.5 !important;
  letter-spacing: 0.12em !important;
  word-spacing: 0.16em !important;
}
p { margin-bottom: 2em !important; }`;
const lanes = 4;

await checkSite(3211, async ({ origin, paths, report }) => {
  const browser = await launch();
  const jobs = [...paths, "/no-such-page"].flatMap((path) =>
    themes.map((theme) => ({ path, theme })),
  );
  let checks = 0;
  await Promise.all(
    Array.from({ length: lanes }, async () => {
      for (let job = jobs.shift(); job; job = jobs.shift()) {
        const { path, theme } = job;
        const page = await openPage(browser, { theme, report, name: path });
        await page.goto(origin + path, { waitUntil: "load" });
        await page.evaluate(() => document.fonts.ready);
        for (const size of [
          ...widths.map((width) => ({ width, height: 800 })),
          landscape,
        ]) {
          await page.setViewportSize(size);
          const where = `${path} at ${size.width}px, ${theme}`;
          for (const problem of await page.evaluate(findProblems))
            report(`${where}: ${problem}`);
          checks++;
        }
        if (theme === themes[0]) {
          // WCAG 1.4.12: visitors can widen the spacing of any text.
          await page.addStyleTag({ content: textSpacing });
          for (const width of [320, 1024, 1280]) {
            await page.setViewportSize({ width, height: 800 });
            const where = `${path} at ${width}px with wide text spacing`;
            for (const problem of await page.evaluate(findProblems))
              report(`${where}: ${problem}`);
            checks++;
          }
        }
        for (const src of await page.evaluate(findBrokenPictures))
          report(`${path} has a broken picture: ${src}`);
        await page.context().close();
      }
    }),
  );
  await browser.close();
  console.log(`Checked ${paths.length + 1} pages, ${checks} layouts.`);
});

/** Runs in the page. */
function findProblems() {
  const problems = [];
  const name = (element) =>
    `"${(element.textContent.trim() || element.getAttribute("aria-label") || element.tagName).slice(0, 40)}"`;
  const wide = document.documentElement.scrollWidth - window.innerWidth;
  if (wide > 0) problems.push(`scrolls sideways by ${wide}px`);

  const visible = (element) =>
    element.checkVisibility({ visibilityProperty: true }) &&
    element.clientWidth > 1;

  for (const element of document.querySelectorAll(
    "h1, h2, h3, p, dt, dd, figcaption, summary, label, a, button",
  )) {
    if (!visible(element) || element.textContent.trim() === "") continue;
    const style = getComputedStyle(element);
    if (
      style.display !== "inline" &&
      element.scrollWidth > element.clientWidth + 2
    )
      problems.push(`cuts off ${name(element)}`);
    if (Number.parseFloat(style.fontSize) < 12)
      problems.push(`${name(element)} is smaller than 12px`);
  }

  // WCAG 2.2 asks for 24px. Links inside a sentence are exempt.
  for (const element of document.querySelectorAll(
    "a, button, summary, select, input:not([type=hidden])",
  )) {
    if (!visible(element) || element.closest("[aria-hidden=true]")) continue;
    if (getComputedStyle(element).display === "inline") continue;
    const box = element.getBoundingClientRect();
    if (box.width < 24 || box.height < 24)
      problems.push(
        `${name(element)} is only ${Math.round(box.width)} by ${Math.round(box.height)}px`,
      );
  }

  // Headings must not run into each other.
  const headings = [...document.querySelectorAll("h1, h2, h3")]
    .filter(visible)
    .map((element) => ({ element, box: element.getBoundingClientRect() }));
  for (let i = 1; i < headings.length; i++) {
    const [a, b] = [headings[i - 1], headings[i]];
    if (
      a.box.left < b.box.right - 1 &&
      b.box.left < a.box.right - 1 &&
      a.box.top < b.box.bottom - 1 &&
      b.box.top < a.box.bottom - 1
    )
      problems.push(`${name(a.element)} overlaps ${name(b.element)}`);
  }
  return [...new Set(problems)];
}

/** Runs in the page. Loads pictures further down before it looks at them. */
async function findBrokenPictures() {
  const pictures = [...document.images];
  for (const picture of pictures) picture.loading = "eager";
  const deadline = Date.now() + 15_000;
  while (pictures.some((picture) => !picture.complete) && Date.now() < deadline)
    await new Promise((resolve) => setTimeout(resolve, 50));
  return pictures
    .filter((picture) => picture.naturalWidth === 0)
    .map((picture) => picture.currentSrc || picture.src);
}
