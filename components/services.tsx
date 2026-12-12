import { ArrowUpRight, Check, Clock } from "lucide-react";
import { services } from "@/lib/services";
import { bookingLinkProps } from "@/lib/site";

export default function Services() {
  return (
    <section id="services" className="bg-cream-dark py-20 sm:py-28">
      <div className="container-page">
        <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Sessions &amp; pricing</p>
            <h2 className="mt-5 text-[clamp(2.5rem,5.2vw,4.1rem)] leading-[1.02]">
              Choose your <span className="accent">session.</span>
            </h2>
          </div>
          <p className="max-w-sm">
            Every session is one-on-one and held in the comfort of your own
            home. Pick the length that suits you.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 md:mt-14 lg:grid-cols-3 lg:gap-6">
          {services.map((service) => {
            const dark = Boolean(service.featured);

            return (
              <li
                key={service.name}
                className={`reveal group flex flex-col rounded-[2rem] p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-9 ${
                  dark
                    ? "bg-forest text-cream shadow-[0_40px_80px_-40px_rgba(42,52,42,0.7)]"
                    : "border border-tan/20 bg-cream"
                }`}
              >
                <span
                  className={`self-start rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] ${
                    dark ? "bg-cream/10 text-cream" : "bg-cream-dark text-body"
                  }`}
                >
                  {service.tag}
                </span>

                <h3
                  className={`mt-8 text-[1.75rem] leading-tight ${
                    dark ? "text-cream" : "text-ink"
                  }`}
                >
                  {service.name}
                </h3>

                <p className="mt-3 flex items-end justify-between gap-4">
                  <span
                    className={`font-display text-6xl leading-none tracking-tight ${
                      dark ? "text-tan-light" : "text-ink"
                    }`}
                  >
                    {service.price}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap pb-1.5 text-sm font-medium ${
                      dark ? "text-cream/80" : "text-body"
                    }`}
                  >
                    <Clock aria-hidden="true" className="size-4" strokeWidth={1.5} />
                    {service.minutes}
                  </span>
                </p>

                <p
                  className={`mt-6 text-[0.9375rem] leading-relaxed lg:min-h-[7.75rem] ${
                    dark ? "text-cream/80" : "text-body"
                  }`}
                >
                  {service.description}
                </p>

                <ul
                  className={`mb-9 mt-7 space-y-3 border-t pt-7 text-[0.9375rem] ${
                    dark ? "border-cream/15" : "border-tan/20"
                  }`}
                >
                  {service.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-3">
                      <span
                        className={`grid size-5 shrink-0 place-items-center rounded-full ${
                          dark
                            ? "bg-cream/15 text-cream"
                            : "bg-cream-dark text-forest"
                        }`}
                      >
                        <Check aria-hidden="true" className="size-3" strokeWidth={2.5} />
                      </span>
                      {detail}
                    </li>
                  ))}
                </ul>

                <a
                  {...bookingLinkProps}
                  className={`btn mt-auto w-full ${
                    dark ? "btn-cream" : "btn-outline"
                  }`}
                  aria-label={`Book the ${service.name}, ${service.price}`}
                >
                  Book this session
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
