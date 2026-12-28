"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "./MotionWrappers";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Dr. Rohit Garg",
      initials: "RG",
      role: "Director, MIT Moradabad",
      quote:
        "I was impressed with the knowledge of the faculty and staff at Technoledge. COE has helped us to improve the standard of education here at MIT.",
    },
    {
      name: "Dr. Sunil Kota",
      initials: "SK",
      role: "Chairman, RIT Berhampur",
      quote:
        "I was thoroughly impressed with the amount of activities and educational resources that are available with COE. The approach they take with each student to ensure their success is unparalleled.",
    },
    {
      name: "Priyanka Choudhary",
      initials: "PC",
      role: "Capgemini",
      quote:
        "We have worked with Technoledge team for a number of years sourcing candidates with coding skills and have an excellent working relationship.",
    },
  ];

  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-r from-accent/5 to-transparent"></div>
      <div className="container mx-auto px-4 relative z-10">
        <FadeIn>
          <h2 className="text-4xl font-display font-bold text-center text-text-primary mb-16">
            Voices of Trust
          </h2>
        </FadeIn>
        <StaggerContainer
          stagger={0.2}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="h-full group pt-8"
              >
                <Card className="h-full bg-surface/30 backdrop-blur-md rounded-3xl border-white/10 relative hover:border-accent/30 transition-all duration-500 hover:shadow-glow">
                  <div className="absolute -top-10 left-8 group-hover:scale-110 transition-transform duration-500">
                    <div className="relative">
                      <div className="absolute inset-0 bg-accent rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity"></div>
                      <div
                        aria-hidden="true"
                        className="w-20 h-20 rounded-full border-4 border-surface bg-linear-to-br from-accent to-accent-dark text-text-inverse font-display font-bold text-2xl flex items-center justify-center shadow-2xl relative z-10"
                      >
                        {t.initials}
                      </div>
                    </div>
                  </div>

                  <CardContent className="pt-16 pb-8">
                    <span className="text-6xl text-accent/10 font-serif leading-none absolute top-4 right-8 select-none">
                      &ldquo;
                    </span>
                    <p className="text-text-secondary italic mb-6 leading-relaxed relative z-10">
                      {t.quote}
                    </p>
                    <div className="h-0.5 w-12 bg-accent/20 rounded-full mb-6 group-hover:w-20 group-hover:bg-accent/40 transition-all"></div>
                    <h5 className="font-bold text-text-primary text-xl">
                      {t.name}
                    </h5>
                    <p className="text-sm text-accent font-bold tracking-wide mt-1">
                      {t.role}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
