/** The colour of the browser's own bars. Matches --color-page in globals.css. */
export const themeColors = {
  light: "#ffffff",
  dark: "#0d1826",
} as const;
export type Theme = keyof typeof themeColors;

const KEY = "theme";
const CHANGED = "themechange";
const DEVICE = "(prefers-color-scheme: dark)";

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
 * saved theme the style sheet follows the device. An earlier version of the
 * site also had a Black theme: visitors who chose it now get Dark.
 */
export const themeScript = `try{(${paint})((localStorage.getItem("${KEY}")||"").replace("black","dark"),${JSON.stringify(themeColors)})}catch(e){}`;

/** The theme on the screen, whether chosen or taken from the device. */
export function readTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (chosen) return chosen === "dark" ? "dark" : "light";
  return window.matchMedia(DEVICE).matches ? "dark" : "light";
}

function show(choice: string) {
  paint(choice, themeColors);
  window.dispatchEvent(new Event(CHANGED));
}

export function saveTheme(choice: Theme) {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Storage can be blocked. The choice then lasts until the next page load.
  }
  show(choice);
}

/** Calls back when the theme changes here, in another tab or on the device. */
export function watchTheme(onChange: () => void) {
  const device = window.matchMedia(DEVICE);
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) show(event.newValue ?? "");
  };
  window.addEventListener(CHANGED, onChange);
  window.addEventListener("storage", onStorage);
  device.addEventListener("change", onChange);
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener("storage", onStorage);
    device.removeEventListener("change", onChange);
  };
}
