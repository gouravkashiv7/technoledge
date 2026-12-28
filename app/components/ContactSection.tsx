"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import type { EnquiryTopic } from "@/lib/enquiry";
import { site } from "@/lib/site";
import EnquiryForm from "./EnquiryForm";
import { FadeIn, SlideIn } from "./MotionWrappers";

export default function ContactSection({
  defaultTopic,
}: {
  defaultTopic?: EnquiryTopic;
}) {
  return (
    <section className="py-24 relative overflow-hidden bg-primary" id="contact">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-dark/20 rounded-full blur-[100px]"></div>
      <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row gap-12 items-center">
        {/* Contact info */}
        <SlideIn from="left" className="w-full md:w-1/2">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-text-primary mb-6">
            Ready to Innovate?
          </h2>
          <p className="text-lg text-text-secondary mb-8">
            Whether you are an institution looking to upgrade or a student
            seeking guidance, we are here to help. Reach out today.
          </p>
          <div className="space-y-4">
            {[
              { icon: "email", text: site.email, href: `mailto:${site.email}` },
              { icon: "phone", text: site.phone.label, href: site.phone.href },
              {
                icon: "location_on",
                text: site.address,
                href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`,
              },
            ].map((item, i) => (
              <FadeIn key={item.icon} delay={i * 0.15}>
                <motion.a
                  href={item.href}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-12 h-12 shrink-0 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-text-inverse transition-all duration-300">
                    <span className="material-icons-round">{item.icon}</span>
                  </div>
                  <span className="text-text-secondary group-hover:text-accent transition-colors duration-300">
                    {item.text}
                  </span>
                </motion.a>
              </FadeIn>
            ))}
          </div>
        </SlideIn>

        {/* Contact form */}
        <SlideIn from="right" className="w-full md:w-1/2 perspective-1000">
          <Card className="glass-card p-6 md:p-8 rounded-3xl shadow-2xl border-white/10 relative bg-surface/40 backdrop-blur-xl">
            <div className="absolute -right-4 top-10 w-2 h-20 bg-surface-alt rounded-full overflow-hidden hidden md:block">
              <div className="w-full h-1/2 bg-accent animate-pulse"></div>
            </div>
            <EnquiryForm key={defaultTopic} defaultTopic={defaultTopic} />
          </Card>
        </SlideIn>
      </div>
    </section>
  );
}
