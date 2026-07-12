import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

const SEEN_KEY = "babji-intro-seen";

export default function IntroExperience() {
  const [active, setActive] = useState(() => !sessionStorage.getItem(SEEN_KEY));
  const [phase, setPhase] = useState("preloader");
  const [progress, setProgress] = useState(0);
  const [needsTap, setNeedsTap] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  const [fading, setFading] = useState(false);
  const videoRef = useRef(null);
  const doneRef = useRef(false);
  const failedRef = useRef(false);

  useEffect(() => {
    if (!active) document.documentElement.classList.add("intro-done");
  }, [active]);

  const finish = (persist = true) => {
    if (doneRef.current) return;
    doneRef.current = true;
    if (persist) sessionStorage.setItem(SEEN_KEY, "1");
    try { videoRef.current?.pause(); } catch (e) { /* noop */ }
    document.documentElement.classList.add("intro-done");
    setFading(true);
    setTimeout(() => setActive(false), 950);
  };

  useEffect(() => {
    if (!active || phase !== "preloader") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const dur = 2500;
    let raf;
    const tick = (now) => {
      const t = Math.min((now - start) / dur, 1);
      setProgress(t);
      if (t < 1) raf = requestAnimationFrame(tick);
      else if (reduced || failedRef.current) finish(!failedRef.current);
      else setPhase("video");
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, phase]);

  useEffect(() => {
    if (!active || phase !== "video") return;
    const v = videoRef.current;
    if (!v) { finish(); return; }
    v.muted = false;
    v.volume = 1;
    const attempt = v.play();
    if (attempt?.catch) attempt.catch(() => setNeedsTap(true));
    const t = setTimeout(() => setShowSkip(true), 2000);
    return () => clearTimeout(t);
  }, [active, phase]);

  const enterWithSound = () => {
    const v = videoRef.current;
    if (!v) return finish();
    v.muted = false;
    v.currentTime = 0;
    v.play().catch(finish);
    setNeedsTap(false);
  };

  const onVideoError = () => {
    failedRef.current = true;
    if (phase === "video") finish(false);
  };

  if (!active) return null;

  return (
    <div className={`intro-overlay ${fading ? "fading" : ""}`} data-testid="intro-overlay">
      <div className={`intro-video-stage ${phase === "video" ? "on" : ""}`}>
        <video
          ref={videoRef}
          src={SITE.brandVideo}
          playsInline
          preload="auto"
          onEnded={() => finish()}
          onError={onVideoError}
        />
      </div>

      {phase === "preloader" && (
        <div className="pre-wrap" data-testid="intro-preloader">
          <div className="pre-logo-wrap">
            <div className="pre-glow" aria-hidden />
            <div className="pre-logo">
              <img src={SITE.brandLogo} alt="Babji Caterers" />
            </div>
          </div>
          <div className="pre-since">Since {SITE.foundedYear}</div>
          <div className="pre-tag">Preparing Your Culinary Experience…</div>
          <div className="pre-line">
            <span className="pre-line-fill" style={{ transform: `scaleX(${progress})` }} />
          </div>
        </div>
      )}

      {phase === "video" && needsTap && (
        <button className="enter-experience" data-testid="enter-experience-btn" onClick={enterWithSound}>
          Enter the Babji Experience
        </button>
      )}

      {phase === "video" && showSkip && (
        <button className="skip-intro" data-testid="skip-intro-btn" onClick={finish}>
          Skip Intro
        </button>
      )}
    </div>
  );
}
