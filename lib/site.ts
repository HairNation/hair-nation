// Business details and editable content. Change values here, not in the page.

export const site = {
  instagramHandle: "hairnation___",
  contactName: "Amit Bagh",
  /** Digits only, with country code. Used for calls and WhatsApp. */
  phone: "919653692247",
  phoneDisplay: "+91 96536 92247",
  email: "hairnationnonsurgical@gmail.com",
  address: "Shop No. 8, Sortee Somnath CHS Ltd, New Link Road, Kandarpada, Dahisar West, Mumbai",
  location: "Dahisar West, Mumbai",
  hours: "Tuesday to Sunday, 11 AM – 8 PM",
  closed: "Monday closed",
  /** Latitude,longitude of the shop. */
  mapPoint: "19.25823402404785,72.85355377197266",
  youtube: "",
  /** The code from Google Search Console ("HTML tag" method). Only the content value; it is not a secret. */
  googleVerification: "",
  facebook: "https://www.facebook.com/share/1LH9isB1po/",
};

export const instagramUrl = `https://www.instagram.com/${site.instagramHandle}/`;
export const callUrl = `tel:+${site.phone}`;
export const mapUrl = `https://www.google.com/maps?q=${site.mapPoint}&z=17&hl=en`;

/** Opens a WhatsApp chat with the shop, with the message already typed. */
export const whatsappUrl = (message: string) => `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;

export const bookingUrl = whatsappUrl("Hi Hair Nation, I would like to book a free consultation.");

/** Reels shown in the Instagram section, in this order. */
export const reels = [
  "https://www.instagram.com/reel/DbIl0N9JJ8P/",
  "https://www.instagram.com/reel/DbGHySPsr_r/",
  "https://www.instagram.com/reel/DXi0bzXCQTY/",
  "https://www.instagram.com/reel/DWESbWIiVEq/",
  "https://www.instagram.com/reel/DTP8xRJDDJj/",
];

/**
 * Set to true once the reels can be embedded (public account, website embeds allowed).
 * Until then Instagram shows "this link may be broken" inside the embed, so the page shows
 * photo cards that link to each reel instead.
 */
export const showEmbeds = false;

/** Made-up sample text. Replace with real client reviews and set sample to false. */
export const testimonials = [
  {
    name: "Rahul S.",
    sample: true,
    quote: "The result is amazing! It looks completely natural and has boosted my confidence a lot.",
  },
  {
    name: "Adnan K.",
    sample: true,
    quote: "Professional service, great quality and natural look. Highly recommended!",
  },
  {
    name: "Vikram M.",
    sample: true,
    quote: "Very comfortable and easy to maintain. The team was supportive throughout the process.",
  },
  {
    name: "Sameer P.",
    sample: true,
    quote: "They matched the colour and density so well that nobody around me could tell the difference.",
  },
  {
    name: "Imran S.",
    sample: true,
    quote: "The fitting was quick and painless, and they explained clearly how to look after it at home.",
  },
  {
    name: "Nitin D.",
    sample: true,
    quote: "I was nervous at first, but the consultation was honest and helpful. Very happy with my new look.",
  },
];
