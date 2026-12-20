"use client";

import { useEffect, useRef } from "react";

type Props = {
  before: string;
  after: string;
  /** Describes the photos for screen readers. */
  label?: string;
  /** Sweep by itself until the visitor takes over. */
  auto?: boolean;
};

/** Before/after slider: drag, tap or use the arrow keys. */
export default function CompareSlider({ before, after, label = "Hair system", auto = false }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const frame = useRef(0);

  const show = (value: number) => {
    root.current?.style.setProperty("--pos", `${value}%`);
  };

  const stop = () => cancelAnimationFrame(frame.current);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let start = 0;
    const sweep = (time: number) => {
      start ||= time;
      const value = 50 + 34 * Math.sin((time - start) / 1100);
      show(value);
      if (range.current) range.current.value = String(value);
      frame.current = requestAnimationFrame(sweep);
    };
    frame.current = requestAnimationFrame(sweep);
    return stop;
  }, [auto]);

  return (
    <div className="compare" ref={root}>
      <img src={after} alt={`${label}, after`} loading={auto ? "eager" : "lazy"} />
      <img className="compare-before" src={before} alt={`${label}, before`} loading={auto ? "eager" : "lazy"} />
      <span className="compare-label left">Before</span>
      <span className="compare-label right">After</span>
      <span className="compare-handle" aria-hidden="true">
        <span>‹ ›</span>
      </span>
      <input
        ref={range}
        type="range"
        min="0"
        max="100"
        step="0.1"
        defaultValue="50"
        aria-label={`${label}: drag to compare before and after`}
        onPointerDown={stop}
        onKeyDown={stop}
        onChange={(e) => {
          stop();
          show(Number(e.target.value));
        }}
      />
    </div>
  );
}
