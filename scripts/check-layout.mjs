// Opens every page in a browser at phone, tablet and desktop widths, and
// looks for sideways scrolling, clipped headings and script errors.
import { chromium } from "playwright";
import { checkSite } from "./site.mjs";

const widths = [320, 390, 768, 1024, 1440];
// The statistics script only exists on Vercel.
const expected = /_vercel|insights|404 \(Not Found\)/;

await checkSite(3211, async ({ origin, paths, report }) => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
  });
  await Promise.all(
    widths.map(async (width) => {
      const page = await browser.newPage({ viewport: { width, height: 800 } });
      let path = "";
      page.on("pageerror", (error) =>
        report(`${path} at ${width}px: ${error.message}`),
      );
      page.on("console", (message) => {
        if (message.type() === "error" && !expected.test(message.text()))
          report(`${path} at ${width}px: ${message.text()}`);
      });
      for (path of paths) {
        await page.goto(origin + path, { waitUntil: "domcontentloaded" });
        await page.evaluate(() => document.fonts.ready);
        const { sideways, clipped } = await page.evaluate(() => ({
          sideways:
            document.documentElement.scrollWidth - window.innerWidth > 0,
          clipped: [...document.querySelectorAll("h1, h2, h3, dd, a, button")]
            .filter(
              (element) =>
                element.textContent.trim() !== "" &&
                getComputedStyle(element).display !== "inline" &&
                element.clientWidth > 1 &&
                element.scrollWidth > element.clientWidth + 2,
            )
            .map((element) => element.textContent.trim().slice(0, 40)),
        }));
        if (sideways) report(`${path} scrolls sideways at ${width}px`);
        for (const text of clipped)
          report(`${path} at ${width}px cuts off "${text}"`);
      }
    }),
  );
  await browser.close();
  console.log(`Checked ${paths.length} pages at ${widths.length} widths.`);
});
