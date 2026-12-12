import Image from "next/image";
import { HeartPulse, Sprout, Wind } from "lucide-react";

const aims = [
  { icon: Wind, title: "Release", body: "Blocked energy" },
  { icon: HeartPulse, title: "Improve", body: "Circulation" },
  { icon: Sprout, title: "Support", body: "Your body's natural ability to heal" },
];

export default function WhatIsFootzoning() {
  return (
    <section id="what-is-footzoning" className="bg-cream py-20 sm:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Images */}
        <div className="reveal relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cream-deep">
            <Image
              src="/images/home-heel.webp"
              alt="Hands working along the heel during a footzone"
              fill
              sizes="(min-width: 1024px) 38vw, (min-width: 640px) 28rem, 90vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-8 right-4 max-w-[15rem] rounded-3xl bg-forest p-6 text-cream shadow-[0_30px_60px_-30px_rgba(42,52,42,0.6)] sm:-right-6">
            <p
              className="font-display text-2xl leading-tight"
            >
              One session.
              <br />
              <span className="accent-on-dark">The whole body.</span>
            </p>
          </div>
        </div>

        {/* Copy */}
        <div className="reveal pt-6 lg:col-span-7 lg:pt-0">
          <p className="eyebrow">What is footzoning?</p>

          <h2 className="mt-5 text-[clamp(2.5rem,5.2vw,4.1rem)] leading-[1.02]">
            An ancient practice,
            <br />
            <span className="accent">modern healing.</span>
          </h2>

          <div className="mt-7 max-w-xl space-y-5 text-[1.0625rem]">
            <p>
              Footzoning is based on the belief that every cell, organ, and
              system in your body has a corresponding signal point in the foot.
              A trained practitioner works through these points to release
              blocked energy, improve circulation, and support your body&apos;s
              natural ability to heal.
            </p>
            <p>
              Unlike reflexology alone, footzoning follows a complete anatomical
              map across the foot, addressing the whole body in a single
              session.
            </p>
          </div>

          <ul className="mt-10 grid max-w-xl gap-4 sm:grid-cols-3">
            {aims.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="flex items-center gap-4 rounded-2xl border border-tan/20 bg-cream-dark/60 p-4 sm:block sm:p-5"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-forest">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.5} />
                </span>
                <p className="text-sm leading-snug text-body sm:mt-4">
                  <span
                    className="block font-display text-xl text-ink"
                  >
                    {title}
                  </span>
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
