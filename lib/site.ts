/**
 * Canonical site URL. On Vercel this follows the production domain automatically,
 * so it updates by itself when a custom domain is attached.
 */
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const SITE = {
  name: "Soul Wellness",
  practitioner: "Gracie",
  location: "Lehi, UT",
  city: "Lehi",
  region: "UT",
  title: "Soul Wellness | Footzoning · Lehi, UT",
  description:
    "Footzoning sessions with Gracie, a deeply restorative practice that works through the body's energy systems to help you heal from the inside out. Based in Lehi, UT.",
  bookingUrl: "https://calendly.com/graciehux5",
  email: "graciehux5@gmail.com",
  instagramUrl: "https://instagram.com/graciehux5",
} as const;

export const NAV_LINKS = [
  { label: "Footzoning", href: "#what-is-footzoning" },
  { label: "Experience", href: "#experience" },
  { label: "Sessions", href: "#services" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
] as const;

export const bookingLinkProps = {
  href: SITE.bookingUrl,
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
