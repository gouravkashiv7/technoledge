"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { type NavItem, navigation, site } from "@/lib/site";
import { Chevron, CloseIcon, MenuIcon } from "./Icons";
import { ThemeMenu, ThemeRow } from "./ThemePicker";
import Wordmark from "./Wordmark";

const barLink =
  "inline-flex h-11 items-center gap-1 whitespace-nowrap rounded-control px-2 text-sm font-medium text-heading xl:px-2.5 xl:text-[0.9375rem] transition-colors duration-200 hover:text-link aria-[current=page]:text-link";

const pagePath = (href: string) => href.split("#")[0];

function DropDown({
  item,
  active,
  pathname,
}: {
  item: NavItem;
  active: boolean;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const panelId = `menu-${item.label.toLowerCase()}`;

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  return (
    <li
      ref={root}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        root.current?.querySelector("button")?.focus();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        // A mouse has already opened the panel by hovering.
        onClick={(e) => setOpen(e.detail > 0 ? true : !open)}
        className={`${barLink} ${active ? "text-link" : ""}`}
      >
        {item.label}
        <Chevron
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute left-0 top-full w-80 pt-2 animate-fade"
      >
        <ul className="rounded-panel border border-line bg-raised p-2 shadow-menu">
          {item.children?.map((child) => (
            <li key={child.label}>
              <Link
                href={child.href}
                aria-current={pathname === child.href ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="block rounded-control px-3 py-2.5 transition-colors duration-200 hover:bg-surface"
              >
                <span className="block text-[0.9375rem] font-medium text-heading in-aria-[current=page]:text-link">
                  {child.label}
                </span>
                <span className="block text-sm text-body">{child.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Also closes the menu after the browser's back and forward buttons.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  const isActive = ({ href, children }: NavItem) =>
    [href, ...(children ?? []).map((child) => pagePath(child.href))].some(
      (path) => pathname === path || pathname.startsWith(`${path}/`),
    );
  // Some pages appear in two menus. Then the last one is marked.
  const current =
    navigation.find((item) => pathname === item.href && !item.children) ??
    navigation.findLast(isActive);

  useEffect(() => {
    if (!mobileOpen) return;
    const wide = window.matchMedia("(min-width: 72rem)");
    const close = () => setMobileOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    // Nothing behind the open menu can be scrolled or reached with Tab.
    const behind = [...document.body.children].filter(
      (element) => !element.contains(toggle.current),
    );
    for (const element of behind) element.toggleAttribute("inert", true);
    document.body.style.overflow = "hidden";
    wide.addEventListener("change", close);
    document.addEventListener("keydown", onKey);
    return () => {
      for (const element of behind) element.toggleAttribute("inert", false);
      document.body.style.overflow = "";
      wide.removeEventListener("change", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-control focus:bg-raised focus:px-4 focus:py-2 focus:text-heading"
      >
        Skip to main content
      </a>
      <div className="shell flex h-18 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${site.name} home`}
          onClick={() => setMobileOpen(false)}
          className="flex h-11 shrink-0 items-center text-heading"
        >
          <Wordmark className="h-[1.625rem] w-auto translate-y-[2px]" />
        </Link>

        <nav aria-label="Main" className="hidden nav:block">
          <ul className="flex items-center xl:gap-1.5 2xl:gap-3">
            {navigation.map((item) =>
              item.children ? (
                <DropDown
                  key={item.label}
                  item={item}
                  active={item === current}
                  pathname={pathname}
                />
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={barLink}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 nav:flex xl:gap-3">
          <ThemeMenu />
          <Button asChild size="compact">
            <Link href="/contact">Contact us</Link>
          </Button>
        </div>

        <Button
          asChild
          size="compact"
          className="ml-auto max-sm:hidden nav:hidden"
        >
          <Link href="/contact" onClick={() => setMobileOpen(false)}>
            Contact us
          </Link>
        </Button>

        <button
          ref={toggle}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="-mr-2.5 grid size-11 place-items-center rounded-control text-heading nav:hidden"
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!mobileOpen}
        className="shell fixed inset-x-0 bottom-0 top-18 animate-fade overflow-y-auto bg-page pb-10 nav:hidden"
      >
        <ul>
          {navigation.map((item) => (
            <li key={item.label} className="border-b border-line">
              {item.children ? (
                <details name="mobile-menu" className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-display text-xl font-medium text-heading [&::-webkit-details-marker]:hidden">
                    {item.label}
                    <Chevron className="transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <ul className="pb-4">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={
                            pathname === child.href ? "page" : undefined
                          }
                          className="flex min-h-11 items-center aria-[current=page]:font-medium aria-[current=page]:text-link"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex min-h-14 items-center font-display text-xl font-medium text-heading aria-[current=page]:text-link"
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <Button asChild className="mt-8 w-full">
          <Link href="/contact" onClick={() => setMobileOpen(false)}>
            Contact us
          </Link>
        </Button>
        <div className="mt-8">
          <p aria-hidden="true" className="mb-2 text-sm font-medium">
            Colour theme
          </p>
          <ThemeRow />
        </div>
        <p className="mt-4">
          <a
            href={site.phone.href}
            className="inline-flex min-h-11 items-center"
          >
            {site.phone.label}
          </a>
        </p>
      </nav>
    </header>
  );
}
