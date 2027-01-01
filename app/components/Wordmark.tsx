"use client";

import { useEffect, useRef } from "react";
import type { Palette } from "@/lib/logo3d";
import { cn } from "@/lib/utils";

const VIEW_BOX = "0 -1 849 124";
/** The red left arm of the T. */
const ARM = "M0 0L40.25 0L27.75 18.5L0 18.5Z";
/** The rest of the T and the other letters. */
const NAME =
  "M47.75 0L88 0L88 18.5L53.75 18.5L53.75 100L34.25 100L34.25 20ZM122.39 101.69L122.39 101.69Q111.13 101.69 102.82 96.83Q94.51 91.97 90 83.1Q85.49 74.23 85.49 62.39L85.49 62.39Q85.49 50.56 90 41.69Q94.51 32.82 102.75 27.96Q110.99 23.1 121.97 23.1L121.97 23.1Q132.68 23.1 140.7 27.89Q148.73 32.68 153.17 41.69Q157.61 50.7 157.61 63.38L157.61 63.38L157.61 67.46L104.23 67.46Q104.65 77.32 109.58 82.32Q114.51 87.32 122.54 87.32L122.54 87.32Q134.79 87.32 138.17 76.9L138.17 76.9L156.62 78.03Q153.52 89.01 144.44 95.35Q135.35 101.69 122.39 101.69ZM104.23 55.35L104.23 55.35L139.01 55.35Q138.31 46.2 133.73 41.76Q129.15 37.32 121.97 37.32L121.97 37.32Q114.65 37.32 110 41.97Q105.35 46.62 104.23 55.35ZM202.68 101.69L202.68 101.69Q191.41 101.69 183.1 96.83Q174.79 91.97 170.21 83.1Q165.63 74.23 165.63 62.39L165.63 62.39Q165.63 50.56 170.21 41.69Q174.79 32.82 183.1 27.96Q191.41 23.1 202.68 23.1L202.68 23.1Q217.04 23.1 226.55 30.56Q236.06 38.03 237.75 51.41L237.75 51.41L219.15 52.39Q218.03 45.21 213.59 41.48Q209.15 37.75 202.68 37.75L202.68 37.75Q193.94 37.75 189.15 44.23Q184.37 50.7 184.37 62.39L184.37 62.39Q184.37 74.08 189.15 80.56Q193.94 87.04 202.68 87.04L202.68 87.04Q209.3 87.04 213.73 83.24Q218.17 79.44 219.15 71.41L219.15 71.41L237.75 72.25Q236.2 85.77 226.69 93.73Q217.18 101.69 202.68 101.69ZM266.62 100L248.59 100L248.59 0L266.62 0L266.62 34.79Q269.72 28.87 275.35 25.99Q280.99 23.1 288.03 23.1L288.03 23.1Q300.56 23.1 307.04 31.06Q313.52 39.01 313.52 51.69L313.52 51.69L313.52 100L295.49 100L295.49 56.06Q295.49 37.75 282.68 37.75L282.68 37.75Q275.21 37.75 270.92 42.54Q266.62 47.32 266.62 56.48L266.62 56.48L266.62 100ZM347.32 100L329.3 100L329.3 24.79L345.63 24.79L346.06 37.61Q349.15 29.86 355.14 26.48Q361.13 23.1 368.59 23.1L368.59 23.1Q380.99 23.1 387.61 31.06Q394.23 39.01 394.23 51.69L394.23 51.69L394.23 100L376.2 100L376.2 57.46Q376.2 47.89 373.31 42.82Q370.42 37.75 363.1 37.75L363.1 37.75Q355.77 37.75 351.55 42.82Q347.32 47.89 347.32 57.46L347.32 57.46L347.32 100ZM443.1 101.69L443.1 101.69Q431.97 101.69 423.59 96.83Q415.21 91.97 410.63 83.17Q406.06 74.37 406.06 62.39L406.06 62.39Q406.06 50.42 410.63 41.62Q415.21 32.82 423.59 27.96Q431.97 23.1 443.1 23.1L443.1 23.1Q454.23 23.1 462.54 27.96Q470.85 32.82 475.42 41.62Q480 50.42 480 62.39L480 62.39Q480 74.37 475.42 83.17Q470.85 91.97 462.54 96.83Q454.23 101.69 443.1 101.69ZM443.1 87.04L443.1 87.04Q451.69 87.04 456.48 80.56Q461.27 74.08 461.27 62.39L461.27 62.39Q461.27 50.7 456.48 44.23Q451.69 37.75 443.1 37.75L443.1 37.75Q434.37 37.75 429.58 44.23Q424.79 50.7 424.79 62.39L424.79 62.39Q424.79 74.08 429.58 80.56Q434.37 87.04 443.1 87.04ZM522.11 100L510.99 100Q502.68 100 497.82 95.77Q492.96 91.55 492.96 82.25L492.96 82.25L492.96 0L510.99 0L510.99 80.42Q510.99 86.06 516.62 86.06L516.62 86.06L522.11 86.06L522.11 100ZM564.51 101.69L564.51 101.69Q553.24 101.69 544.93 96.83Q536.62 91.97 532.11 83.1Q527.61 74.23 527.61 62.39L527.61 62.39Q527.61 50.56 532.11 41.69Q536.62 32.82 544.86 27.96Q553.1 23.1 564.08 23.1L564.08 23.1Q574.79 23.1 582.82 27.89Q590.85 32.68 595.28 41.69Q599.72 50.7 599.72 63.38L599.72 63.38L599.72 67.46L546.34 67.46Q546.76 77.32 551.69 82.32Q556.62 87.32 564.65 87.32L564.65 87.32Q576.9 87.32 580.28 76.9L580.28 76.9L598.73 78.03Q595.63 89.01 586.55 95.35Q577.46 101.69 564.51 101.69ZM546.34 55.35L546.34 55.35L581.13 55.35Q580.42 46.2 575.85 41.76Q571.27 37.32 564.08 37.32L564.08 37.32Q556.76 37.32 552.11 41.97Q547.46 46.62 546.34 55.35ZM638.87 101.69L638.87 101.69Q629.3 101.69 622.32 96.9Q615.35 92.11 611.55 83.31Q607.75 74.51 607.75 62.39L607.75 62.39Q607.75 50.42 611.62 41.55Q615.49 32.68 622.46 27.89Q629.44 23.1 638.87 23.1L638.87 23.1Q646.76 23.1 652.75 26.34Q658.73 29.58 661.83 35.49L661.83 35.49L661.83 0L679.86 0L679.86 100L662.68 100L662.25 88.87Q659.15 94.93 652.96 98.31Q646.76 101.69 638.87 101.69ZM644.37 87.04L644.37 87.04Q652.68 87.04 657.25 80.63Q661.83 74.23 661.83 62.39L661.83 62.39Q661.83 50.42 657.32 44.08Q652.82 37.75 644.37 37.75L644.37 37.75Q636.2 37.75 631.34 44.3Q626.48 50.85 626.48 62.39L626.48 62.39Q626.48 73.66 631.34 80.35Q636.2 87.04 644.37 87.04ZM728.59 122.82L728.59 122.82Q713.8 122.82 705.35 116.9Q696.9 110.99 694.37 101.41L694.37 101.41L712.96 100.14Q714.37 104.51 717.82 106.83Q721.27 109.15 728.59 109.15L728.59 109.15Q736.9 109.15 741.41 105.42Q745.92 101.69 745.92 93.8L745.92 93.8L745.92 84.23Q743.24 89.72 737.32 93.03Q731.41 96.34 724.08 96.34L724.08 96.34Q714.79 96.34 707.54 91.76Q700.28 87.18 696.2 78.94Q692.11 70.7 692.11 59.86L692.11 59.86Q692.11 49.01 696.2 40.77Q700.28 32.54 707.39 27.82Q714.51 23.1 723.8 23.1L723.8 23.1Q731.83 23.1 737.75 26.76Q743.66 30.42 746.48 36.48L746.48 36.48L746.48 24.79L764.08 24.79L764.08 93.38Q764.08 107.89 754.37 115.35Q744.65 122.82 728.59 122.82ZM728.31 82.25L728.31 82.25Q736.34 82.25 741.2 76.27Q746.06 70.28 746.06 59.72L746.06 59.72Q746.2 49.3 741.34 43.24Q736.48 37.18 728.31 37.18L728.31 37.18Q720 37.18 715.42 43.31Q710.85 49.44 710.85 59.72L710.85 59.72Q710.85 70 715.56 76.13Q720.28 82.25 728.31 82.25ZM813.24 101.69L813.24 101.69Q801.97 101.69 793.66 96.83Q785.35 91.97 780.85 83.1Q776.34 74.23 776.34 62.39L776.34 62.39Q776.34 50.56 780.85 41.69Q785.35 32.82 793.59 27.96Q801.83 23.1 812.82 23.1L812.82 23.1Q823.52 23.1 831.55 27.89Q839.58 32.68 844.01 41.69Q848.45 50.7 848.45 63.38L848.45 63.38L848.45 67.46L795.07 67.46Q795.49 77.32 800.42 82.32Q805.35 87.32 813.38 87.32L813.38 87.32Q825.63 87.32 829.01 76.9L829.01 76.9L847.46 78.03Q844.37 89.01 835.28 95.35Q826.2 101.69 813.24 101.69ZM795.07 55.35L795.07 55.35L829.86 55.35Q829.15 46.2 824.58 41.76Q820 37.32 812.82 37.32L812.82 37.32Q805.49 37.32 800.85 41.97Q796.2 46.62 795.07 55.35Z";

