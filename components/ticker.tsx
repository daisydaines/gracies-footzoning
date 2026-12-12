const words = [
  "Release",
  "Restore",
  "Renew",
  "Breathe",
  "Begin again",
  "Heal from within",
];

function Strip() {
  return (
    <ul className="flex shrink-0 items-center">
      {words.map((word) => (
        <li key={word} className="flex items-center">
          <span
            className="whitespace-nowrap px-6 font-display text-2xl italic text-forest sm:px-9 sm:text-[2rem]"
          >
            {word}
          </span>
          <span className="size-1.5 rounded-full bg-tan" />
        </li>
      ))}
    </ul>
  );
}

/** Decorative marquee. Hidden from assistive tech; stops for reduced motion. */
export default function Ticker() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-tan/20 bg-cream-dark py-5 sm:py-6"
    >
      <div className="animate-marquee flex w-max">
        <Strip />
        <Strip />
        <Strip />
        <Strip />
      </div>
    </div>
  );
}
