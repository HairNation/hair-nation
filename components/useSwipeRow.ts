"use client";

import { useRef, type DragEvent, type MouseEvent, type PointerEvent } from "react";

/** A row of cards that moves one card per swipe, mouse drag or arrow press. */
export function useSwipeRow() {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 });
  const snapTimer = useRef(0);

  /** How far one card is from the next. */
  const cardStep = (el: HTMLDivElement) =>
    (el.firstElementChild?.clientWidth ?? el.clientWidth) + parseFloat(getComputedStyle(el).columnGap);

  /** Arrows move one card along, and go round to the other end once there is no more. */
  const scroll = (direction: number) => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (direction > 0 && el.scrollLeft >= max - 2) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (direction < 0 && el.scrollLeft <= 2) el.scrollTo({ left: max, behavior: "smooth" });
    else el.scrollBy({ left: direction * cardStep(el), behavior: "smooth" });
  };

  // Finger and mouse swipes are handled here, so one swipe is one card however long it is.
  // The browser still scrolls the page up and down (see touch-action in the CSS).
  const dragStart = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !track.current) return;
    window.clearTimeout(snapTimer.current);
    drag.current = { active: true, moved: false, x: e.clientX, left: track.current.scrollLeft };
  };

  const dragMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = track.current;
    const d = drag.current;
    if (!d.active || !el) return;
    const distance = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(distance) < 6) return; // still a click
      d.moved = true;
      el.setPointerCapture(e.pointerId);
      el.classList.add("dragging");
    }
    // however far the pointer goes, the row follows by one card at most
    const step = cardStep(el);
    el.scrollLeft = d.left - Math.max(-step, Math.min(step, distance));
  };

  const dragEnd = () => {
    const el = track.current;
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    if (!el) return;
    if (!d.moved) {
      el.classList.remove("dragging");
      return;
    }
    // Settle exactly one card along from where the drag began, or back there for a tiny one.
    const step = cardStep(el);
    const travelled = el.scrollLeft - d.left;
    const move = Math.abs(travelled) > 30 ? Math.sign(travelled) : 0;
    el.scrollTo({ left: (Math.round(d.left / step) + move) * step, behavior: "smooth" });
    // Snapping stays off until the glide is over, or the row would jump.
    snapTimer.current = window.setTimeout(() => el.classList.remove("dragging"), 500);
  };

  return {
    scroll,
    /** Spread onto the scrolling element. */
    row: {
      ref: track,
      onPointerDown: dragStart,
      onPointerMove: dragMove,
      onPointerUp: dragEnd,
      onPointerCancel: dragEnd,
      onPointerLeave: dragEnd,
      onDragStart: (e: DragEvent) => e.preventDefault(),
      onClickCapture: (e: MouseEvent) => {
        // A drag that ends on a card must not also open it.
        if (drag.current.moved) e.preventDefault();
        drag.current.moved = false;
      },
    },
  };
}
