import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SITE, bookingLinkProps } from "@/lib/site";

const values = ["One-on-one", "Unhurried", "Tailored to you"];

export default function About() {
  return (
    <section id="about" className="bg-cream py-20 sm:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Copy */}
        <div className="reveal lg:col-span-7">
          <p className="eyebrow">About {SITE.practitioner}</p>

          <h2 className="mt-5 text-[clamp(2.5rem,5.2vw,4.1rem)] leading-[1.02]">
            A healing touch,
            <br />
            <span className="accent">rooted in intention.</span>
          </h2>

          <div className="mt-7 max-w-xl space-y-5 text-[1.0625rem]">
            <p>
              Hi, I&apos;m Gracie. I&apos;m a certified footzone practitioner
              based in Lehi, Utah. I came to footzoning after experiencing its
              profound effects firsthand, and I&apos;ve since dedicated my
              practice to helping others find that same relief, clarity, and
              deep restoration.
            </p>
            <p>
              Every session is one-on-one, unhurried, and tailored entirely to
              you. You&apos;ll never feel rushed or like a number here.
            </p>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2.5">
            {values.map((value) => (
              <li
                key={value}
                className="rounded-full border border-tan/30 px-4 py-2 text-sm font-medium text-forest"
              >
                {value}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a {...bookingLinkProps} className="btn btn-primary">
              Book with {SITE.practitioner}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <p
              aria-hidden="true"
              className="font-display text-4xl italic text-tan"
            >
              Gracie
            </p>
          </div>
        </div>

        {/* Image */}
        <div className="reveal relative mx-auto w-full max-w-md lg:order-first lg:col-span-5 lg:max-w-none">
          <div
            aria-hidden="true"
            className="arch absolute inset-0 translate-x-4 translate-y-4 border border-tan/40"
          />
          <div className="arch relative aspect-[4/5] overflow-hidden bg-cream-deep">
            <Image
              src="/images/home-single.webp"
              alt="Gracie giving a footzone session at home"
              fill
              sizes="(min-width: 1024px) 38vw, (min-width: 640px) 28rem, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
