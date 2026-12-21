import Link from "next/link";
import { callUrl, instagramUrl, mapUrl, site } from "@/lib/site";
import { Clock, Facebook, Instagram, Mail, Phone, Pin, Youtube } from "./Icons";

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <img className="footer-logo" src="/images/logo.png" alt="Hair Nation" />
          <p>Non-surgical hair systems, matched and fitted for a natural look.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/results">Results</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
        <div>
          <h4>Our Services</h4>
          <span>Hair Replacement</span>
          <span>Hair Systems</span>
          <span>Customization</span>
          <span>Fitting &amp; Styling</span>
          <span>Maintenance &amp; Care</span>
        </div>
        <div>
          <h4>Get In Touch</h4>
          <a className="contact" href={callUrl}>
            <Phone size={18} /> {site.phoneDisplay}
          </a>
          <a className="contact" href={`mailto:${site.email}`}>
            <Mail size={18} /> {site.email}
          </a>
          <a className="contact" href={instagramUrl} {...external}>
            <Instagram size={18} /> @{site.instagramHandle}
          </a>
          <a className="contact" href={mapUrl} {...external}>
            <Pin size={18} /> {site.address}
          </a>
          <span className="contact">
            <Clock size={18} />
            <span>
              {site.hours}
              <br />
              {site.closed}
            </span>
          </span>
          <div className="socials">
            <a href={instagramUrl} aria-label="Instagram" {...external}>
              <Instagram size={20} />
            </a>
            {site.youtube && (
              <a href={site.youtube} aria-label="YouTube" {...external}>
                <Youtube size={20} />
              </a>
            )}
            {site.facebook && (
              <a href={site.facebook} aria-label="Facebook" {...external}>
                <Facebook size={20} />
              </a>
            )}
          </div>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Hair Nation. All rights reserved.</p>
    </footer>
  );
}
