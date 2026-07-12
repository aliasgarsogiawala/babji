import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import GoldenDivider from "@/components/GoldenDivider";

// 5 owner-provided chicken specials, alternating positions.
export const CHICKEN_SPECIALS = [
  {
    src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/rhys31sq_58050.webp",
    name: "Cheesy Chicken Sizzler Platter",
    eyebrow: "Signature 01",
    blurb: "Golden fried chicken bites drenched in our creamy cheese sauce, plated beside a molten-cheese burger and hand-cut fries. A meal in itself.",
    align: "left",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/l9ocre3a_58202.png",
    name: "Chicken in Saffron Cream, Crushed Cabbage & Nachos",
    eyebrow: "Signature 02",
    blurb: "Slow-cooked chicken in a house saffron-cream, spiked with red chilli oil, pearls of yogurt and coriander — served over crushed purple cabbage with warm nachos.",
    align: "right",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/ifi16hkt_64594%20%281%29.jpg",
    name: "Steak Garlic Mayo Chicken with Exotic Fresh Veggies",
    eyebrow: "Signature 03",
    blurb: "Steak-style seared chicken glazed in garlic mayo and folded through iceberg, broccoli and carrot — a light, celebratory plate for weddings.",
    align: "left",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/owxvexsp_949388%20%281%29.png",
    name: "Chicken in White Wine Cream & Charred Corn",
    eyebrow: "Signature 04",
    blurb: "Tender chicken finished in a delicate white-wine cream, showered with fresh herbs and black sesame — paired with our smoky charred corn on a gold platter.",
    align: "right",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/aocl4mty_949418.png",
    name: "Crispy Chicken with Pudina Yogurt & Baby Potatoes",
    eyebrow: "Signature 05",
    blurb: "Panko-crusted chicken tossed in cool pudina-yogurt with black sesame, plated with slow-roasted baby potatoes and iceberg. Crunch meets calm.",
    align: "center",
  },
];

export default function ChickenSpecialsSection() {
  const navigate = useNavigate();
  return (
    <section data-testid="chicken-specials" className="chicken-story bg-[#1F150F] relative overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-5 lg:px-8 pt-20 pb-8 text-center">
        <div className="text-xs tracking-[0.35em] uppercase text-gold mb-4">Our Signature</div>
        <h2 className="font-display text-cream text-5xl md:text-7xl leading-[1.02] text-balance mb-4">
          Chicken Specials
        </h2>
        <p className="text-cream/70 max-w-2xl mx-auto">
          Five plates that guests ask for by name. Scroll through the ones we've been perfecting since 1965.
        </p>
        <div className="mt-10">
          <GoldenDivider label="Scroll to explore" />
        </div>
      </div>

      {CHICKEN_SPECIALS.map((c, i) => (
        <ChickenPanel key={c.src} item={c} index={i} isLast={i === CHICKEN_SPECIALS.length - 1} />
      ))}

      {/* End CTA */}
      <div className="relative py-24 px-5 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <GoldenDivider label="Ready to Serve" className="mb-8" />
          <h3 className="font-display text-cream text-4xl md:text-6xl leading-[1.05] mb-6 text-balance">
            Ready to serve these delicacies at your event?
          </h3>
          <p className="text-cream/70 mb-10 max-w-xl mx-auto">
            Tell us the date and guest count. We'll cook these for you — plus a menu shaped around your celebration.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              data-testid="chicken-cta-book"
              onClick={() => navigate("/hall#booking")}
              className="btn-gold-gradient text-base"
            >
              Book Catering →
            </button>
            <button
              data-testid="chicken-cta-menu"
              onClick={() => navigate("/catering")}
              className="btn-outline-cream text-sm"
            >
              View Full Menu
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChickenPanel({ item, index, isLast }) {
  const mediaRef = useRef(null);
  const copyRef = useRef(null);
  const [imgOffset, setImgOffset] = useState(0);
  const [txtOffset, setTxtOffset] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 900px)").matches;
    if (r || isMobile) {
      setReduced(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && mediaRef.current) {
            mediaRef.current.classList.add("in");
            copyRef.current?.classList.add("in");
          }
        });
      },
      { threshold: 0.25 }
    );
    if (mediaRef.current) io.observe(mediaRef.current);

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const el = mediaRef.current;
        if (!el) { raf = 0; return; }
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        // progress within viewport: 0 when entering top, 0.5 when centered, 1 when leaving
        const centerDist = (rect.top + rect.height / 2) - vh / 2;
        // Parallax: image slower (0.2), text faster (0.35)
        setImgOffset(centerDist * -0.2);
        setTxtOffset(centerDist * -0.35);
        // Leaving state: image scaled up + slightly dimmed once mostly past
        const past = rect.top < -rect.height * 0.15;
        setLeaving(past);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const alignment = item.align; // left | right | center

  return (
    <>
      <div className="chicken-panel" data-testid={`chicken-panel-${index}`}>
        <div
          className={`w-full grid gap-8 md:gap-16 items-center ${
            alignment === "center"
              ? "md:grid-cols-1 place-items-center text-center"
              : "md:grid-cols-2"
          }`}
        >
          {/* MEDIA */}
          <div
            className={`${
              alignment === "right" ? "md:order-2" : ""
            } ${alignment === "center" ? "md:order-1" : ""} flex justify-center`}
            style={reduced ? undefined : { transform: `translate3d(0, ${imgOffset}px, 0)` }}
          >
            <div ref={mediaRef} className={`chicken-media ${leaving ? "leaving" : ""}`}>
              <img src={item.src} alt={item.name} loading="lazy" />
            </div>
          </div>

          {/* COPY */}
          <div
            ref={copyRef}
            className={`chicken-copy ${alignment === "center" ? "md:max-w-2xl md:mx-auto md:order-2" : ""} ${
              alignment === "right" ? "md:order-1" : ""
            }`}
            style={reduced ? undefined : { transform: `translate3d(0, ${txtOffset}px, 0)` }}
          >
            <div className="text-[0.65rem] md:text-xs tracking-[0.4em] uppercase text-gold mb-4">{item.eyebrow}</div>
            <h3 className="font-display text-cream text-4xl md:text-6xl leading-[1.03] mb-5 text-balance">
              {item.name}
            </h3>
            <p className="text-cream/75 text-base md:text-lg leading-relaxed max-w-lg">
              {item.blurb}
            </p>
            <div className="mt-6 inline-flex items-center gap-3 text-gold text-sm">
              <span className="w-8 h-px bg-gold" />
              <span className="tracking-[0.25em] uppercase">Babji Special</span>
            </div>
          </div>
        </div>
      </div>

      {!isLast && (
        <div className="max-w-4xl mx-auto px-5 py-6">
          <GoldenDivider />
        </div>
      )}
    </>
  );
}
