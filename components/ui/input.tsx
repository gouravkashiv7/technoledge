import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Shared by inputs, selects and text areas. */
export const controlClass =
  "w-full rounded-control border border-[#8b98a8] bg-white px-3.5 text-base text-graphite transition-colors duration-200 hover:border-graphite focus:border-blue-700 focus:outline-2 focus:outline-offset-0 focus:outline-blue-700 aria-invalid:border-red-700";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlClass, "h-12", className)} {...props} />;
}
