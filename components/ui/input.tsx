import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Shared by inputs, selects and text areas. */
export const controlClass =
  "w-full rounded-control border border-control bg-field px-3.5 text-base text-heading transition-colors duration-200 hover:border-strong focus:border-link focus:outline-2 focus:outline-offset-0 focus:outline-focus aria-invalid:border-danger";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlClass, "h-12", className)} {...props} />;
}
