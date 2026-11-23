"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { telHref, smsHref } from "@/lib/contact";
import { Logo } from "./Logo";
import { CloseIcon, MenuIcon, MessageIcon, PhoneIcon } from "./Icons";

const nav = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services & Prices" },
  { href: "/contact/", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href.replace(/\/$/, ""));
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open
          ? "border-taupe/40 bg-cream/95 shadow-[0_1px_12px_rgba(58,45,36,0.06)] backdrop-blur"
          : "border-transparent bg-cream"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="shrink-0 rounded-sm py-2" aria-label="Swan Salon & Skin, home">
          <Logo size={1.75} />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`eyebrow border-b py-1 transition-colors ${
                      active
                        ? "border-gold text-espresso"
                        : "border-transparent text-espresso-soft hover:border-gold-light hover:text-espresso"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-espresso px-4 text-xs font-medium tracking-[0.18em] text-cream uppercase transition-colors hover:bg-cognac-deep sm:px-5"
          >
            <PhoneIcon className="h-4 w-4 text-gold-light" />
            <span>
              Call<span className="hidden sm:inline"> to Book</span>
            </span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-taupe/70 text-espresso md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" ref={panelRef} hidden={!open} className="border-t border-taupe/40 bg-cream md:hidden">
        <nav aria-label="Mobile">
          <ul className="mx-auto max-w-6xl px-5 py-4">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center justify-between border-b border-taupe/30 font-display text-2xl text-espresso"
                  >
                    {item.label}
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mx-auto flex max-w-6xl gap-3 px-5 pb-6">
            <a
              href={telHref}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-espresso text-sm font-medium tracking-[0.18em] text-cream uppercase"
            >
              <PhoneIcon className="h-4 w-4 text-gold-light" />
              Call
            </a>
            <a
              href={smsHref}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-gold text-sm font-medium tracking-[0.18em] text-espresso uppercase"
            >
              <MessageIcon className="h-4 w-4 text-gold" />
              Text
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
