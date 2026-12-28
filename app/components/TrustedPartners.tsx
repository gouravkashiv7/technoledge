"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FadeIn } from "./MotionWrappers";

export default function TrustedPartners() {
  const partners = [
    { name: "Accenture", file: "accenture" },
    { name: "Barclays", file: "barclays" },
    { name: "Capgemini", file: "capgemini" },
    { name: "Genpact", file: "genpact" },
    { name: "Godrej", file: "godrej" },
    { name: "HCL", file: "hcl" },
    { name: "ACC", file: "acc" },
    { name: "Power Grid", file: "powergrid" },
    { name: "Allegiant", file: "allegiant" },
    { name: "Maxar Technologies", file: "maxar" },
    { name: "Maxwell Technologies", file: "maxwell" },
    { name: "Cvent", file: "cvent" },
    { name: "Serco", file: "serco" },
    { name: "Abjayon", file: "abjayon" },
    { name: "FuGenX", file: "fugenx" },
    { name: "Storemaven", file: "storemaven" },
    { name: "Orpins", file: "orpins" },
    { name: "RiskLogic", file: "risklogic" },
    { name: "Qualix", file: "qualix" },
  ];

  return (
    <section className="py-16 bg-surface-alt">
      <FadeIn className="container mx-auto px-4 mb-8 text-center">
        <p className="text-sm font-bold text-text-muted uppercase tracking-widest">
          Organisations We&apos;ve Worked With
        </p>
      </FadeIn>
      <FadeIn>
        <div className="relative w-full overflow-hidden mask-linear-fade">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 45, repeat: Infinity }}
            className="flex *:mr-6 w-max items-center"
          >
            {[...partners, ...partners].map(({ name, file }, i) => (
              <div
                key={`${name}-${i < partners.length}`}
                aria-hidden={i >= partners.length}
                className="relative w-40 h-24 shrink-0 rounded-2xl bg-white border border-accent/10"
              >
                <Image
                  src={`/images/clients/${file}.webp`}
                  alt={name}
                  fill
                  sizes="160px"
                  className="object-contain p-4"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </FadeIn>
    </section>
  );
}
