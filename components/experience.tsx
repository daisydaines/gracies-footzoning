import Image from "next/image";

const steps = [
  {
    num: "01",
    title: "Settle in",
    body: "Come as you are. Wear comfortable clothing, find a quiet spot at home, and let the rest of the day wait. No preparation needed.",
    img: "/images/yoga.webp",
    alt: "A quiet, sunlit room",
    offset: "",
  },
  {
    num: "02",
    title: "Release",
    body: "Sink into the session. Your practitioner will work methodically through each signal point, gently guiding your body toward balance and ease.",
    img: "/images/footzone.webp",
    alt: "A practitioner working through signal points on the foot",
    offset: "md:mt-16",
  },
  {
    num: "03",
    title: "Renew",
    body: "Leave feeling lighter. Many clients notice improved sleep, clearer energy, and a deep sense of calm that continues to unfold in the days after.",
    img: "/images/top-down-feet.webp",
    alt: "Bare feet resting on a woven rug",
    offset: "md:mt-32",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-forest-deep py-20 text-cream sm:py-28"
    >
      {/* Concentric rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-40 -top-40 size-[38rem] text-cream/[0.06]"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="300" cy="300" r="299" />
        <circle cx="300" cy="300" r="230" />
        <circle cx="300" cy="300" r="160" />
        <circle cx="300" cy="300" r="90" />
      </svg>

      <div className="container-page relative">
        <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow eyebrow-on-dark">The experience</p>
            <h2 className="mt-5 text-[clamp(2.5rem,5.2vw,4.1rem)] leading-[1.02] text-cream">
              What to <span className="accent-on-dark">expect.</span>
            </h2>
          </div>
          <p className="max-w-sm text-cream/80">
            Three simple movements, from the first deep breath to the days
            that follow.
          </p>
        </div>

        <ol className="mt-14 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8 lg:gap-12">
          {steps.map((step) => (
            <li
              key={step.num}
              className={`reveal grid grid-cols-[6.5rem_1fr] items-center gap-6 md:block ${step.offset}`}
            >
              <div className="arch relative aspect-[3/4] overflow-hidden bg-forest">
                <Image
                  src={step.img}
                  alt={step.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 7rem"
                  className="object-cover"
                />
              </div>

              <div className="md:mt-8">
                <p className="font-display text-2xl italic text-tan-light">
                  {step.num}
                </p>
                <h3 className="mt-1 text-3xl text-cream md:text-4xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-cream/80 md:mt-4 md:text-base">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
