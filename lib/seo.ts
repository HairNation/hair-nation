// Everything search engines and link previews read: page titles, canonical addresses, business data.
import type { Metadata } from "next";
import { instagramUrl, mapUrl, site } from "./site";

/** The one address Google should index. hairnations.in without www redirects here. */
export const siteUrl = "https://www.hairnations.in";

/** Built by scripts/prepare-share-image.mjs. */
const shareImage = {
  url: "/images/share.jpg",
  width: 1200,
  height: 630,
  alt: "Before and after a non-surgical hair system at Hair Nation, Mumbai",
};

/** Title, description, canonical link and link preview for one page. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Hair Nation",
      locale: "en_IN",
      url: path,
      title,
      description,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}

const [latitude, longitude] = site.mapPoint.split(",").map(Number);

/**
 * The shop as schema.org data, so Google can connect the site with the business.
 * Only facts shown on the site belong here. Do not add ratings or reviews: Google does not
 * allow a business to mark up reviews of itself, and made-up ones can get the site penalised.
 */
export const businessData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HairSalon",
      "@id": `${siteUrl}/#business`,
      name: "Hair Nation",
      description: "Non-surgical hair replacement: custom hair systems (hair patches), fitting, styling and maintenance.",
      url: `${siteUrl}/`,
      logo: `${siteUrl}/images/logo.png`,
      image: `${siteUrl}${shareImage.url}`,
      telephone: `+${site.phone}`,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Shop No. 8, Sortee Somnath CHS Ltd, New Link Road, Kandarpada, Dahisar West",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude, longitude },
      hasMap: mapUrl,
      // Keep in step with site.hours and site.closed.
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "11:00",
        closes: "20:00",
      },
      sameAs: [instagramUrl, site.facebook, site.youtube].filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Hair Nation",
      url: `${siteUrl}/`,
      publisher: { "@id": `${siteUrl}/#business` },
    },
  ],
};
