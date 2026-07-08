"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SITE } from "@/lib/site";

/**
 * Ambient cinematic hero.
 * The background video autoplays on a constant loop (no longer scroll-scrubbed).
 * The headline gently cycles through a few states on a timer.
 */
export default function ScrollHero() {
  const videoRef = useRef(null);
  const [state, setState] = useState(0);
  const router = useRouter();

  // Keep the ambient video playing — some browsers pause muted autoplay until
  // there's a nudge, so retry play() once it can render.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const tryPlay = () => {
      const p = v.play?.();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };
    tryPlay();
    v.addEventListener("canplay", tryPlay);
    return () => v.removeEventListener("canplay", tryPlay);
  }, []);

  // Cycle headline states on a gentle timer (independent of scroll).
  useEffect(() => {
    const id = setInterval(() => setState((s) => (s + 1) % 4), 4000);
    return () => clearInterval(id);
  }, []);

  const bookNow = () => router.push("/hall#booking");

  const HEADLINES = [
    { eyebrow: "Sitafalwadi · Mazgaon", title: "Babji Caterers & Hall" },
    { eyebrow: "Since " + SITE.foundedYear, title: "Food your family will remember." },
    { eyebrow: "Weddings · Pre-wedding · Family", title: "Celebrations, catered with love — Mazgaon, Mumbai." },
  ];

  return (
    <section
      className="relative h-screen w-full overflow-hidden bg-maroon-deep"
      data-testid="scroll-hero"
    >
      <video
        ref={videoRef}
        className="hero-video"
        src={SITE.heroVideo}
        muted
        playsInline
        preload="auto"
        autoPlay
        loop
        poster="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=60"
        crossOrigin="anonymous"
      />
      <div className="hero-gradient" />

      <div className="hero-headline-wrap">
        <div className="max-w-3xl">
          {state < 3 && (
            <>
              <div key={`e-${state}`} className="text-gold text-xs md:text-sm tracking-[0.35em] uppercase mb-3 animate-fade-in">
                {HEADLINES[state].eyebrow}
              </div>
              <h1
                key={`t-${state}`}
                className="font-display text-cream text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-balance animate-fade-up"
              >
                {HEADLINES[state].title}
              </h1>
            </>
          )}
          {state === 3 && (
            <div key="cta" className="animate-fade-up">
              <div className="text-gold text-xs md:text-sm tracking-[0.35em] uppercase mb-3">Your celebration, catered.</div>
              <h2 className="font-display text-cream text-4xl sm:text-5xl md:text-6xl leading-[1.05] mb-6 text-balance">
                Let's make it unforgettable.
              </h2>
              <button data-testid="hero-book-cta" onClick={bookNow} className="btn-gold pulse-gold text-base">
                Book Your Function →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
