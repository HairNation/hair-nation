import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Hair Nation | Non-Surgical Hair Replacement & Hair Systems",
  description:
    "Natural, fuller hair without surgery. Custom hair systems with expert installation and aftercare. Book a free consultation with Hair Nation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
