"use client";

import { testimonials } from "@/lib/site";
import { Chevron } from "./Icons";
import { useSwipeRow } from "./useSwipeRow";

export default function Reviews() {
  const { scroll, row } = useSwipeRow();

  return (
    <div className="reels-wrap" data-reveal>
      <button className="round-btn prev" aria-label="Previous reviews" onClick={() => scroll(-1)}>
        <Chevron left size={20} />
      </button>
      <div className="reviews" {...row}>
        {testimonials.map(({ name, quote, sample }) => (
          <blockquote key={name}>
            <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
            <p>“{quote}”</p>
            <footer>
              <span className="avatar">{name[0]}</span>
              <strong>{name}</strong>
              {sample && <small>Sample</small>}
            </footer>
          </blockquote>
        ))}
      </div>
      <button className="round-btn next" aria-label="Next reviews" onClick={() => scroll(1)}>
        <Chevron size={20} />
      </button>
    </div>
  );
}
