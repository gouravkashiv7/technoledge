import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-control border border-transparent text-[0.9375rem] font-medium leading-tight transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "bg-action text-white hover:bg-action-hover",
        outline: "border-line bg-raised text-heading hover:border-strong",
        ghost: "border-white/30 text-white hover:border-white hover:bg-white/5",
      },
      size: {
        normal: "min-h-12 px-6 py-3",
        /** For the header. */
        compact: "min-h-11 whitespace-nowrap px-4 py-2 xl:px-5",
      },
    },
    defaultVariants: { variant: "primary", size: "normal" },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