/** For light backgrounds. */
const LIGHT: Palette = {
  front: "#071525",
  side: ["#1d3a5f", "#7f9cc0"],
  armFront: "#d5151b",
  armSide: ["#6d0a0e", "#f0686c"],
};
/** For dark backgrounds. */
const DARK: Palette = {
  front: "#ffffff",
  side: ["#52698a", "#c3d0e0"],
  armFront: "#ff5a5f",
  armSide: ["#8f1d22", "#ff9a9d"],
};

const LETTERS = 11;
const WAVE_MS = 2600;
const STAGGER_MS = 120;
const WAVE_END_MS = WAVE_MS + STAGGER_MS * LETTERS;
const REST_MS = 12_000;
/** How far the letters turn, in radians. They stay readable throughout. */
const OPENING_TURN = 0.7;
const RESTING_TURN = 0.42;
const HOVER_TURN = 0.75;
/** How far the red part leaves the T, where 1 is a full letter away. */
const ARM_TRAVEL = 0.5;
/** Lower values follow the pointer more slowly. */
const FOLLOW = 0.07;
/** Room around the logo for letters that turn towards the viewer. */
const MARGIN = 40;

/** Whether a computed colour, such as "rgb(255, 255, 255)", is a light one. */
const isLight = (colour: string) => {
  const parts = colour.match(/[\d.]+/g)?.map(Number) ?? [];
  return parts.slice(0, 3).reduce((sum, part) => sum + part, 0) > 382;
};

