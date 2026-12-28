"use client";

import { motion } from "framer-motion";
import { Instagram, Youtube } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/site";
import Logo from "./Logo";
import { FadeIn } from "./MotionWrappers";

export default function Footer() {
  return (
    <FadeIn>
      <footer className="bg-surface-alt text-text-muted py-12 border-t border-slate-200 dark:border-white/10">
        <div className="container mx-auto px-4">
          <nav
            aria-label="Footer"
            className="flex flex-wrap justify-center gap-x-6 gap-y-3 pb-8 mb-8 border-b border-slate-200 dark:border-white/10"
          >
            {site.pages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="transition hover:text-accent"
              >
                {page.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <Logo
                className="gap-3 justify-center md:justify-start"
                markClassName="h-16"
                wordmarkClassName="h-7"
              />
              <p className="text-text-muted text-sm mt-3 opacity-70">
                &copy; {new Date().getFullYear()} {site.legalName} All rights
                reserved.
              </p>
            </div>
            <div className="flex space-x-6">
              {[
                { label: "Privacy Policy", href: site.legal.privacy },
                { label: "Terms of Service", href: site.legal.terms },
                { label: "Support", href: "/contact" },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  whileHover={{ y: -2 }}
                  className="transition hover:text-accent"
                  href={link.href}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
            <div className="flex space-x-4 mt-4 md:mt-0">
              {[
                {
                  label: "Technoledge on Facebook",
                  href: site.social.facebook,
                  icon: (
                    <svg
                      aria-hidden="true"
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.791-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  ),
                },
                {
                  label: "Technoledge on Twitter",
                  href: site.social.twitter,
                  icon: (
                    <svg
                      aria-hidden="true"
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                    </svg>
                  ),
                },
                {
                  label: "Technoledge on LinkedIn",
                  href: site.social.linkedin,
                  icon: (
                    <svg
                      aria-hidden="true"
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  ),
                },
                {
                  label: "Technoledge on Instagram",
                  href: site.social.instagram,
                  icon: <Instagram aria-hidden="true" className="w-5 h-5" />,
                },
                {
                  label: "Technoledge on YouTube",
                  href: site.social.youtube,
                  icon: <Youtube aria-hidden="true" className="w-5 h-5" />,
                },
              ].map((item) => (
                <motion.a
                  key={item.label}
                  aria-label={item.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    scale: 1.15,
                    backgroundColor: "var(--accent)",
                    color: "white",
                    borderColor: "var(--accent)",
                  }}
                  className="w-11 h-11 rounded-xl bg-surface/50 text-text-muted border border-white/10 flex items-center justify-center transition-all duration-300 hover:shadow-glow"
                  href={item.href}
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </FadeIn>
  );
}
