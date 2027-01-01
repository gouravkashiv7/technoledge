import { chromium, firefox, webkit } from "playwright";

/** The values of `theme` in lib/theme.ts. */
export const themes = ["light", "dark", "black"];

// The test for a missing page answers 404 on purpose.
const expected = /404 \(Not Found\)/;

/**
 * Starts a browser: Chromium, or the one named in BROWSER. To use an installed
 * browser instead of Playwright's own, set BROWSER_PATH and, for an ordinary
 * Firefox, BROWSER_CHANNEL=moz-firefox.
 */
export function launch() {
  const { BROWSER = "chromium", BROWSER_CHANNEL, BROWSER_PATH } = process.env;
  return { chromium, firefox, webkit }[BROWSER].launch({
    channel: BROWSER_CHANNEL,
    executablePath: BROWSER_PATH || undefined,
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
  // Vercel adds its statistics script when it hosts the site.
  await context.route("**/_vercel/**", (route) =>
    route.fulfill({ contentType: "text/javascript", body: "" }),
  );
  const page = await context.newPage();
  page.on("pageerror", (error) => report(`${name}: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error" && !expected.test(message.text()))
      report(`${name}: ${message.text()}`);
  });
  return page;
}
