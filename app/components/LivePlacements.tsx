"use client";

import { FadeIn, SlideIn } from "./MotionWrappers";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function LivePlacements() {
  const placements = [
    { year: "2022", name: "Campus drive", place: "RIT, Berhampur" },
    { year: "2018", name: "Placement drive", place: "KIPM, Gorakhpur" },
    { year: "2018", name: "Rozgaar Mela", place: "Patna, Bihar" },
  ];

  return (
    <section className="py-12 bg-surface-alt border-y border-slate-200 dark:border-white/10 relative overflow-hidden">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
        <SlideIn from="left" className="md:w-1/4">
          <h3 className="text-2xl font-bold text-text-primary flex items-center gap-2">
            Placement Drives
          </h3>
          <p className="text-sm text-text-muted">
            Campus and public hiring events
          </p>
        </SlideIn>
        <FadeIn className="w-full md:w-3/4 h-16 relative overflow-hidden mask-linear-fade">
          <motion.div
            animate={{ y: [0, -80, -160, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col gap-4"
          >
            {[...placements, ...placements].map((p, i) => (
              <div
                key={`${p.name}-${i}`}
                className="h-16 flex items-center gap-2 sm:gap-4 text-sm sm:text-base whitespace-nowrap bg-surface/40 backdrop-blur-sm p-3 rounded-xl border border-white/5 mx-2"
              >
                <Badge className="bg-accent text-text-inverse border-none font-bold">
                  {p.year}
                </Badge>
                <span className="text-text-primary font-medium">{p.name}</span>
                <span className="text-text-muted text-sm hidden sm:inline">
                  at
                </span>
                <span className="font-bold text-accent">{p.place}</span>
              </div>
            ))}
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}
