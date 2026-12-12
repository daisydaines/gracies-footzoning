"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { bookingLinkProps } from "@/lib/site";

/** Sticky booking bar for small screens. Appears once the hero CTA has scrolled away. */
export default function MobileBookBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-all duration-300 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="flex items-center justify-between gap-3 rounded-full border border-tan/20 bg-cream/90 py-2 pl-5 pr-2 shadow-[0_10px_40px_-12px_rgba(42,52,42,0.45)] backdrop-blur-md">
        <p className="text-sm leading-tight text-body">
          <span className="block font-medium text-ink">Sessions from $19</span>
          20, 30 or 60 minutes
        </p>
        <a {...bookingLinkProps} className="btn btn-primary btn-sm">
          Book
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </div>
  );
}
