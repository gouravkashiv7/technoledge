"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  readTheme,
  saveTheme,
  type ThemeChoice,
  themeChoices,
  watchTheme,
} from "@/lib/theme";
import { cn } from "@/lib/utils";
import { BlackIcon, DarkIcon, LightIcon, SystemIcon } from "./Icons";

const options: Record<
  ThemeChoice,
  { label: string; Icon: () => React.ReactNode }
> = {
  system: { label: "System", Icon: SystemIcon },
  light: { label: "Light", Icon: LightIcon },
  dark: { label: "Dark", Icon: DarkIcon },
  black: { label: "Black", Icon: BlackIcon },
};

const useTheme = () =>
  useSyncExternalStore(watchTheme, readTheme, () => "system" as const);

/** Radio buttons, so arrow keys and screen readers work as people expect. */
function ThemeOptions({
  name,
  className,
  optionClass,
  onPick,
}: {
  name: string;
  className: string;
  optionClass: string;
  onPick?: () => void;
}) {
  const theme = useTheme();
  return (
    <fieldset className={className}>
      <legend className="sr-only">Colour theme</legend>
      {themeChoices.map((choice) => {
        const { label, Icon } = options[choice];
        return (
          <label
            key={choice}
            className={cn(
              "flex min-h-11 cursor-pointer items-center rounded-control text-sm font-medium text-body transition-colors duration-200 hover:text-heading has-checked:bg-selected has-checked:text-link has-focus-visible:outline-2 has-focus-visible:outline-focus",
              optionClass,
            )}
          >
            <input
              type="radio"
              name={name}
              value={choice}
              checked={theme === choice}
              onChange={() => saveTheme(choice)}
              // A mouse or finger has finished. Arrow keys may still be moving.
              onClick={(event) => event.detail > 0 && onPick?.()}
              className="sr-only"
            />
            <Icon />
            {label}
          </label>
        );
      })}
    </fieldset>
  );
}

/** One row of four, for the phone menu. */
export function ThemeRow() {
  return (
    <ThemeOptions
      name="theme-row"
      className="grid grid-cols-4 gap-1 rounded-panel border border-line p-1"
      optionClass="flex-col justify-center gap-1 py-2"
    />
  );
}

/** A button that opens the choices, for the desktop header. */
export function ThemeMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const theme = useTheme();
  const { label, Icon } = options[theme];

  useEffect(() => {
    if (!open) return;
    root.current?.querySelector<HTMLElement>("input:checked")?.focus();
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: only listens for Escape and focus from the controls inside
    <div
      ref={root}
      className={cn("relative", className)}
      onKeyDown={(event) => {
        if (open && (event.key === "Escape" || event.key === "Enter")) {
          event.preventDefault();
          close();
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !root.current?.contains(event.relatedTarget))
          setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="theme-menu"
        aria-label={`Colour theme: ${label}`}
        onClick={() => setOpen(!open)}
        className="grid size-11 cursor-pointer place-items-center rounded-control text-heading transition-colors duration-200 hover:bg-surface hover:text-link"
      >
        <Icon />
      </button>
      <div
        id="theme-menu"
        hidden={!open}
        className="absolute top-full right-0 w-40 animate-fade pt-2"
      >
        <ThemeOptions
          name="theme-menu"
          className="rounded-panel border border-line bg-raised p-1.5 shadow-menu"
          optionClass="gap-3 px-3"
          onPick={close}
        />
      </div>
    </div>
  );
}
