"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import ThemeSwitcher from "./ThemeSwitcher";

const MotionLink = motion.create(Link);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const pathname = usePathname();
  const navLinks = site.pages.filter((page) => page.menu);

  // A service or blog post also highlights its parent page.
  const isCurrent = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
      className="fixed inset-x-0 z-50 top-0 glass-panel bg-white/70 dark:bg-surface-alt/70 border-b border-white/20 dark:border-slate-700/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <MotionLink
            href="/"
            className="shrink-0 flex items-center gap-1.5 sm:gap-2"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-linear-to-br from-accent to-accent-dark flex items-center justify-center shadow-glow">
              <Image
                src="/images/logo-shield.png"
                alt=""
                width={28}
                height={28}
                className="w-5 h-5 sm:w-7 sm:h-7 object-contain"
              />
            </div>
            <span className="font-display font-bold text-lg sm:text-2xl tracking-tight text-text-primary">
              Technoledge
            </span>
          </MotionLink>

          {/* Desktop nav */}
          <div className="hidden xl:flex space-x-6 items-center">
            {navLinks.map((item, i) => (
              <MotionLink
                key={item.label}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ y: -2, color: "var(--accent)" }}
                className="text-slate-600 dark:text-slate-300 aria-[current=page]:text-accent! font-medium transition"
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
              >
                {item.label}
              </MotionLink>
            ))}
            <Button
              asChild
              size="lg"
              className="rounded-full bg-accent hover:bg-accent-dark text-text-inverse font-bold shadow-glow border-none group px-8"
            >
              <Link href="/contact">Get Started</Link>
            </Button>
            <ThemeSwitcher />
          </div>

          {/* Mobile: theme switcher + hamburger */}
          <div className="flex xl:hidden items-center gap-2 sm:gap-3 shrink-0">
            <ThemeSwitcher />
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-surface-alt transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <motion.span
                animate={
                  mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }
                }
                className="block w-5 h-0.5 bg-slate-700 dark:bg-slate-200 origin-center"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-0.5 bg-slate-700 dark:bg-slate-200"
              />
              <motion.span
                animate={
                  mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
                }
                className="block w-5 h-0.5 bg-slate-700 dark:bg-slate-200 origin-center"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Progress Bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent origin-left"
        style={{ scaleX }}
      />

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="xl:hidden overflow-hidden bg-white/95 dark:bg-surface-alt/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((item, i) => (
                <MotionLink
                  key={item.label}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.08 }}
                  className="block text-lg font-medium text-slate-700 dark:text-slate-200 aria-[current=page]:text-accent! hover:text-accent transition-colors py-2 border-b border-slate-100 dark:border-white/10"
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </MotionLink>
              ))}
              <Button
                asChild
                size="lg"
                className="w-full h-14 bg-accent hover:bg-accent-dark text-text-inverse font-bold rounded-full shadow-glow"
              >
                <Link href="/contact" onClick={() => setMobileOpen(false)}>
                  Get Started
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
