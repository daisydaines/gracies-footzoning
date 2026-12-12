/**
 * Not rendered yet (see app/page.tsx). The entries below are placeholders
 * carried over from the original site. Swap in real client quotes, with
 * permission, before adding <Testimonials /> to the page.
 */
const testimonials = [
  {
    quote:
      "I came in with chronic tension I'd carried for years. After two sessions I slept through the night for the first time in months. Gracie has a real gift.",
    name: "Sarah M.",
    location: "Lehi, UT",
  },
  {
    quote:
      "I was skeptical at first, but I could feel a difference immediately. It's deeply calming and surprisingly powerful. I leave every session feeling like myself again.",
    name: "Jessica T.",
    location: "American Fork, UT",
  },
  {
    quote:
      "Gracie is incredibly intuitive. She picked up on things I hadn't even mentioned. I can't recommend her enough.",
    name: "Amanda K.",
    location: "Provo, UT",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-cream py-20 sm:py-28">
      <div className="container-page">
        <div className="reveal">
          <p className="eyebrow">Kind words</p>
          <h2 className="mt-5 text-[clamp(2.5rem,5.2vw,4.1rem)] leading-[1.02]">
            What clients are <span className="accent">saying.</span>
          </h2>
        </div>

        <ul className="mt-12 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {testimonials.map(({ quote, name, location }) => (
            <li
              key={name}
              className="reveal flex flex-col rounded-[2rem] border border-tan/20 bg-cream-dark/60 p-7 sm:p-9"
            >
              <span
                aria-hidden="true"
                className="font-display text-6xl leading-none text-tan"
              >
                &ldquo;
              </span>
              <blockquote
                className="mt-2 font-display text-xl leading-snug text-ink"
              >
                {quote}
              </blockquote>
              <p className="mt-auto pt-8 text-sm text-body">
                <span className="block font-medium text-ink">{name}</span>
                {location}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
