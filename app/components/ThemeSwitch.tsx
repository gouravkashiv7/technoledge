"use client";

import { useSyncExternalStore } from "react";
import { readTheme, saveTheme, watchTheme } from "@/lib/theme";
import { DarkIcon, LightIcon } from "./Icons";

/** Changes between Light and Dark. The style sheet picks the icon, so it is right from the first paint. */
export default function ThemeSwitch() {
  const dark =
    useSyncExternalStore(watchTheme, readTheme, () => "light") === "dark";
  const icon =
    "col-start-1 row-start-1 transition-[opacity,rotate,scale] duration-300";
  return (
    <button
      type="button"
      aria-label="Dark theme"
      aria-pressed={dark}
      onClick={() => saveTheme(dark ? "light" : "dark")}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-control text-heading transition-colors duration-200 hover:bg-surface hover:text-link"
    >
      <span className={`${icon} dark:scale-50 dark:-rotate-90 dark:opacity-0`}>
        <LightIcon />
      </span>
      <span
        className={`${icon} scale-50 rotate-90 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100`}
      >
        <DarkIcon />
      </span>
    </button>
  );
}
