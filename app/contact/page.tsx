import type { Metadata } from "next";
import BusinessData from "@/components/BusinessData";
import Effects from "@/components/Effects";
import EnquiryForm from "@/components/EnquiryForm";
import FloatingButtons from "@/components/FloatingButtons";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Clock, Facebook, Instagram, Mail, Phone, Pin, WhatsApp } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";
import { bookingUrl, callUrl, instagramUrl, mapUrl, site } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/contact",
  "Contact Hair Nation | Dahisar West, Mumbai",
  `Call or WhatsApp ${site.phoneDisplay} for a free hair system consultation, or visit us on New Link Road, Dahisar West, Mumbai. ${site.hours}.`,
);

const cards = [
  { Icon: Phone, title: "Call Us", text: site.phoneDisplay, action: "Call now", href: callUrl },
  { Icon: WhatsApp, title: "WhatsApp", text: site.phoneDisplay, action: "Start a chat", href: bookingUrl },
  { Icon: Mail, title: "Email", text: site.email, action: "Write to us", href: `mailto:${site.email}` },
  { Icon: Pin, title: "Visit Us", text: site.address, action: "Get directions", href: mapUrl },
];

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Contact() {
  return (
    <>
      <BusinessData />
      <Effects />
      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">Contact</span>
            <h1>
              Get in <em>Touch</em>
            </h1>
            <p>
              Talk to {site.contactName} at Hair Nation for a free consultation, or drop by our shop in {site.location}.
            </p>
          </div>
        </section>

        <section className="container section">
          <div className="contact-cards">
            {cards.map(({ Icon, title, text, action, href }) => (
              <a key={title} className="contact-card" href={href} {...(href.startsWith("http") ? external : {})}>
                <span className="icon-chip">
                  <Icon size={24} />
                </span>
                <h2>{title}</h2>
                <p>{text}</p>
                <span className="btn btn-small">{action}</span>
              </a>
            ))}
          </div>

          <div className="contact-grid">
            <EnquiryForm />
            <div className="visit" data-reveal="right">
              <h2>Find Our Shop</h2>
              <p className="contact">
                <Clock size={20} />
                <span>
                  {site.hours} ({site.closed})
                </span>
              </p>
              <iframe
                src={`${mapUrl}&output=embed`}
                title="Hair Nation on Google Maps"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="visit-actions">
                <a className="btn btn-small" href={mapUrl} {...external}>
                  <Pin size={18} /> Get Directions
                </a>
                <a className="btn btn-small" href={instagramUrl} {...external}>
                  <Instagram size={18} /> Instagram
                </a>
                <a className="btn btn-small" href={site.facebook} {...external}>
                  <Facebook size={18} /> Facebook
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
