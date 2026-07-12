import { useEffect, useRef, useState } from "react";

/**
 * Animated SVG luxury divider — golden gradient sweep that reveals on scroll.
 * Uses IntersectionObserver so the animation only fires once per element.
 */
export default function GoldenDivider({ label, className = "" }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-testid="golden-divider" className={`flex items-center justify-center gap-4 ${className}`}>
      <svg className={`svg-divider max-w-[420px] flex-1 ${inView ? "in" : ""}`} viewBox="0 0 400 20" preserveAspectRatio="none">
        <defs>
          <linearGradient id="goldGrad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="rgba(200,155,60,0)" />
            <stop offset="50%" stopColor="#C89B3C" />
            <stop offset="100%" stopColor="rgba(200,155,60,0)" />
          </linearGradient>
        </defs>
        <path className="sweep" d="M0 10 L180 10 M220 10 L400 10" />
        <g transform="translate(200 10)">
          <path d="M-8 0 L0 -6 L8 0 L0 6 Z" fill="#C89B3C" opacity="0.9" />
          <circle cx="0" cy="0" r="1.4" fill="#F7F2EB" />
        </g>
      </svg>
      {label && (
        <span className="font-display text-xs md:text-sm text-gold tracking-[0.4em] uppercase whitespace-nowrap">{label}</span>
      )}
      <svg className={`svg-divider max-w-[420px] flex-1 ${inView ? "in" : ""}`} viewBox="0 0 400 20" preserveAspectRatio="none">
        <path className="sweep" d="M0 10 L400 10" />
      </svg>
    </div>
  );
}
