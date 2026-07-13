import { useNavigate } from "react-router-dom";
import { CheckCircle2, MessageCircle, Sparkles, Utensils, CalendarCheck } from "lucide-react";
import { FOOD_GALLERY, EVENT_TAGS, PACKAGES, SITE } from "@/lib/site";
import { useReveal } from "@/hooks/useReveal";
import { handleExternalClick } from "@/lib/openExternal";
import HorizontalScroll from "@/components/HorizontalScroll";
import ChickenSpecialsSection from "@/components/ChickenSpecialsSection";

export default function Catering() {
  useReveal();
  const navigate = useNavigate();

  return (
    <div data-testid="catering-page" className="pt-20">
      {/* Header band */}
      <section className="relative">
        <div className="relative h-[52vh] min-h-[380px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1900&q=70"
            alt="Grilled kebabs and Indian catering spread"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-maroon-deep/70 via-maroon-deep/50 to-maroon-deep/80" />
          <div className="grain absolute inset-0" />
          <div className="relative max-w-5xl mx-auto px-5 lg:px-8 h-full flex flex-col justify-end pb-14 text-cream">
            <div className="gold-divider mb-5 max-w-xs"><span>Catering</span></div>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.05] mb-4 text-balance">Cooked with care. Served with love.</h1>
            <p className="max-w-2xl text-cream/85 text-lg">
              Full-service catering for weddings, pre-wedding events, family gatherings and
              community celebrations — with menus that feel like home.
            </p>
          </div>
        </div>
      </section>

      {/* What we cater */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16">
          <div className="reveal">
            <div className="gold-divider mb-4 justify-start max-w-xs"><span>What we cater</span></div>
            <h2 className="font-display text-4xl md:text-5xl text-maroon-deep mb-8">Any celebration, any size.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {EVENT_TAGS.map((t) => (
              <span key={t} className="chip reveal" data-testid={`event-tag-${t.replace(/\s+/g, '-').toLowerCase()}`}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES — teddy-style horizontal scroll */}
      <section className="bg-cream-warm">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-20 pb-6">
          <div className="text-center mb-8 reveal">
            <div className="gold-divider mb-4 max-w-sm mx-auto"><span>Menu & Packages</span></div>
            <h2 className="font-display text-4xl md:text-5xl text-maroon-deep text-balance">Three ways to feast.</h2>
            <p className="text-charcoal-soft mt-4 max-w-2xl mx-auto">Scroll to explore each package — prices are placeholders and are tailored during the tasting.</p>
          </div>
        </div>
        <HorizontalScroll className="bg-cream-warm">
          {PACKAGES.map((p) => (
            <div
              key={p.name}
              data-testid={`package-${p.name.toLowerCase()}`}
              className={`card-warm p-8 flex flex-col w-[86vw] sm:w-[440px] h-[540px] ${p.featured ? "ring-2 ring-gold shadow-[0_20px_60px_-20px_rgba(212,175,55,0.55)]" : ""}`}
            >
              {p.featured && (
                <span className="self-start chip !bg-gold/20 !text-gold-deep !border-gold/30 mb-4">
                  <Sparkles size={12} /> Most loved
                </span>
              )}
              <h3 className="font-display text-3xl text-maroon-deep">{p.name}</h3>
              <p className="text-charcoal-soft mt-2 mb-6">{p.tagline}</p>
              <div className="text-sm text-charcoal-soft mb-1">Price from</div>
              <div className="font-display text-4xl text-maroon-deep mb-5">{p.priceFrom}<span className="text-base text-charcoal-soft"> / plate</span></div>
              <ul className="space-y-2.5 mb-6">
                {p.dishes.map((d) => (
                  <li key={d} className="flex gap-3 text-sm text-charcoal">
                    <CheckCircle2 size={18} className="text-gold-deep flex-none mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <button
                data-testid={`package-cta-${p.name.toLowerCase()}`}
                onClick={() => navigate("/hall#booking")}
                className={p.featured ? "btn-gold-gradient mt-auto" : "btn-primary mt-auto"}
              >
                Enquire for {p.name}
              </button>
            </div>
          ))}
        </HorizontalScroll>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-6 pb-16">
          <p className="text-center text-xs text-charcoal-soft">
            ₹ placeholders — owner to replace with final per-plate pricing.
          </p>
        </div>
      </section>

      {/* SAMPLE DISHES — teddy-style horizontal scroll */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-20 pb-6">
          <div className="mb-10 reveal">
            <div className="gold-divider mb-4 justify-start max-w-xs"><span>Sample dishes</span></div>
            <h2 className="font-display text-4xl md:text-5xl text-maroon-deep">A taste of what we cook.</h2>
            <p className="text-charcoal-soft mt-3 max-w-xl">Scroll horizontally through the plates we serve at Babji celebrations.</p>
          </div>
        </div>
        <HorizontalScroll className="bg-cream">
          {FOOD_GALLERY.map((img) => (
            <figure key={img.src} data-testid="sample-dish-card" className="overflow-hidden rounded-3xl group relative w-[80vw] sm:w-[460px] h-[560px] bg-charcoal shadow-[0_20px_50px_-25px_rgba(80,29,33,0.35)]">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-6 text-cream font-display text-2xl italic" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>{img.alt}</figcaption>
            </figure>
          ))}
        </HorizontalScroll>
        <div className="h-20" />
      </section>

      {/* CHICKEN SPECIALS — full-screen scroll storytelling */}
      <ChickenSpecialsSection />

      {/* HOW IT WORKS */}
      <section className="bg-cream-warm">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 py-20">
          <div className="text-center mb-14 reveal">
            <div className="gold-divider mb-4 max-w-sm mx-auto"><span>How it works</span></div>
            <h2 className="font-display text-4xl md:text-5xl text-maroon-deep">Three simple steps.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: MessageCircle, title: "Enquire", body: "Tell us your date, guest count and function type — via the booking form or WhatsApp." },
              { icon: Utensils, title: "Tasting & Plan", body: "We meet, sample the menu, and shape a package around your celebration and budget." },
              { icon: CalendarCheck, title: "We cater your day", body: "Our team handles cooking, setup and service — you just show up and enjoy." },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="card-warm p-8 reveal" data-testid={`step-${i+1}`}>
                  <div className="w-12 h-12 rounded-full bg-maroon text-cream flex items-center justify-center mb-5">
                    <Icon size={20} />
                  </div>
                  <div className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-2">Step {i+1}</div>
                  <h3 className="font-display text-2xl text-maroon-deep mb-3">{s.title}</h3>
                  <p className="text-charcoal-soft text-sm leading-relaxed">{s.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-maroon-deep text-cream">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 py-20 text-center">
          <h2 className="font-display text-4xl md:text-5xl mb-4 text-balance">Ready to plan the menu?</h2>
          <p className="text-cream/80 mb-8 max-w-2xl mx-auto">
            Share a few details and we'll get back with pricing and a tasting slot.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button data-testid="catering-cta-book" onClick={() => navigate("/hall#booking")} className="btn-gold-gradient">Book Now →</button>
            <a
              data-testid="catering-cta-wa"
              href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent("Hi Babji! I'd like to enquire about catering.")}`}
              onClick={handleExternalClick(`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent("Hi Babji! I'd like to enquire about catering.")}`)}
              target="_blank" rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle size={16} /> WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
