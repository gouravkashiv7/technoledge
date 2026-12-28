import Image from "next/image";
import { cn } from "@/lib/utils";
import mark from "@/public/brand/technoledge-mark-3d.webp";
import wordmarkRed from "@/public/brand/technoledge-wordmark-3d-red.webp";
import wordmarkWhite from "@/public/brand/technoledge-wordmark-3d-white.webp";

interface LogoMarkProps {
  /** Set the height here (e.g. `h-12`); the width follows the artwork. */
  className?: string;
  /** Rendered width, so the browser downloads a suitably sized image. */
  sizes: string;
  /** Leave empty when the brand name is already next to the mark. */
  alt?: string;
  priority?: boolean;
}

/** The Technoledge shield emblem, rendered in 3D. */
export function LogoMark({
  className,
  sizes,
  alt = "",
  priority,
}: LogoMarkProps) {
  return (
    <Image
      src={mark}
      alt={alt}
      sizes={sizes}
      priority={priority}
      draggable={false}
      className={cn("w-auto max-w-none select-none", className)}
    />
  );
}

interface LogoProps {
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
  priority?: boolean;
}

/** Shield and wordmark side by side. The wordmark turns white on dark themes. */
export default function Logo({
  className,
  markClassName,
  wordmarkClassName,
  priority,
}: LogoProps) {
  const wordmarkClasses = cn(
    "w-auto max-w-none select-none",
    wordmarkClassName,
  );

  return (
    <span
      role="img"
      aria-label="Technoledge"
      className={cn("group/logo flex items-center perspective-1000", className)}
    >
      <LogoMark
        sizes="64px"
        priority={priority}
        className={cn(
          "transition-transform duration-500 motion-safe:group-hover/logo:rotate-y-25",
          markClassName,
        )}
      />
      <Image
        src={wordmarkRed}
        alt=""
        sizes="200px"
        priority={priority}
        draggable={false}
        className={cn(wordmarkClasses, "dark:hidden")}
      />
      <Image
        src={wordmarkWhite}
        alt=""
        sizes="200px"
        draggable={false}
        className={cn(wordmarkClasses, "hidden dark:block")}
      />
    </span>
  );
}
