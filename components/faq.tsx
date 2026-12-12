import { Plus } from "lucide-react";
import { SITE } from "@/lib/site";

const faqs = [
  {
    q: "What is footzoning?",
    a: "Footzoning is based on the belief that every cell, organ, and system in your body has a corresponding signal point in the foot. A trained practitioner works through these points to release blocked energy, improve circulation, and support your body's natural ability to heal.",
  },
  {
    q: "How is it different from reflexology?",
    a: "Unlike reflexology alone, footzoning follows a complete anatomical map across the foot, addressing the whole body in a single session.",
  },
  {
    q: "Where do sessions take place?",
    a: "Soul Wellness is based in Lehi, Utah, and sessions are held in the comfort of your own home. Choose a time that works for you and Gracie will take care of the rest.",
  },
  {
    q: "What should I wear or bring?",
    a: "Come as you are. Wear comfortable clothing and find a quiet spot at home where you can relax. No preparation needed.",
  },
  {
    q: "Which session should I choose?",
    a: "The 30 minute Basic Footzone is a gentle introduction, ideal for first-timers or those seeking a lighter touch. The 60 minute Extended Footzone is deeper, slower, and more thorough. The 20 minute Kids Footzone is paced and sized just right for little ones.",
  },
  {
    q: "How will I feel afterward?",
    a: "Many clients notice improved sleep, clearer energy, and a deep sense of calm that continues to unfold in the days after.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-cream-dark py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="reveal lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow">Good to know</p>
            <h2 className="mt-5 text-[clamp(2.5rem,5.2vw,4.1rem)] leading-[1.02]">
              Questions, <span className="accent">answered.</span>
            </h2>
            <p className="mt-6 max-w-sm">
              Something else on your mind?{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="link-underline font-medium text-forest"
              >
                Send Gracie a note
              </a>
              .
            </p>
          </div>
        </div>

        <div className="reveal border-t border-tan/30 lg:col-span-8">
          {faqs.map(({ q, a }) => (
            <details key={q} name="faq" className="faq border-b border-tan/30">
              <summary className="flex items-center justify-between gap-6 py-6">
                <h3 className="text-xl leading-snug sm:text-2xl">{q}</h3>
                <span className="faq-icon grid size-10 shrink-0 place-items-center rounded-full border border-tan/40 text-forest">
                  <Plus aria-hidden="true" className="size-4" />
                </span>
              </summary>
              <p className="max-w-2xl pb-7 pr-10 text-[1.0625rem]">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
