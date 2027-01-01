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
 * Runs before the page is drawn, so a saved theme never flashes. Without a
 * saved theme it does nothing, and the style sheet follows the device.
 */
export const themeScript = `(function(){try{var c=${JSON.stringify(themeColors)},t=localStorage.getItem("${KEY}");if(!Object.hasOwn(c,t))return;document.documentElement.dataset.theme=t;document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=c[t]})}catch(e){}})()`;

export function readTheme(): ThemeChoice {
  const value = document.documentElement.dataset.theme;
  return themeChoices.find((choice) => choice === value) ?? "system";
}

function show(choice: ThemeChoice) {
  const root = document.documentElement;
  if (choice === "system") delete root.dataset.theme;
  else root.dataset.theme = choice;
  for (const meta of document.querySelectorAll<HTMLMetaElement>(
    'meta[name="theme-color"]',
  )) {
    const device = meta.media.includes("dark") ? "dark" : "light";
    meta.content = themeColors[choice === "system" ? device : choice];
  }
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
