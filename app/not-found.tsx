import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, WhatsApp } from "@/components/Icons";
import PageShell from "@/components/PageShell";
import { bookingUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found | Hair Nation",
  description: "This page does not exist or has moved.",
};

const links = [
  ["Services", "/services"],
  ["Results", "/results"],
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
];

export default function NotFound() {
  return (
    <PageShell>
      <section className="page-hero not-found">
        <div className="container">
          <span className="not-found-code" aria-hidden="true">
            404
          </span>
          <h1>
            This Page Is <em>Missing</em>
          </h1>
          <p>The link may be old or mistyped. Head back home, or message us and we will help you find it.</p>
          <div className="hero-actions">
            <Link className="btn" href="/">
              Back to Home <Arrow />
            </Link>
            <a className="btn btn-outline" href={bookingUrl} target="_blank" rel="noopener noreferrer">
              <WhatsApp size={20} /> WhatsApp Us
            </a>
          </div>
          <nav className="not-found-links" aria-label="Other pages">
            {links.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </PageShell>
  );
}
