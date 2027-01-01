import { chromium, firefox, webkit } from "playwright";

/** The values of `theme` in lib/theme.ts. */
export const themes = ["light", "dark", "black"];

// Statistics only exist on Vercel, and a missing page answers 404 on purpose.
const expected = /_vercel|insights|404 \(Not Found\)/;

/** Starts a browser: Chromium, or the one named in BROWSER. */
export function launch() {
  const name = process.env.BROWSER || "chromium";
  return { chromium, firefox, webkit }[name].launch({
    executablePath:
      (name === "chromium" && process.env.CHROMIUM_PATH) || undefined,
  });
}

/** Opens a tab with a saved theme, and reports any script error in it. */
export async function openPage(
  browser,
  { theme, report, name = "", ...options },
) {
  const context = await browser.newContext(options);
  if (theme)
    await context.addInitScript(
      (value) => localStorage.setItem("theme", value),
      theme,
    );
  const page = await context.newPage();
  page.on("pageerror", (error) => report(`${name}: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error" && !expected.test(message.text()))
      report(`${name}: ${message.text()}`);
  });
  return page;
}
