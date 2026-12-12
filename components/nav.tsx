"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "@/components/logo";
import { NAV_LINKS, SITE, bookingLinkProps } from "@/lib/site";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto max-w-6xl rounded-[1.75rem] border transition-[background-color,border-color,box-shadow] duration-500 sm:rounded-[2rem] ${
          menuOpen
            ? "border-tan/20 bg-cream shadow-[0_20px_50px_-20px_rgba(42,52,42,0.45)]"
            : scrolled
              ? "border-tan/20 bg-cream/85 shadow-[0_10px_40px_-18px_rgba(42,52,42,0.35)] backdrop-blur-md"
              : "border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Main"
          className="flex h-14 items-center justify-between gap-4 pl-3 pr-2 sm:h-16 sm:pl-5 sm:pr-3"
        >
          <a href="#top" aria-label={`${SITE.name} home`} className="shrink-0">
            <Logo />
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-[0.9375rem] font-medium text-body transition-colors hover:text-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <a {...bookingLinkProps} className="btn btn-primary btn-sm">
              <span>
                Book<span className="hidden sm:inline"> a session</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>

            <button
              type="button"
              className="grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-cream-deep/60 lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          hidden={!menuOpen}
          className="border-t border-tan/15 px-5 pb-5 pt-2 lg:hidden"
        >
          <ul>
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href} className="border-b border-tan/15 last:border-b-0">
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-2xl text-ink"
                >
                  {label}
                  <ArrowUpRight aria-hidden="true" className="size-5 text-tan" />
                </a>
              </li>
            ))}
          </ul>
          <p className="pt-4 text-sm text-body">
            In-home footzoning · {SITE.location}
          </p>
        </div>
      </div>
    </header>
  );
}