const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * x * (x * (6 * x - 15) + 10);
};

/**
 * The Technoledge logo. Its letters sway in 3D when the page opens, every few
 * seconds, and under the pointer, while the red part leaves the T and locks
 * back in. Between moves, and with reduced motion, this is the flat logo.
 * It follows the theme. Use `onDark` where the background is always dark.
 */
export default function Wordmark({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const span = root.current;
    const canvas = span?.querySelector("canvas");
    const flat = span?.querySelector("svg");
    const context = canvas?.getContext("2d");
    if (
      !span ||
      !canvas ||
      !flat ||
      !context ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const stop = new AbortController();
    const { signal } = stop;
    const [left, top, width, height] = VIEW_BOX.split(" ").map(Number);
    const hover = Array.from({ length: LETTERS }, () => 0);
    let pointer: { x: number; y: number } | undefined;
    let nod = 0;
    let waveStart: number | undefined;
    let strength = OPENING_TURN;
    let visible = false;
    let frame = 0;
    let timer = 0;

    const start = async () => {
      const { readLogo, drawSolid } = await import("@/lib/logo3d");
      if (signal.aborted) return;
      const solids = readLogo(ARM, NAME);

      const show = (moving: boolean) => {
        canvas.style.visibility = moving ? "visible" : "hidden";
        flat.style.opacity = moving ? "0" : "1";
      };
      const wake = () => {
        if (!frame && visible) frame = requestAnimationFrame(tick);
      };
      const wave = (turn: number) => {
        window.clearTimeout(timer);
        strength = turn;
        waveStart = performance.now();
        wake();
      };

      const tick = (now: number) => {
        frame = 0;
        if (!visible) return show(false);
        const time = waveStart === undefined ? WAVE_END_MS : now - waveStart;
        const waving = time < WAVE_END_MS;
        nod += ((pointer ? -pointer.y * 0.35 : 0) - nod) * FOLLOW;
        let moving = waving || Math.abs(nod) > 0.004;

        const ratio = window.devicePixelRatio || 1;
        const scale = (flat.clientWidth / width) * ratio;
        const [w, h] = [width + MARGIN * 2, height + MARGIN * 2];
        const [pixelsX, pixelsY] = [
          Math.round(w * scale),
          Math.round(h * scale),
        ];
        if (canvas.width !== pixelsX || canvas.height !== pixelsY) {
          canvas.width = pixelsX;
          canvas.height = pixelsY;
        }
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.setTransform(
          scale,
          0,
          0,
          scale,
          (MARGIN - left) * scale,
          (MARGIN - top) * scale,
        );

        // Read each time, because the theme can change while it moves.
        const palette = isLight(getComputedStyle(flat).color) ? DARK : LIGHT;
        solids.forEach((solid, i) => {
          // The arm belongs to the T, the first letter.
          const letter = solid.arm ? 0 : i;
          const progress = (time - letter * STAGGER_MS) / WAVE_MS;
          let turn = 0;
          if (waving && progress > 0 && progress < 1)
            turn =
              Math.sin(progress * 2 * Math.PI) *
              Math.sin(progress * Math.PI) *
              strength;
          if (!solid.arm) {
            const near = pointer
              ? (solid.axis - pointer.x) / (width * 0.16)
              : 0;
            const target = pointer
              ? -near * Math.exp(-near * near * 0.6) * HOVER_TURN
              : 0;
            hover[letter] += (target - hover[letter]) * FOLLOW;
            if (Math.abs(hover[letter]) > 0.004) moving = true;
          }
          // Out in the first half of the wave, locked again before it ends.
          const apart =
            solid.arm && waving
              ? ARM_TRAVEL *
                smooth(time / (WAVE_END_MS * 0.4)) *
                (1 - smooth((time / WAVE_END_MS - 0.5) / 0.4))
              : 0;
          drawSolid(
            context,
            solid,
            {
              turn: turn + (solid.arm ? hover[0] : hover[letter]),
              nod,
              apart,
            },
            palette,
          );
        });

        if (moving || pointer) {
          show(true);
          wake();
          return;
        }
        show(false);
        waveStart = undefined;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => wave(RESTING_TURN), REST_MS);
      };

      span.addEventListener(
        "pointermove",
        (event) => {
          if (event.pointerType !== "mouse") return;
          const box = flat.getBoundingClientRect();
          pointer = {
            x: ((event.clientX - box.left) / box.width) * width,
            y: (event.clientY - box.top) / box.height - 0.5,
          };
          wake();
        },
        { signal },
      );
      span.addEventListener(
        "pointerleave",
        () => {
          pointer = undefined;
          wake();
        },
        { signal },
      );

      let opened = false;
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) return window.clearTimeout(timer);
        wave(opened ? RESTING_TURN : OPENING_TURN);
        opened = true;
      });
      observer.observe(span);
      signal.addEventListener("abort", () => observer.disconnect());
    };
    // The logo is complete without moving, so the page comes first.
    const begin = () => {
      timer = window.setTimeout(start, 1200);
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true, signal });

    return () => {
      stop.abort();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      flat.style.opacity = "1";
    };
  }, []);

  return (
    <span
      ref={root}
      role="img"
      aria-label="Technoledge"
      className="relative inline-flex"
    >
      <svg
        viewBox={VIEW_BOX}
        aria-hidden="true"
        className={cn(onDark ? "text-white" : "text-logo", className)}
      >
        <path
          className={onDark ? "fill-brand-red-light" : "fill-brand-red"}
          d={ARM}
        />
        <path fill="currentColor" d={NAME} />
      </svg>
      <canvas
        className={cn("pointer-events-none absolute max-w-none", className)}
        style={{
          visibility: "hidden",
          left: `${(-MARGIN / 849) * 100}%`,
          top: `${(-MARGIN / 124) * 100}%`,
          width: `${(1 + (2 * MARGIN) / 849) * 100}%`,
          height: `${(1 + (2 * MARGIN) / 124) * 100}%`,
        }}
      />
    </span>
  );
}
