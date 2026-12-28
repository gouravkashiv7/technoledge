"use client";

import { useEffect, useRef } from "react";

const FRAMES = 25;
/** The frame that matches the still image underneath. */
const REST = 20;
const INTRO_MS = 4800;

/**
 * Plays a rendered camera move over the hero image: once on arrival, then in
 * response to the pointer and scrolling. The still image stays in place on
 * phones, with reduced motion or data saving, and until every frame is ready.
 */
export default function HeroScene({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    const suitable = window.matchMedia(
      "(min-width: 64rem) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const { connection } = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (!canvas || !context || !suitable.matches || connection?.saveData)
      return;

    const stop = new AbortController();
    const { signal } = stop;
    let images: ImageBitmap[] = [];
    let raf = 0;
    let visible = true;
    let introStart: number | undefined;
    let position = REST;
    let pointer = REST;
    let last = -1;

    const draw = (value: number) => {
      const index = Math.min(Math.floor(value), FRAMES - 1);
      const mix = value - index;
      context.globalAlpha = 1;
      context.drawImage(images[index], 0, 0, canvas.width, canvas.height);
      if (mix > 0.02 && index + 1 < FRAMES) {
        context.globalAlpha = mix;
        context.drawImage(images[index + 1], 0, 0, canvas.width, canvas.height);
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      introStart ??= now;
      const time = Math.min((now - introStart) / INTRO_MS, 1);
      let moving = time < 1;
      if (moving) {
        position = REST - ((REST - 1) * (1 - Math.cos(2 * Math.PI * time))) / 2;
      } else {
        const scrolled = Math.min(window.scrollY / canvas.clientHeight, 1);
        const target = Math.max(0, pointer - scrolled * 11);
        position += (target - position) * 0.07;
        moving = Math.abs(target - position) > 0.02;
      }
      if (Math.abs(position - last) > 0.01) {
        draw(position);
        last = position;
      }
      if (moving) request();
    };
    const request = () => {
      if (!raf && images.length) raf = requestAnimationFrame(tick);
    };

    const load = async () => {
      try {
        images = await Promise.all(
          Array.from({ length: FRAMES }, async (_, i) => {
            const response = await fetch(
              `/images/lab/frames/${String(i).padStart(2, "0")}.webp`,
              { signal, priority: "low" },
            );
            if (!response.ok) throw new Error(`Frame ${i} is missing`);
            return createImageBitmap(await response.blob());
          }),
        );
      } catch {
        return; // The still image is already on screen.
      }
      if (signal.aborted) return;
      canvas.width = images[0].width;
      canvas.height = images[0].height;
      draw(REST);
      canvas.style.opacity = "1";
      request();
    };

    const section = canvas.closest("section");
    section?.addEventListener(
      "pointermove",
      (event) => {
        pointer = 6 + (event.clientX / window.innerWidth) * (FRAMES - 7);
        request();
      },
      { signal },
    );
    section?.addEventListener(
      "pointerleave",
      () => {
        pointer = REST;
        request();
      },
      { signal },
    );
    window.addEventListener("scroll", request, { signal, passive: true });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) request();
    });
    observer.observe(canvas);

    // Wait until the page has finished loading and the browser is free.
    let idle = 0;
    const whenIdle = () => {
      if ("requestIdleCallback" in window)
        idle = window.requestIdleCallback(() => load(), { timeout: 3000 });
      else load();
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { signal, once: true });

    return () => {
      stop.abort();
      observer.disconnect();
      cancelAnimationFrame(raf);
      if (idle) window.cancelIdleCallback(idle);
      for (const image of images) image.close();
    };
  }, []);

  return (
    <div aria-hidden="true" className={className}>
      <canvas ref={ref} style={{ opacity: 0 }} className="size-full" />
    </div>
  );
}
