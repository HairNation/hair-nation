"use client";

import { useEffect } from "react";

/** Page-wide effects: fade elements in as they scroll into view, and show reading progress. */
export default function Effects() {
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("reveal-wait");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );
    // Only hide what is still below the screen, so nothing already visible flickers.
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("reveal-wait");
      observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return <div className="progress" aria-hidden="true" />;
}
