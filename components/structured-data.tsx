import { services } from "@/lib/services";
import { SITE, SITE_URL } from "@/lib/site";

/**
 * schema.org data for search engines. Describes Soul Wellness as a local
 * business that travels to clients (no street address, so `areaServed` is used).
 */
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${SITE_URL}/#business`,
    name: SITE.name,
    description: SITE.description,
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image.jpg`,
    email: SITE.email,
    priceRange: "$19-$49",
    currenciesAccepted: "USD",
    sameAs: [SITE.instagramUrl],
    founder: { "@type": "Person", name: SITE.practitioner },
    areaServed: {
      "@type": "City",
      name: SITE.city,
      containedInPlace: { "@type": "State", name: "Utah" },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: "US",
    },
    potentialAction: {
      "@type": "ReserveAction",
      name: "Book a session",
      target: SITE.bookingUrl,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Footzoning sessions",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        price: service.amount.toFixed(2),
        priceCurrency: "USD",
        url: SITE.bookingUrl,
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
          serviceType: "Footzoning",
          provider: { "@id": `${SITE_URL}/#business` },
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
