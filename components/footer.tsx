import { ArrowUpRight } from "lucide-react";
import Logo from "@/components/logo";
import { NAV_LINKS, SITE, bookingLinkProps } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-forest-deep pb-24 text-cream md:pb-0">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <a href="#top" aria-label={`${SITE.name} home`} className="inline-block">
            <Logo tone="light" />
          </a>
          <p
            className="mt-6 max-w-xs font-display text-2xl leading-snug text-cream"
          >
            Care for the soul, starting at the{" "}
            <span className="accent-on-dark">sole.</span>
          </p>
          <p className="mt-4 text-sm text-cream/75">
            In-home footzoning · {SITE.location}
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-cream/70">
            Explore
          </h2>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-cream/85 transition-colors hover:text-cream"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-cream/70">
            Connect
          </h2>
          <ul className="mt-5 space-y-3">
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="text-cream/85 transition-colors hover:text-cream"
              >
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-cream/85 transition-colors hover:text-cream"
              >
                Instagram
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </li>
          </ul>
          <a {...bookingLinkProps} className="btn btn-cream btn-sm mt-7">
            Book a session
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-cream/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="max-w-xl md:text-right">
            Footzoning is a complementary wellness practice and is not a
            substitute for medical care.
          </p>
        </div>
      </div>
    </footer>
  );
}
