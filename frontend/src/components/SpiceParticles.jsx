import { useMemo } from "react";

// Floating spice / gold-flake particles for warm background ambience.
// Auto-disabled on mobile via CSS media query.
export default function SpiceParticles({ count = 14, className = "" }) {
  const dots = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const size = 4 + Math.round(Math.random() * 8);
      arr.push({
        left: `${Math.random() * 100}%`,
        size: `${size}px`,
        delay: `${(Math.random() * 12).toFixed(2)}s`,
        duration: `${(14 + Math.random() * 12).toFixed(2)}s`,
        opacity: (0.25 + Math.random() * 0.4).toFixed(2),
      });
    }
    return arr;
  }, [count]);

  return (
    <div className={`spice-field ${className}`} aria-hidden data-testid="spice-particles">
      {dots.map((d, i) => (
        <span
          key={i}
          className="spice-dot"
          style={{
            left: d.left,
            width: d.size,
            height: d.size,
            animationDelay: d.delay,
            animationDuration: d.duration,
            opacity: d.opacity,
          }}
        />
      ))}
    </div>
  );
}
