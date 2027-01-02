// Uses the site the way visitors do: menus, themes, forms, filters and the
// back button. Set BROWSER to firefox or webkit to test another browser.
// The server runs without email settings, so nothing can be sent.
import { launch, openPage } from "./browser.mjs";
import { checkSite } from "./site.mjs";

const desktop = { viewport: { width: 1440, height: 900 } };
const phone = { viewport: { width: 390, height: 844 }, hasTouch: true };

const expect = (condition, text) => {
  if (!condition) throw new Error(text);
};
const theme = (page) =>
  page.evaluate(() => ({
    attribute: document.documentElement.dataset.theme,
    background: getComputedStyle(document.body).backgroundColor,
    // Browsers use the first one that matches.
    bar: [...document.querySelectorAll('meta[name="theme-color"]')].find(
      (meta) => !meta.media || matchMedia(meta.media).matches,
    )?.content,
  }));
const themeSwitch = (page) => page.getByRole("button", { name: "Dark theme" });
const navy = "rgb(13, 24, 38)";
const white = "rgb(255, 255, 255)";

const tabThrough = (path) => [
  { ...desktop, reducedMotion: "reduce" },
  async (page) => {
    await page.goto(path);
    let stops = 0;
    for (; stops < 200; stops++) {
      await page.keyboard.press("Tab");
      const problem = await page.evaluate(() => {
        const focused = document.activeElement;
        if (!focused || focused === document.body) return "end";
        // The label stands in for a radio button that is visually hidden.
        const shown = focused.closest("label") ?? focused;
        const style = getComputedStyle(shown);
        const bar = document.querySelector("header");
        const box = shown.getBoundingClientRect();
        const name = focused.textContent.trim().slice(0, 40);
        if (style.outlineStyle === "none" || style.outlineWidth === "0px")
          return `${name} shows no focus`;
        if (
          !bar.contains(focused) &&
          box.bottom <= bar.getBoundingClientRect().bottom
        )
          return `${name} is behind the header`;
      });
      if (problem === "end") break;
      expect(!problem, problem);
    }
    expect(stops > 40, `Tab reaches only ${stops} places`);
  },
];

