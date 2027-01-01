/** What a visitor can choose. "system" follows the device and is the default. */
export const themeChoices = ["system", "light", "dark", "black"] as const;
export type ThemeChoice = (typeof themeChoices)[number];

/** The colour of the browser's own bars. Matches --color-page in globals.css. */
export const themeColors = {
  light: "#ffffff",
  dark: "#0d1826",
  black: "#000000",
} as const;

const KEY = "theme";
const CHANGED = "themechange";

/**
 * Sets the theme on the page. Browsers use the first matching theme-color, so
 * this adds one in front of those that React manages. It is also turned into
 * text for the script below, so it can't use anything from outside itself.
 */
function paint(choice: string, colors: Record<string, string>) {
  const root = document.documentElement;
  let bar = document.querySelector<HTMLMetaElement>("meta[data-chosen]");
  if (!Object.hasOwn(colors, choice)) {
    delete root.dataset.theme;
    bar?.remove();
    return;
  }
  root.dataset.theme = choice;
  if (!bar) {
    bar = document.createElement("meta");
    bar.name = "theme-color";
    bar.dataset.chosen = "";
    document.head.prepend(bar);
  }
  bar.content = colors[choice];
}

/**
 * Runs before the page is drawn, so a saved theme never flashes. Without a
 * saved theme the style sheet follows the device.
 */
export const themeScript = `try{(${paint})(localStorage.getItem("${KEY}")||"",${JSON.stringify(themeColors)})}catch(e){}`;

export function readTheme(): ThemeChoice {
  const value = document.documentElement.dataset.theme;
  return themeChoices.find((choice) => choice === value) ?? "system";
}

function show(choice: ThemeChoice) {
  paint(choice, themeColors);
  window.dispatchEvent(new Event(CHANGED));
}

export function saveTheme(choice: ThemeChoice) {
  try {
    if (choice === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
  } catch {
    // Storage can be blocked. The choice then lasts until the next page load.
  }
  show(choice);
}

/** Calls back when the theme changes here or in another tab. */
export function watchTheme(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY && event.key !== null) return;
    show(themeChoices.find((choice) => choice === event.newValue) ?? "system");
  };
  window.addEventListener(CHANGED, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener("storage", onStorage);
  };
}
