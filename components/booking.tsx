import { ArrowUpRight } from "lucide-react";
import { SITE, bookingLinkProps } from "@/lib/site";

export default function Booking() {
  return (
    <section id="book" className="bg-cream px-3 py-16 sm:px-5 sm:py-24">
      <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-sage-mid px-6 py-16 text-center text-cream sm:px-12 sm:py-24">
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none absolute left-1/2 top-1/2 size-[46rem] -translate-x-1/2 -translate-y-1/2 text-cream/10"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="300" cy="300" r="299" />
          <circle cx="300" cy="300" r="225" />
          <circle cx="300" cy="300" r="150" />
        </svg>

        <div className="relative mx-auto flex max-w-2xl flex-col items-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream">
            Ready to begin?
          </p>

          <h2 className="mt-6 text-[clamp(2.75rem,6.6vw,5rem)] leading-[1] text-cream">
            Your first step toward
            <br />
            <span className="italic">feeling whole.</span>
          </h2>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream">
            Sessions are held in the comfort of your own home. Choose a time
            that works for you and Gracie will take care of the rest.
          </p>

          <a {...bookingLinkProps} className="btn btn-cream mt-10">
            Schedule a session
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>

          <p className="mt-6 text-sm text-cream">
            Prefer to ask first?{" "}
            <a href={`mailto:${SITE.email}`} className="link-underline font-medium">
              {SITE.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
