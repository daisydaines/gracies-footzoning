import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SITE, bookingLinkProps } from "@/lib/site";

const facts = [
  { value: "One-on-one", label: "Unhurried and tailored to you" },
  { value: "In your home", label: "Held in the comfort of your own space" },
  { value: "From $19", label: "20, 30 or 60 minute sessions" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Soft background wash, palette colours only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60rem 36rem at 88% 8%, rgba(216,208,198,0.85), transparent 62%), radial-gradient(40rem 28rem at -8% 92%, rgba(196,168,130,0.22), transparent 60%)",
        }}
      />

      <div className="container-page relative grid items-center gap-12 pb-16 pt-28 sm:pt-36 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-40">
        <div className="lg:col-span-7">
          <p className="eyebrow rise">
            In-home footzoning · {SITE.location}
          </p>

          <h1
            className="rise mt-6 text-[clamp(3rem,7.8vw,6.2rem)] leading-[0.95]"
            style={{ animationDelay: "0.08s" }}
          >
            Care for the soul,
            <br />
            starting at the <span className="accent">sole.</span>
          </h1>

          <p
            className="rise mt-7 max-w-xl text-lg leading-relaxed text-body"
            style={{ animationDelay: "0.16s" }}
          >
            A deeply restorative therapy that works through your body&apos;s
            energy systems, helping you heal from the inside out.
          </p>

          <div
            className="rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"
            style={{ animationDelay: "0.24s" }}
          >
            <a {...bookingLinkProps} className="btn btn-primary">
              Book a session
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href="#services"
              className="link-underline inline-flex items-center gap-2 font-medium text-forest"
            >
              See sessions &amp; pricing
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>

          <dl
            className="rise mt-12 grid max-w-xl grid-cols-1 gap-5 border-t border-tan/25 pt-7 sm:grid-cols-3 sm:gap-6"
            style={{ animationDelay: "0.32s" }}
          >
            {facts.map(({ value, label }) => (
              <div key={value} className="flex items-baseline gap-3 sm:block">
                <dt
                  className="shrink-0 font-display text-2xl leading-tight text-ink sm:text-[1.65rem]"
                >
                  {value}
                </dt>
                <dd className="text-sm leading-snug text-body sm:mt-1">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="rise relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="arch relative aspect-[4/5] overflow-hidden bg-cream-deep shadow-[0_40px_80px_-40px_rgba(42,52,42,0.45)]">
            <Image
              src="/images/home-close-up.webp"
              alt="A footzoning session in a warm, sunlit home"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 24rem, 90vw"
              className="object-cover"
            />
          </div>

          {/* Inset detail photo */}
          <div className="absolute -bottom-6 -left-3 size-28 overflow-hidden rounded-full border-[6px] border-cream bg-cream-deep sm:-left-8 sm:size-36">
            <Image
              src="/images/essential-oil.webp"
              alt=""
              fill
              sizes="9rem"
              className="object-cover"
            />
          </div>

          {/* Rotating seal */}
          <div
            aria-hidden="true"
            className="absolute -right-2 top-6 grid size-24 place-items-center rounded-full bg-forest text-cream sm:-right-6 sm:size-28"
          >
            <svg viewBox="0 0 100 100" className="animate-spin-slow size-full">
              <defs>
                <path
                  id="seal-path"
                  d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="9.2"
                letterSpacing="2.6"
                className="font-sans font-medium uppercase"
              >
                <textPath href="#seal-path">
                  Restore · Rebalance · Renew ·
                </textPath>
              </text>
            </svg>
            <span className="absolute font-display text-2xl italic text-tan-light">
              S
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
