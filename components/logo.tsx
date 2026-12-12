import { SITE } from "@/lib/site";

type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
};

/** Wordmark with a small monogram. `tone` is the colour of the mark itself. */
export default function Logo({ tone = "dark", className = "" }: LogoProps) {
  const isDark = tone === "dark";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className={`grid size-9 place-items-center rounded-full font-display text-xl italic leading-none ${
          isDark ? "bg-forest text-cream" : "bg-cream text-forest"
        }`}
      >
        S
      </span>
      <span
        className={`font-display text-[1.6rem] leading-none ${
          isDark ? "text-ink" : "text-cream"
        }`}
      >
        {SITE.name}
      </span>
    </span>
  );
}
