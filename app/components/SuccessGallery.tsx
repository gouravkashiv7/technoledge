"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { FadeIn } from "./MotionWrappers";

export default function SuccessGallery() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const items = [
    {
      image: "rit-campus-drive",
      tag: "Placement",
      tagColor: "text-accent",
      title: "Campus Drive at RIT, Berhampur",
      desc: "More than 600 students met 8 companies in April 2022.",
      extra: "",
    },
    {
      image: "mit-ipr-awareness",
      tag: "Workshop",
      tagColor: "text-blue-500",
      title: "IPR Awareness at MIT, Moradabad",
      desc: "500 students attended the intellectual property programme in January 2022.",
      extra: "mt-12",
    },
    {
      image: "car-assembly-training",
      tag: "Training",
      tagColor: "text-purple-500",
      title: "Car Assembly at MIT, Aurangabad",
      desc: "80+ students joined a 15-day short-term training programme in 2019.",
      extra: "",
    },
    {
      image: "solar-training",
      tag: "Training",
      tagColor: "text-orange-500",
      title: "Solar Installation at CU Shah University",
      desc: "Practical solar installation training in Gujarat, October 2019.",
      extra: "mt-12",
    },
    {
      image: "bihar-rozgaar-mela",
      tag: "Event",
      tagColor: "text-pink-500",
      title: "Bihar Rozgaar Mela, Patna",
      desc: "Almost 3,500 young people took part in the January 2018 job fair.",
      extra: "",
    },
  ];

  return (
    <section className="py-24 bg-primary overflow-hidden" id="gallery">
      <FadeIn className="container mx-auto px-4 mb-12">
        <h2 className="text-4xl font-display font-bold text-text-primary text-center">
          Success Gallery
        </h2>
      </FadeIn>
      <FadeIn>
        <div
          ref={carouselRef}
          className="relative w-full overflow-hidden pb-8 mask-linear-fade cursor-grab active:cursor-grabbing"
        >
          <motion.div
            drag="x"
            dragConstraints={carouselRef}
            dragElastic={0.1}
            className="flex gap-6 w-max px-4 md:animate-float"
            style={{ animationDuration: "20s" }}
          >
            {items.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -10, rotateZ: 1 }}
                whileTap={{ scale: 0.95 }}
                className={`w-72 md:w-80 shrink-0 ${item.extra}`}
              >
                <Card className="h-full glass-card border-none overflow-hidden rounded-2xl p-2 bg-surface/30 backdrop-blur-md">
                  <div className="relative aspect-video overflow-hidden rounded-xl">
                    <Image
                      src={`/images/events/${item.image}.webp`}
                      alt=""
                      fill
                      sizes="320px"
                      draggable={false}
                      className="object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  <CardHeader className="p-4 pb-2">
                    <Badge
                      variant="secondary"
                      className={`${item.tagColor} bg-accent/10 border-none w-fit text-[10px] tracking-widest uppercase`}
                    >
                      {item.tag}
                    </Badge>
                    <h4 className="text-lg font-bold text-text-primary mt-2">
                      {item.title}
                    </h4>
                  </CardHeader>
                  <CardContent className="px-4 pb-6">
                    <p className="text-xs text-text-muted leading-relaxed">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </FadeIn>
      <p className="text-center mt-8">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 font-bold text-accent-dark hover:underline"
        >
          View the full gallery
        </Link>
      </p>
    </section>
  );
}
