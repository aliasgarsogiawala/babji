"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Teddy-style horizontal scroll: pin the section while the row of children
 * translates horizontally driven by the user's vertical scroll progress.
 *
 * - Desktop: pinned sticky container, translateX based on scroll progress.
 * - Mobile / reduced-motion: falls back to a native horizontal scroll snap row.
 */
export default function HorizontalScroll({ children, className = "", tail = 0.15 }) {
  const trackRef = useRef(null);
  const stickyRef = useRef(null);
  const rowRef = useRef(null);

  const [trackHeight, setTrackHeight] = useState("100vh");
  const [translate, setTranslate] = useState(0);
  const [fallback, setFallback] = useState(false);
  const [staticRow, setStaticRow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(max-width: 900px)").matches;
    if (reduced || isTouch) setFallback(true);
  }, []);

  useEffect(() => {
    if (fallback) return;

    const measure = () => {
      const row = rowRef.current;
      if (!row) return;
      const distance = Math.max(0, row.scrollWidth - window.innerWidth);
      if (distance <= 20) {
        // Everything fits on screen — no need to pin.
        setStaticRow(true);
        setTranslate(0);
        return;
      }
      setStaticRow(false);
      const px = window.innerHeight + distance + window.innerHeight * tail;
      setTrackHeight(`${px}px`);
    };

    const onScroll = () => {
      const track = trackRef.current;
      const row = rowRef.current;
      if (!track || !row) return;
      const distance = Math.max(0, row.scrollWidth - window.innerWidth);
      if (distance <= 20) return;
      const rect = track.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? scrolled / total : 0;
      const usable = 1 - tail / (1 + tail);
      const eff = Math.min(p / usable, 1);
      setTranslate(eff * distance);
    };

    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onResize = () => { measure(); onScroll(); };
    window.addEventListener("resize", onResize);
    const imgs = rowRef.current ? rowRef.current.querySelectorAll("img") : [];
    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener("load", measure, { once: true });
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [fallback, tail]);

  if (fallback) {
    return (
      <div className={`overflow-x-auto scroll-smooth snap-x snap-mandatory -mx-5 px-5 pb-2 ${className}`} data-testid="hscroll-fallback">
        <div className="flex gap-4 md:gap-6">
          {children.map((c, i) => (
            <div key={i} className="snap-start flex-none">{c}</div>
          ))}
        </div>
      </div>
    );
  }

  if (staticRow) {
    return (
      <div className={`w-full ${className}`} data-testid="hscroll-static">
        <div ref={rowRef} className="flex gap-8 pl-[6vw] pr-[6vw] justify-center flex-wrap">
          {children.map((c, i) => (
            <div key={i} className="flex-none">{c}</div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section
      ref={trackRef}
      className={`relative ${className}`}
      style={{ height: trackHeight }}
      data-testid="hscroll-track"
    >
      <div ref={stickyRef} className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        <div
          ref={rowRef}
          className="flex gap-8 will-change-transform pl-[6vw] pr-[6vw]"
          style={{ transform: `translate3d(-${translate}px, 0, 0)`, transition: "transform 0.05s linear" }}
        >
          {children.map((c, i) => (
            <div key={i} className="flex-none">{c}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
