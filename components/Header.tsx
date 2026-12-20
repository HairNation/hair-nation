"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { bookingUrl } from "@/lib/site";
import { Arrow, Calendar } from "./Icons";

const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Results", "/results"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="header">
      <div className="container header-row">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/images/logo.png" alt="Hair Nation, non-surgical hair systems" />
        </Link>

        <nav id="main-nav" className={open ? "nav open" : "nav"}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>

        <a className="btn btn-small header-cta" href={bookingUrl} target="_blank" rel="noopener noreferrer">
          <Calendar size={18} />
          <span>Book a Consultation</span>
          <Arrow size={16} />
        </a>

        <button
          className="menu-btn"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
