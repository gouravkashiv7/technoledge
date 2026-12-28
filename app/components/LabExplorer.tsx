"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const views = [
  {
    id: "robotics",
    title: "Robotics and automation",
    text: "Robotic linkages, humanoid robots and automation devices for programming, handling and control projects.",
    alt: "Concept image: a robotic arm with a gripper above a machined fixture",
    spot: { left: 34.5, top: 33 },
  },
  {
    id: "printing",
    title: "3D printing and scanning",
    text: "Printers and scanners take student designs from a CAD model to a part they can test.",
    alt: "Concept image: an enclosed 3D printer finishing a blue impeller",
    spot: { left: 67.6, top: 44.1 },
  },
  {
    id: "electronics",
    title: "Electronics and IoT",
    text: "Sensors, development boards and test instruments for embedded systems and connected devices.",
    alt: "Concept image: an oscilloscope beside development boards on a bench",
    spot: { left: 29, top: 50.5 },
  },
  {
    id: "workstation",
    title: "Design workstations",
    text: "Advanced workstations for CAD, simulation, data analysis and virtual reality work.",
    alt: "Concept image: a monitor showing a wireframe model of a machined flange",
    spot: { left: 50.0, top: 42.5 },
  },
];

/** A concept lab with equipment that can be opened from the picture or the list. */
export default function LabExplorer() {
  const [selected, setSelected] = useState<string>();
  const view = views.find(({ id }) => id === selected);

  return (
    <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12">
      <figure className="relative lg:col-span-8">
        <div className="relative aspect-16/10 overflow-hidden rounded-panel bg-navy-900">
          <Image
            key={selected}
            src={`/images/lab/${selected ?? "overview"}.webp`}
            alt={
              view?.alt ??
              "Concept image of a laboratory with a robotic arm, electronics bench, workstation and 3D printer"
            }
            fill
            sizes="(min-width: 88rem) 890px, (min-width: 64rem) 64vw, 100vw"
            className="animate-fade object-cover"
          />
          {!view &&
            views.map(({ id, title, spot }) => (
              <button
                key={id}
                type="button"
                onClick={() => setSelected(id)}
                aria-label={`Show ${title.toLowerCase()}`}
                style={{ left: `${spot.left}%`, top: `${spot.top}%` }}
                className="absolute hidden size-11 -translate-1/2 sm:grid place-items-center rounded-full"
              >
                <span className="size-4 rounded-full border-2 border-white bg-blue-700 shadow-[0_0_0_4px_rgb(7_21_37/0.45)]" />
              </button>
            ))}
        </div>
        <figcaption className="label absolute bottom-3 left-3 rounded bg-navy-950/85 px-2 py-1 text-white">
          Concept visualisation
        </figcaption>
      </figure>
      <div className="lg:col-span-4">
        <ul>
          {views.map(({ id, title, text }) => (
            <li key={id} className="border-t border-line-dark last:border-b">
              <button
                type="button"
                aria-pressed={selected === id}
                onClick={() => setSelected(selected === id ? undefined : id)}
                className="flex min-h-14 w-full items-center gap-3 py-3 text-left text-lg font-medium text-white transition-colors duration-200 hover:text-blue-300"
              >
                <span
                  className={cn(
                    "size-2 shrink-0 rounded-full transition-colors duration-200",
                    selected === id ? "bg-blue-500" : "bg-line-dark",
                  )}
                />
                {title}
              </button>
              {selected === id && (
                <p className="animate-fade pb-5 pl-5">{text}</p>
              )}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setSelected(undefined)}
          className={cn(
            "mt-3 inline-flex min-h-11 items-center text-blue-300 underline-offset-4 hover:underline",
            !view && "invisible",
          )}
        >
          Show the whole lab
        </button>
      </div>
    </div>
  );
}
