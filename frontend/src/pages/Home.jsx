import { Link, useNavigate } from "react-router-dom";
import { ChefHat, Building2, Star, ArrowRight, Flame } from "lucide-react";
import ScrollHero from "@/components/ScrollHero";
import InterviewPlayer from "@/components/InterviewPlayer";
import { SITE, FOOD_GALLERY, HALL_GALLERY, HIGHLIGHTS, TESTIMONIALS, SIGNATURE_DISHES } from "@/lib/site";
import { useReveal } from "@/hooks/useReveal";
import HorizontalScroll from "@/components/HorizontalScroll";
import ChickenSpecialsSection from "@/components/ChickenSpecialsSection";
import SpiceParticles from "@/components/SpiceParticles";
import GoldenDivider from "@/components/GoldenDivider";

export default function Home() {
  useReveal();
  const navigate = useNavigate();

  const stats = [
    { label: "Full-service catering", sub: "Weddings · pre-wedding · family" },
    { label: "Hall for functions", sub: "Set for your celebration" },
    { label: `Loved since ${SITE.foundedYear}`, sub: "Sitafalwadi · Mazgaon" },
  ];

  return (
    <div data-testid="home-page">
      <ScrollHero />

      {/* Intro strip */}
      <section className="relative bg-cream">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-end reveal">
            <div>
              <div className="gold-divider mb-6"><span>Est. {SITE.foundedYear}</span></div>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-maroon-deep leading-tight text-balance">
                A family kitchen serving Mazgaon since {SITE.foundedYear}.
              </h2>
            </div>
            <p className="text-charcoal-soft text-lg leading-relaxed">
              Babji is a warm neighbourhood name — a small family setup that grew because
              guests kept coming back for the biryani. Today we cater full weddings and pre-wedding
              functions, and open our own hall for the celebrations that matter most.
            </p>
          </div>
          <div className="mt-12 grid sm:grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="card-warm px-6 py-5 reveal">
                <div className="text-xs tracking-[0.25em] uppercase text-gold-deep mb-1">Babji</div>
                <div className="font-display text-2xl text-maroon-deep">{s.label}</div>
                <div className="text-sm text-charcoal-soft mt-1">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="bg-cream-warm">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="reveal order-2 lg:order-1">
              <div className="gold-divider mb-6 justify-start"><span>Our Story</span></div>
              <h2 className="font-display text-4xl md:text-5xl text-maroon-deep mb-6 text-balance">
                Told by the family who runs it.
              </h2>
              <p className="text-charcoal-soft text-lg leading-relaxed mb-4">
                Two generations, one hall, and a menu that keeps growing with every wedding.
                Hear the family behind Babji talk about how the kitchen started, what they cook
                on the biggest days, and why this community keeps them going.
              </p>
              <p className="text-charcoal-soft text-lg leading-relaxed">
                Tap play — the sound is worth it.
              </p>
            </div>
            <div className="reveal order-1 lg:order-2 flex justify-center">
              <div data-parallax>
              <InterviewPlayer
                src={SITE.interviewVideo}
                poster="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=70"
              />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
          <div className="text-center mb-12 reveal">
            <div className="gold-divider mb-4 max-w-md mx-auto"><span>What We Do</span></div>
            <h2 className="font-display text-4xl md:text-5xl text-maroon-deep text-balance">Two ways to celebrate with us.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Link to="/catering" data-testid="what-catering" className="reveal group relative overflow-hidden rounded-3xl">
              <img src={FOOD_GALLERY[1].src} alt={FOOD_GALLERY[1].alt} className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/95 via-maroon-deep/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-cream">
                <ChefHat className="mb-4 text-gold" />
                <h3 className="font-display text-3xl md:text-4xl mb-2">Catering</h3>
                <p className="text-cream/85 max-w-md mb-4">From an intimate family lunch to a 500-guest wedding — full-service catering, cooked with care.</p>
                <span className="inline-flex items-center gap-2 text-gold">See menu & packages <ArrowRight size={16} /></span>
              </div>
            </Link>

            <Link to="/hall" data-testid="what-hall" className="reveal group relative overflow-hidden rounded-3xl">
              <img src={HALL_GALLERY[0].src} alt={HALL_GALLERY[0].alt} className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/95 via-maroon-deep/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-cream">
                <Building2 className="mb-4 text-gold" />
                <h3 className="font-display text-3xl md:text-4xl mb-2">The Hall</h3>
                <p className="text-cream/85 max-w-md mb-4">Our own hall in Mazgaon — a warm, decor-friendly space perfect for pre-wedding & family functions.</p>
                <span className="inline-flex items-center gap-2 text-gold">See the hall & book <ArrowRight size={16} /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* SIGNATURE DISHES — real Babji favourites */}
      <section className="bg-cream relative">
        <SpiceParticles count={12} />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-20">
          <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6 reveal">
            <div>
              <div className="gold-divider mb-4 justify-start max-w-xs"><span>Signature Dishes</span></div>
              <h2 className="font-display text-4xl md:text-5xl text-maroon-deep leading-tight">
                The three we sell out <span className="italic text-gold-deep">every time.</span>
              </h2>
            </div>
            <p className="text-charcoal-soft max-w-md text-lg">
              Guests come for the biryani and stay for these — the Babji specials we've
              been perfecting for two generations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {SIGNATURE_DISHES.map((d, i) => (
              <article
                key={d.name}
                data-testid={`signature-${i}`}
                className="reveal group relative overflow-hidden rounded-3xl bg-charcoal"
              >
                <img
                  src={d.src}
                  alt={d.name}
                  className="w-full h-[440px] object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="steam-container" aria-hidden>
                  <span className="steam-puff" />
                  <span className="steam-puff" />
                  <span className="steam-puff" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="chip !bg-black/40 !text-gold !border-gold/40 !backdrop-blur">
                    <Flame size={12} /> {d.tag}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                  <div
                    className="font-display text-cream text-4xl md:text-5xl leading-[1.02] italic"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 600, letterSpacing: "-0.01em", textShadow: "0 2px 12px rgba(0,0,0,0.55)" }}
                  >
                    {d.name}
                  </div>
                  <p className="text-cream/85 text-sm mt-3 max-w-sm">{d.blurb}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center reveal">
            <Link to="/catering" data-testid="signature-see-menu" className="btn-primary text-sm">
              See the full menu →
            </Link>
          </div>
        </div>
      </section>

      {/* CHICKEN SPECIALS — full-screen scroll storytelling */}
      <ChickenSpecialsSection />

      {/* HIGHLIGHTS — teddy-style horizontal scroll */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-20 pb-6">
          <div className="mb-6 reveal">
            <div className="gold-divider mb-4 justify-start max-w-xs"><span>Highlights</span></div>
            <h2 className="font-display text-3xl md:text-4xl text-maroon-deep">Recent plates, recent celebrations.</h2>
            <p className="text-charcoal-soft mt-3 max-w-xl">Scroll horizontally through a few moments from our kitchen and hall.</p>
          </div>
        </div>
        <HorizontalScroll className="bg-cream">
          {HIGHLIGHTS.map((img, i) => (
            <figure key={img.src} data-testid={`highlight-card-${i}`} className="overflow-hidden rounded-3xl group relative w-[78vw] sm:w-[440px] h-[520px] bg-charcoal shadow-[0_20px_50px_-25px_rgba(80,29,33,0.35)]">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-6 text-cream">
                <div className="text-xs tracking-[0.25em] uppercase text-gold mb-1">Babji · Mazgaon</div>
                <div className="font-display text-2xl md:text-3xl italic" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.55)" }}>{img.alt}</div>
              </figcaption>
            </figure>
          ))}
        </HorizontalScroll>
        <div className="h-16" />
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-cream-warm">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
          <div className="mb-12 text-center reveal">
            <div className="gold-divider mb-4 max-w-sm mx-auto"><span>Kind Words</span></div>
            <h2 className="font-display text-4xl md:text-5xl text-maroon-deep">From families we've fed.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card-warm p-8 reveal" data-testid={`testimonial-${i}`}>
                <div className="flex gap-1 mb-4 text-gold">
                  {[0,1,2,3,4].map(s => <Star key={s} size={16} fill="currentColor" />)}
                </div>
                <p className="font-display text-2xl text-maroon-deep leading-snug mb-6 text-balance">"{t.quote}"</p>
                <div className="text-sm">
                  <div className="font-semibold text-charcoal">{t.name}</div>
                  <div className="text-charcoal-soft">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="relative overflow-hidden bg-maroon-deep text-cream">
        <div className="grain absolute inset-0" />
        <div className="relative max-w-6xl mx-auto px-5 lg:px-8 py-20 text-center">
          <div className="gold-divider mb-6 max-w-md mx-auto"><span>Let's Cater It</span></div>
          <h2 className="font-display text-4xl md:text-6xl leading-tight mb-6 text-balance">
            Planning a wedding, pre-wedding or family function?
          </h2>
          <p className="text-cream/80 max-w-2xl mx-auto text-lg mb-8">
            Tell us your date and guest count. We'll cook, serve and take care of it all — you just show up and celebrate.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button data-testid="cta-book-now" onClick={() => navigate("/hall#booking")} className="btn-gold-gradient text-base">
              Book Now →
            </button>
            <Link to="/catering" data-testid="cta-menu" className="btn-outline-cream text-sm">See our menu</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
