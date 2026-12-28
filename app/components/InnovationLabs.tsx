"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { FadeIn } from "./MotionWrappers";

export default function InnovationLabs() {
  const labs = [
    {
      title: "IEC Group of Institutions",
      image: "iec-lab-opening",
      place: "Greater Noida",
      date: "September 2022",
      extra: "",
    },
    {
      title: "VITAM",
      image: "vitam-lab-opening",
      place: "Odisha",
      date: "March 2022",
      extra: "mt-12",
    },
    {
      title: "RIT",
      image: "rit-lab-opening",
      place: "Berhampur, Odisha",
      date: "December 2021",
      extra: "",
    },
    {
      title: "NGF College of Engineering",
      image: "ngf-lab-opening",
      place: "Palwal, Haryana",
      date: "April 2021",
      extra: "mt-12",
    },
    {
      title: "SR Group of Institutions",
      image: "srgi-lab-opening",
      place: "Lucknow",
      date: "March 2021",
      extra: "",
    },
    {
      title: "BNCET",
      image: "bncet-lab-opening",
      place: "Lucknow",
      date: "March 2021",
      extra: "mt-12",
    },
  ];

  return (
    <section className="py-24 bg-primary overflow-hidden">
      <FadeIn className="container mx-auto px-4 mb-12">
        <h2 className="text-4xl font-display font-bold text-center text-text-primary">
          Centre of Excellence Inaugurations
        </h2>
      </FadeIn>
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex *:mr-8 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          {/* Duplicate the array for seamless loop */}
          {[...labs, ...labs].map((lab, i) => (
            <motion.div
              key={`${lab.title}-${i}`}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`w-80 h-96 shrink-0 ${lab.extra}`}
            >
              <Card className="h-full bg-surface/40 backdrop-blur-md rounded-2xl border-white/10 overflow-hidden relative group p-2">
                <div className="w-full h-full bg-slate-200 dark:bg-slate-800 rounded-xl overflow-hidden relative">
                  <Image
                    src={`/images/events/${lab.image}.webp`}
                    alt=""
                    fill
                    sizes="320px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h4 className="text-white font-bold text-xl group-hover:text-accent transition-colors">
                      {lab.title}
                    </h4>
                    <p className="text-white/80 text-sm mt-1">
                      {lab.place} &middot; {lab.date}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
