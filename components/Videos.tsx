"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { instagramUrl, reels, showEmbeds, site } from "@/lib/site";
import { Arrow, Chevron, Instagram, Sound } from "./Icons";
import { useSwipeRow } from "./useSwipeRow";

// Instagram's embed does not lay out properly below this width, so it is scaled down instead.
const EMBED_WIDTH = 326;

/** An official Instagram embed, shrunk to fit its card. */
function ReelEmbed({ url }: { url: string }) {
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      el.style.setProperty("--s", String(entry.contentRect.width / EMBED_WIDTH));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="reel embed" ref={card}>
      <iframe src={`${url}embed/`} title="Hair Nation reel on Instagram" loading="lazy" allow="autoplay; encrypted-media; fullscreen" />
    </div>
  );
}

function CardTop() {
  return (
    <span className="reel-top">
      <span className="reel-avatar">HN</span>
      <span>{site.instagramHandle}</span>
    </span>
  );
}

/** Animated before/after photos that open the real reel on Instagram. */
function ReelLink({ url, index }: { url: string; index: number }) {
  const photo = `/images/r${(index % 5) + 1}`;
  return (
    <a
      className="reel story"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ "--offset": `${index * -1.6}s` } as CSSProperties}
    >
      <img src={`${photo}-before.webp`} alt="Before" loading="lazy" />
      <img className="story-after" src={`${photo}-after.webp`} alt="After" loading="lazy" />
      <span className="story-bar" aria-hidden="true">
        <i />
      </span>
      <CardTop />
      <span className="reel-caption">
        <span className="story-state" aria-hidden="true">
          <b>Before</b>
          <b>After</b>
        </span>
        <strong>Watch reel →</strong>
      </span>
    </a>
  );
}

/** A muted, looping video that plays only while it is on screen. */
function AutoVideo({ src }: { src: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    el.muted = true; // browsers only autoplay muted video
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    if (!video.current) return;
    video.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <div className="reel video">
      <video ref={video} src={src} muted loop playsInline preload="metadata" />
      <button className="reel-sound" onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
        <Sound size={18} off={muted} />
      </button>
    </div>
  );
}

/** Autoplaying files from public/videos if there are any, otherwise the linked reels. */
export default function Videos({ videos }: { videos: string[] }) {
  const { scroll, row } = useSwipeRow();

  return (
    <div className="container">
      <div className="videos-head" data-reveal="left">
        <div>
          <span className="eyebrow light">
            <Instagram size={18} /> @{site.instagramHandle}
          </span>
          <h2>Watch Our Latest on Instagram</h2>
          <p>Real transformations, client experiences and behind-the-scenes.</p>
        </div>
        <a className="btn btn-light" href={instagramUrl} target="_blank" rel="noopener noreferrer">
          Follow Us on Instagram <Arrow size={18} />
        </a>
      </div>

      <div className="reels-wrap" data-reveal="zoom">
        <button className="round-btn prev" aria-label="Previous videos" onClick={() => scroll(-1)}>
          <Chevron left size={20} />
        </button>
        <div
          className="reels"
          {...row}
        >
          {videos.length > 0
            ? // Four fill a wide screen, so that few are repeated to give the row something to swipe to.
              (videos.length <= 4 ? [...videos, ...videos] : videos).map((src, i) => (
                <AutoVideo key={`${src}-${i}`} src={src} />
              ))
            : reels.map((url, i) =>
                showEmbeds ? <ReelEmbed key={url} url={url} /> : <ReelLink key={url} url={url} index={i} />
              )}
        </div>
        <button className="round-btn next" aria-label="Next videos" onClick={() => scroll(1)}>
          <Chevron size={20} />
        </button>
      </div>
    </div>
  );
}
