import { type ClassValue, clsx } from "clsx";

/** Joins class names. Later ones don't override earlier ones: use a variant. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