const journeys = {
  "desktop menus open by mouse and keyboard, and close with Escape": [
    desktop,
    async (page) => {
      await page.goto("/");
      const company = page.getByRole("button", { name: "Company" });
      await company.hover();
      await page
        .getByRole("link", { name: /^Careers/ })
        .first()
        .waitFor();
      await page.mouse.move(700, 700);
      const menu = page.locator("#menu-company");
      await menu.waitFor({ state: "hidden" });
      await company.focus();
      await page.keyboard.press("Enter");
      await menu.waitFor();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Escape");
      expect(
        (await company.getAttribute("aria-expanded")) === "false",
        "Escape does not close the menu",
      );
      expect(
        await company.evaluate((node) => node === document.activeElement),
        "Focus does not return to the menu button",
      );
      await company.click();
      await page
        .getByRole("link", { name: /^Careers/ })
        .first()
        .click();
      await page.waitForURL("**/careers");
      await page.goBack();
      await page.waitForURL((url) => url.pathname === "/");
      await page.goForward();
      await page.waitForURL("**/careers");
    },
  ],
  "the first Tab reaches a link that skips to the content": [
    desktop,
    async (page) => {
      await page.goto("/about");
      await page.keyboard.press("Tab");
      const text = await page.evaluate(
        () => document.activeElement?.textContent,
      );
      expect(
        text === "Skip to main content",
        `The first Tab reaches "${text}"`,
      );
    },
  ],
  "every stop of the Tab key can be seen on the homepage": tabThrough("/"),
  "every stop of the Tab key can be seen on a long list":
    tabThrough("/courses"),
  "the phone menu opens, holds focus, closes and navigates": [
    phone,
    async (page) => {
      await page.goto("/");
      const toggle = page.getByRole("button", { name: "Open menu" });
      await toggle.click();
      expect(
        await page.evaluate(() => document.querySelector("main").inert),
        "The page behind the menu can still be used",
      );
      await page.keyboard.press("Escape");
      expect(
        await toggle.evaluate((node) => node === document.activeElement),
        "Focus does not return to the menu button",
      );
      expect(
        await page.evaluate(() => !document.querySelector("main").inert),
        "The page stays blocked after the menu closes",
      );
      await toggle.click();
      const menu = page.locator("#mobile-menu");
      await menu.getByText("Solutions", { exact: true }).click();
      await menu.getByRole("link", { name: "IT outsourcing" }).click();
      await page.waitForURL("**/services");
      expect(!(await menu.isVisible()), "The menu stays open after a choice");
    },
  ],
  "going back closes the phone menu": [
    phone,
    async (page) => {
      await page.goto("/careers");
      await page
        .locator("footer")
        .getByRole("link", { name: "Insights" })
        .click();
      await page.waitForURL("**/blog");
      await page.getByRole("button", { name: "Open menu" }).click();
      await page.locator("#mobile-menu").waitFor();
      await page.goBack();
      await page.waitForURL("**/careers");
      await page.locator("#mobile-menu").waitFor({ state: "hidden" });
      expect(
        await page.evaluate(() => !document.querySelector("main").inert),
        "The page stays blocked after going back",
      );
    },
  ],
  "another link to the contact page starts the form again": [
    desktop,
    async (page) => {
      await page.goto("/contact?topic=courses&course=IoT");
      const topic = page.getByLabel("Topic");
      expect((await topic.inputValue()) === "courses", "No topic is chosen");
      await page
        .locator("header")
        .getByRole("link", { name: "Contact us" })
        .click();
      await page.waitForURL((url) => url.search === "");
      await page.waitForFunction(
        () => document.querySelector("#topic").value === "general",
      );
      expect(
        (await page.getByLabel("Message").inputValue()) === "",
        "The message still names the course",
      );
    },
  ],
  "each theme is applied, kept and shown before the page is drawn": [
    desktop,
    async (page) => {
      await page.goto("/");
      for (const [attribute, background, bar] of [
        ["dark", navy, "#0d1826"],
        ["light", white, "#ffffff"],
      ]) {
        await themeSwitch(page).click();
        for (const visit of ["choice", "reload", "another page"]) {
          if (visit === "reload") await page.reload();
          if (visit === "another page")
            await page.goto("/contact", { waitUntil: "commit" });
          await page.waitForSelector("header");
          const now = await theme(page);
          expect(
            now.attribute === attribute && now.background === background,
            `${attribute} is ${now.attribute}, ${now.background} after ${visit}`,
          );
          await page.waitForLoadState();
          const { bar: found } = await theme(page);
          expect(
            found === bar,
            `The browser bar is ${found} in ${attribute} after ${visit}`,
          );
        }
      }
    },
  ],
  "without a choice the theme follows the device, and the switch keeps up": [
    { ...desktop, colorScheme: "dark" },
    async (page) => {
      await page.goto("/");
      expect((await theme(page)).background === navy, "Dark is not followed");
      const pressed = page.getByRole("button", {
        name: "Dark theme",
        pressed: true,
      });
      await pressed.waitFor();
      await page.emulateMedia({ colorScheme: "light" });
      expect((await theme(page)).background === white, "Light is not followed");
      await pressed.waitFor({ state: "detached" });
      await themeSwitch(page).focus();
      await page.keyboard.press("Enter");
      expect((await theme(page)).background === navy, "Dark is not applied");
    },
  ],
  "a visitor who chose the former Black theme gets Dark": [
    desktop,
    async (page) => {
      await page.addInitScript(() => localStorage.setItem("theme", "black"));
      await page.goto("/");
      const { attribute, background } = await theme(page);
      expect(attribute === "dark" && background === navy, `It is ${attribute}`);
    },
  ],
  "the theme can be changed on a phone": [
    phone,
    async (page) => {
      await page.goto("/");
      await themeSwitch(page).click();
      expect((await theme(page)).background === navy, "Dark is not applied");
    },
  ],
  "the form refuses missing and wrong details": [
    desktop,
    async (page) => {
      await page.goto("/contact");
      await page.getByRole("button", { name: "Send enquiry" }).click();
      const invalid = await page.evaluate(
        () => document.querySelector("form :invalid")?.name,
      );
      expect(invalid === "firstName", `The first problem is ${invalid}`);
      // Gets past the browser's own checks, to test the ones on the server.
      await page.evaluate(() => {
        document.querySelector("form").noValidate = true;
      });
      await page.getByLabel("First name").fill("Test");
      await page.getByLabel("Email address").fill("not-an-address");
      await page.getByLabel("Message").fill("Short");
      await page.getByRole("button", { name: "Send enquiry" }).click();
      await page.getByRole("alert").filter({ hasText: "check" }).waitFor();
      for (const text of [
        "Enter your last name.",
        "Enter a valid email address.",
        "Tell us a little more (at least 10 characters).",
      ])
        expect(await page.getByText(text).isVisible(), `No "${text}"`);
      expect(
        (await page.evaluate(() => document.activeElement?.id)) === "lastName",
        "Focus does not move to the first problem",
      );
      expect(
        (await page.getByLabel("First name").inputValue()) === "Test",
        "The form loses what was typed",
      );
    },
  ],
  "the form explains when a message can't be sent": [
    desktop,
    async (page) => {
      await page.goto("/contact?topic=hiring");
      expect(
        (await page.getByLabel("Topic").inputValue()) === "hiring",
        "The link does not choose the topic",
      );
      await fill(page);
      await page.getByRole("button", { name: "Send enquiry" }).click();
      await page
        .getByRole("alert")
        .filter({ hasText: "We couldn’t send your message" })
        .waitFor();
      expect(
        (await page.getByLabel("Message").inputValue()).startsWith("This is"),
        "The form loses the message",
      );
    },
  ],
  "the form confirms a message": [
    phone,
    async (page) => {
      await page.goto("/contact");
      await fill(page);
      // Filling the field that only bots see gives the same answer as a real
      // message, and sends nothing.
      await page.evaluate(() => {
        document.querySelector("#website").value = "test";
      });
      await page.getByRole("button", { name: "Send enquiry" }).click();
      await page.getByText("Thank you for your message").waitFor();
    },
  ],
  "a job application takes a CV, but not a large one": [
    desktop,
    async (page) => {
      await page.goto("/contact?topic=job-application");
      const cv = page.getByLabel(/^CV/);
      const file = (size) => ({
        name: "cv.pdf",
        mimeType: "application/pdf",
        buffer: Buffer.alloc(size, "%PDF-1.4"),
      });
      await cv.setInputFiles(file(4 * 1024 * 1024));
      expect(
        await cv.evaluate((input) => !input.validity.valid),
        "A 4 MB file is accepted",
      );
      await cv.setInputFiles(file(1024));
      expect(
        await cv.evaluate((input) => input.validity.valid),
        "A small file is refused",
      );
      await page.getByLabel("Topic").selectOption("general");
      expect(!(await cv.isVisible()), "The CV field stays for other topics");
    },
  ],
  "courses can be filtered, searched and asked about": [
    desktop,
    async (page) => {
      await page.goto("/courses");
      const count = () => page.locator("#catalogue li h3").count();
      const all = await count();
      await page.getByRole("button", { name: /^Civil/ }).click();
      const some = await count();
      expect(some > 0 && some < all, `Civil shows ${some} of ${all}`);
      const search = page.getByLabel("Search by subject or tool");
      await search.pressSequentially("python");
      await page.getByText("No programme in Civil matches").waitFor();
      await page.getByRole("button", { name: "Search all programmes" }).click();
      expect((await count()) > 0, "Python is not found in all programmes");
      await search.press("ControlOrMeta+a");
      await search.pressSequentially("zzz");
      await page.getByText("No programme matches").waitFor();
      await search.press("ControlOrMeta+a");
      await search.pressSequentially("raspberry");
      expect((await count()) === 1, `"raspberry" finds ${await count()}`);
      await page.locator("#catalogue li a").click();
      await page.waitForURL("**/contact?topic=courses&course=IoT");
      const message = page.getByLabel("Message");
      expect(
        (await message.inputValue()).includes("the IoT programme"),
        "The form does not name the course",
      );
      await page.goto("/contact?course=anything-else");
      expect(
        (await message.inputValue()) === "",
        "An unknown course reaches the form",
      );
    },
  ],
  "gallery photos can be filtered, opened and browsed by keyboard": [
    desktop,
    async (page) => {
      await page.goto("/gallery");
      const photos = page.getByRole("button", { name: /^Enlarge photo/ });
      const all = await photos.count();
      await page.getByRole("button", { name: "Lab openings" }).click();
      const some = await photos.count();
      expect(some > 1 && some < all, `Lab openings shows ${some} of ${all}`);
      const years = page.getByRole("navigation", { name: "Years" });
      await years.getByRole("link", { name: "2021" }).click();
      await page.waitForURL("**/gallery#year-2021");
      expect(
        (await years.getByRole("link", { name: "2026" }).count()) === 0,
        "The filter leaves a link to a year with no lab openings",
      );
      await photos.first().focus();
      await page.keyboard.press("Enter");
      const viewer = page.getByRole("dialog");
      await viewer.getByText(`1 of ${some}`).waitFor();
      await page.keyboard.press("ArrowRight");
      await viewer.getByText(`2 of ${some}`).waitFor();
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.press("ArrowLeft");
      await viewer.getByText(`${some} of ${some}`).waitFor();
      await page.keyboard.press("Escape");
      await viewer.waitFor({ state: "hidden" });
      expect(
        await photos
          .first()
          .evaluate((node) => node === document.activeElement),
        "Focus does not return to the photo",
      );
      // An event with several photos shows them one after another.
      await page.getByRole("button", { name: "All work" }).click();
      const several = page.getByRole("button", { name: /\d photos$/ }).first();
      const title = (await several.getAttribute("aria-label")).match(
        /^Enlarge photo: (.+), \d+ photos$/,
      )[1];
      await several.click();
      const shown = viewer.getByRole("img");
      const first = await shown.getAttribute("alt");
      await page.keyboard.press("ArrowRight");
      await viewer.getByText(title, { exact: true }).waitFor();
      expect(
        (await shown.getAttribute("alt")) !== first,
        "The next photo of the same event does not open",
      );
      await page.keyboard.press("Escape");
    },
  ],
  "campus photos change, and technologies open one at a time": [
    phone,
    async (page) => {
      await page.goto("/");
      const caption = page.locator("figcaption [aria-live]").first();
      const before = await caption.textContent();
      await page.getByRole("button", { name: "Next campus photo" }).click();
      await page.waitForFunction(
        ([text]) =>
          document.querySelector("figcaption [aria-live]").textContent !== text,
        [before],
      );
      await page.getByText("Robotics", { exact: true }).click();
      const open = page.locator("details[name=technology][open]");
      await page.waitForFunction(
        () =>
          document.querySelectorAll("details[name=technology][open]").length ===
          1,
      );
      expect(
        (await open.textContent()).startsWith("Robotics"),
        "The wrong technology is open",
      );
    },
  ],
  "a missing page explains itself and leads home": [
    desktop,
    async (page) => {
      const response = await page.goto("/no-such-page");
      expect(response.status() === 404, `It answers ${response.status()}`);
      await page.getByRole("link", { name: "Go to the homepage" }).click();
      await page.waitForURL((url) => url.pathname === "/");
    },
  ],
  "links to other sites are secure and open where expected": [
    desktop,
    async (page) => {
      for (const path of ["/", "/about", "/gallery", "/blog"]) {
        await page.goto(path);
        const wrong = await page.evaluate(() =>
          [...document.querySelectorAll('a[href^="http"]')]
            .filter(
              (link) =>
                link.protocol !== "https:" ||
                (link.target === "_blank" &&
                  !link.relList.contains("noopener")),
            )
            .map((link) => link.href),
        );
        expect(wrong.length === 0, `${path} has ${wrong}`);
      }
    },
  ],
};

async function fill(page) {
  await page.getByLabel("First name").fill("Test");
  await page.getByLabel("Last name").fill("Visitor");
  await page.getByLabel("Email address").fill("visitor@example.com");
  await page
    .getByLabel("Message")
    .fill("This is an automated test, and it is never sent.");
}

await checkSite(3213, async ({ origin, report }) => {
  const browser = await launch();
  // Firefox gives keyboard focus to one window at a time.
  const lanes = browser.browserType().name() === "firefox" ? 1 : 4;
  const jobs = Object.entries(journeys);
  await Promise.all(
    Array.from({ length: lanes }, async () => {
      for (let job = jobs.shift(); job; job = jobs.shift()) {
        const [name, [options, run]] = job;
        const page = await openPage(browser, {
          ...options,
          baseURL: origin,
          report,
          name,
        });
        page.setDefaultTimeout(10_000);
        try {
          await run(page);
        } catch (error) {
          report(`${name}: ${error.message.split("\n")[0]}`);
        }
        await page.context().close();
      }
    }),
  );
  console.log(
    `Completed ${Object.keys(journeys).length} journeys in ${browser.browserType().name()} ${browser.version()}.`,
  );
  await browser.close();
});
