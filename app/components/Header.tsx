"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { type NavItem, navigation, site } from "@/lib/site";
import { Chevron, CloseIcon, MenuIcon, PhoneIcon } from "./Icons";
import ThemeSwitch from "./ThemeSwitch";
import Wordmark from "./Wordmark";

/** The line under an item marks the current page, and the one being pointed at. */
const barLink =
  "relative inline-flex h-18 cursor-pointer items-center gap-1 whitespace-nowrap px-2.5 text-sm font-medium text-heading transition-colors duration-200 after:absolute after:inset-x-2.5 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-link focus-visible:-outline-offset-4 after:transition-transform after:duration-200 hover:text-link hover:after:scale-x-100 aria-expanded:text-link aria-expanded:after:scale-x-100 data-current:text-link data-current:after:scale-x-100 xl:px-3 xl:text-[0.9375rem] xl:after:inset-x-3";

const pagePath = (href: string) => href.split("#")[0];
const panelId = ({ label }: NavItem) => `menu-${label.toLowerCase()}`;

/** As wide as the page: what the menu is for, its links, and a campus photo. */
function Panel({
  item,
  open,
  pathname,
  onChoose,
}: {
  item: NavItem;
  open: boolean;
  pathname: string;
  onChoose: () => void;
}) {
  return (
    <div
      id={panelId(item)}
      hidden={!open}
      className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] animate-drop overflow-y-auto border-b border-line bg-raised shadow-menu"
    >
      <div className="shell grid grid-cols-12 gap-8 py-10">
        <div className="col-span-3">
          <p className="font-display text-sub font-semibold tracking-[-0.025em] text-heading">
            {item.label}
          </p>
          <p className="mt-2 max-w-60 text-[0.9375rem]">{item.note}</p>
        </div>
        <ul className="col-span-6 grid grid-cols-2 content-start gap-x-4 gap-y-1">
          {item.children?.map((child) => (
            <li key={child.label}>
              <Link
                href={child.href}
                aria-current={pathname === child.href ? "page" : undefined}
                onClick={onChoose}
                className="group block rounded-control px-4 py-3 transition-colors duration-200 hover:bg-selected"
              >
                <span className="block font-medium text-heading group-hover:text-link group-aria-[current=page]:text-link">
                  {child.label}
                </span>
                <span className="block text-sm text-body">{child.note}</span>
              </Link>
            </li>
          ))}
        </ul>
        {item.photo && (
          <figure className="col-span-3">
            <Image
              src={item.photo.src}
              alt={item.photo.alt}
              width={600}
              height={400}
              sizes="20rem"
              className="aspect-3/2 w-full rounded-panel object-cover"
            />
            <figcaption className="mt-3 text-sm">
              {item.photo.caption}
            </figcaption>
          </figure>
        )}
      </div>
    </div>
  );
}

/** The menu on wide screens. Only one panel is open at a time. */
function Bar({ current, pathname }: { current?: NavItem; pathname: string }) {
  const [open, setOpen] = useState<NavItem>();
  const root = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = (item?: NavItem) => {
    clearTimeout(timer.current);
    setOpen(item);
  };
  // A short wait, so a mouse that only passes by opens nothing.
  const point = (item?: NavItem) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(item), 120);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(undefined);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  return (
    <nav
      ref={root}
      aria-label="Main"
      className="hidden nav:block"
      onPointerLeave={point()}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        root.current
          ?.querySelector<HTMLElement>("button[aria-expanded=true]")
          ?.focus();
        show();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) show();
      }}
    >
      <ul className="flex">
        {navigation.map((item) => (
          <li key={item.label} onPointerEnter={point(item.children && item)}>
            {item.children ? (
              <>
                <button
                  type="button"
                  aria-expanded={item === open}
                  aria-controls={panelId(item)}
                  data-current={item === current || undefined}
                  // A mouse may already have opened the panel by pointing.
                  onClick={(event) =>
                    show(event.detail === 0 && item === open ? undefined : item)
                  }
                  className={barLink}
                >
                  {item.label}
                  <Chevron
                    className={`transition-transform duration-200 ${item === open ? "rotate-180" : ""}`}
                  />
                </button>
                <Panel
                  item={item}
                  open={item === open}
                  pathname={pathname}
                  onChoose={() => show()}
                />
              </>
            ) : (
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                data-current={item === current || undefined}
                className={barLink}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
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
    // The blur is on a layer of its own: on the header it would trap the phone
    // menu, which has to cover the screen.
    <header className="sticky top-0 z-50 border-b border-line before:absolute before:inset-0 before:-z-10 before:bg-page/92 before:backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-control focus:bg-raised focus:px-4 focus:py-2 focus:text-heading"
      >
        Skip to main content
      </a>
      <div className="shell flex h-18 items-center gap-2">
        <Link
          href="/"
          aria-label={`${site.name} home`}
          onClick={() => setMobileOpen(false)}
          className="mr-auto flex h-11 shrink-0 items-center text-heading nav:mr-4 xl:mr-8"
        >
          <Wordmark className="h-[1.625rem] w-auto translate-y-[2px]" />
        </Link>

        <Bar current={current} pathname={pathname} />

        <a
          href={site.phone.href}
          className="ml-auto hidden h-11 items-center gap-2 whitespace-nowrap rounded-control px-3 text-[0.9375rem] font-medium text-heading tabular-nums transition-colors duration-200 hover:text-link min-[88rem]:inline-flex"
        >
          <PhoneIcon />
          {site.phone.label}
        </a>
        <div className="flex items-center gap-2 nav:max-[88rem]:ml-auto">
          <ThemeSwitch />
          <Button asChild size="compact" className="max-sm:hidden">
            <Link href="/contact" onClick={() => setMobileOpen(false)}>
              Contact us
            </Link>
          </Button>
        </div>

        <button
          ref={toggle}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="-mr-2.5 grid size-11 shrink-0 cursor-pointer place-items-center rounded-control text-heading nav:hidden"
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
                <details
                  name="mobile-menu"
                  open={item === current}
                  className="group"
                >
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
                          className="group/link block rounded-control py-2"
                        >
                          <span className="block font-medium text-heading group-aria-[current=page]/link:text-link">
                            {child.label}
                          </span>
                          <span className="block text-sm">{child.note}</span>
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
        <div className="mt-8 grid gap-3 min-[26rem]:grid-cols-2">
          <Button asChild>
            <Link href="/contact" onClick={() => setMobileOpen(false)}>
              Contact us
            </Link>
          </Button>
          <a
            href={site.phone.href}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-control border border-control px-4 text-[0.9375rem] font-medium text-heading tabular-nums"
          >
            <PhoneIcon />
            {site.phone.label}
          </a>
        </div>
      </nav>
    </header>
  );
}
