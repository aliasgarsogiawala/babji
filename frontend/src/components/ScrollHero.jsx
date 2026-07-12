import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDown } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * Scroll-scrubbed cinematic hero.
 * Desktop: 500vh track, sticky video, scroll drives currentTime with easing.
 * Mobile / iOS / reduced-motion: full-screen autoplay muted loop with same
 * headline states, cycling on a timer.
 */
export default function ScrollHero() {
  const trackRef = useRef(null);
  const stickyRef = useRef(null);
  const videoRef = useRef(null);
  const rafRef = useRef(null);
  const targetTimeRef = useRef(0);
  const durationRef = useRef(0);

  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const navigate = useNavigate();

  // Detect environment
  useEffect(() => {
    if (typeof window === "undefined") return;
    const ua = navigator.userAgent || "";
    const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const mobile = window.innerWidth < 900 || iOS || /Android/i.test(ua);
    setIsMobile(mobile);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  // Metadata
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onMeta = () => {
      durationRef.current = v.duration || 0;
      setReady(true);
    };
    v.addEventListener("loadedmetadata", onMeta);
    if (v.readyState >= 1) onMeta();
    return () => v.removeEventListener("loadedmetadata", onMeta);
  }, []);

  // Scroll handler + rAF easing (desktop only)
  useEffect(() => {
    if (isMobile || reduced) return;

    const track = trackRef.current;
    const video = videoRef.current;
    if (!track || !video) return;

    const compute = () => {
      const rect = track.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      // How far scrolled inside the track
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? scrolled / total : 0;
      setProgress(p);
      if (durationRef.current > 0) {
        targetTimeRef.current = p * durationRef.current;
      }
    };

    const loop = () => {
      const v = videoRef.current;
      if (v && durationRef.current > 0) {
        const cur = v.currentTime || 0;
        const target = targetTimeRef.current;
        const next = cur + (target - cur) * 0.1;
        if (Math.abs(target - cur) > 0.02) {
          try { v.currentTime = next; } catch (err) { /* ignore seek errors */ }
        }
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    const onScroll = () => compute();
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", compute);
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", compute);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isMobile, reduced, ready]);

  // Mobile: cycle headline states on a timer (video autoplays)
  useEffect(() => {
    if (!isMobile && !reduced) return;
    let p = 0;
    const id = setInterval(() => {
      p = (p + 0.15) % 1.001;
      setProgress(p);
    }, 2200);
    return () => clearInterval(id);
  }, [isMobile, reduced]);

  const bookNow = () => navigate("/hall#booking");

  // Headline states
  const state = (() => {
    if (progress < 0.22) return 0;
    if (progress < 0.55) return 1;
    if (progress < 0.85) return 2;
    return 3;
  })();

  const HEADLINES = [
    { eyebrow: "Sitafalwadi · Mazgaon", title: "Babji Caterers & Hall" },
    { eyebrow: "Since " + SITE.foundedYear, title: "Food your family will remember." },
    { eyebrow: "Weddings · Pre-wedding · Family", title: "Celebrations, catered with love — Mazgaon, Mumbai." },
  ];

  return (
    <section
      ref={trackRef}
      className={`hero-track ${isMobile || reduced ? "!h-screen" : ""}`}
      data-testid="scroll-hero"
    >
      <div ref={stickyRef} className="hero-sticky bg-maroon-deep">
        <video
          ref={videoRef}
          className="hero-video"
          src={SITE.heroVideo}
          muted
          playsInline
          preload="auto"
          autoPlay={isMobile || reduced}
          loop={isMobile || reduced}
          poster="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=60"
          crossOrigin="anonymous"
        />
        <div className="hero-gradient" />

        <div className="hero-headline-wrap">
          <div className="max-w-3xl">
            {state === 0 && (
              <>
                <div className="hr-eyebrow text-gold text-xs md:text-sm tracking-[0.35em] uppercase mb-3">
                  {HEADLINES[0].eyebrow}
                </div>
                <h1 className="hr-heading font-display text-cream text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-balance">
                  {HEADLINES[0].title}
                </h1>
                <div className="hr-line" aria-hidden />
                <p className="hr-sub text-cream/85 text-base md:text-lg max-w-xl">
                  Weddings, pre-wedding functions &amp; fine dining catering — served with love in Mazgaon since {SITE.foundedYear}.
                </p>
                <div className="hr-cta mt-6 flex flex-wrap gap-4">
                  <button data-testid="hero-book-btn" onClick={bookNow} className="btn-gold-gradient text-sm md:text-base">
                    Book Your Function →
                  </button>
                  <button data-testid="hero-explore-btn" onClick={() => navigate("/catering")} className="btn-outline-cream text-sm">
                    Explore Catering
                  </button>
                </div>
              </>
            )}
            {(state === 1 || state === 2) && (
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
                <button data-testid="hero-book-cta" onClick={bookNow} className="btn-gold-gradient pulse-gold text-base">
                  Book Your Function →
                </button>
              </div>
            )}
          </div>

          {!isMobile && !reduced && state < 3 && (
            <div className="hidden md:flex items-center gap-2 text-cream/70 text-xs tracking-widest uppercase mt-8 animate-fade-in">
              <ArrowDown size={14} /> Scroll to explore
            </div>
          )}
        </div>

        {/* Progress bar */}
        {!isMobile && !reduced && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-cream/10">
            <div className="h-full bg-gold" style={{ width: `${progress * 100}%` }} />
          </div>
        )}
      </div>
    </section>
  );
}
