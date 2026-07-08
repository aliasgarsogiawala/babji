"use client";
import { useEffect, useState, useRef } from "react";
import { toast } from "sonner";
import {
  MapPin, Phone, Clock, Users, Utensils, Sparkles, CheckCircle2, MessageCircle, PartyPopper, Play, Volume2, VolumeX,
} from "lucide-react";
import { SITE, HALL_GALLERY } from "@/lib/site";
import { useReveal } from "@/hooks/useReveal";
import { handleExternalClick } from "@/lib/openExternal";

// Frontend and backend are the same Next.js app now — call the local API route.
const API = "/api";

const FUNCTION_TYPES = [
  "Wedding",
  "Pre-wedding dinner or lunch",
  "Shitabi",
  "Muslim / Bohra event",
  "Birthday celebration",
  "Family function",
  "Get-together party",
  "Religious / community event",
  "Corporate lunch",
  "Other",
];

const initialForm = {
  function_type: "Wedding",
  date: "",
  time: "",
  guests: "",
  name: "",
  phone: "",
  message: "",
};

export default function Hall() {
  useReveal();
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // The App Router keeps the hash out of its router state, so read it directly.
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#booking") {
      const el = document.getElementById("booking");
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
    }
  }, []);

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (!form.name.trim() || !form.phone.trim() || !form.date || !form.time || !form.guests) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        function_type: form.function_type,
        date: form.date,
        time: form.time,
        guests: parseInt(form.guests, 10),
        name: form.name.trim(),
        phone: form.phone.trim(),
        message: form.message || "",
      };
      const res = await fetch(`${API}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setSuccess(true);
      toast.success("Enquiry received — we'll be in touch shortly.");
    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong. Please try WhatsApp or call us directly.");
      toast.error("Could not submit enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const waMessage = encodeURIComponent(
    `Hi Babji Caterers, I'd like to book the hall.\nFunction: ${form.function_type}\nDate: ${form.date || "TBD"}\nTime: ${form.time || "TBD"}\nGuests: ${form.guests || "TBD"}\nName: ${form.name || "—"}`
  );
  const waHref = `https://wa.me/${SITE.whatsappNumber}?text=${waMessage}`;
  const ownerWa = (o) => `https://wa.me/${o.whatsapp}?text=${waMessage}`;

  const includes = [
    { icon: Users, title: "Warm capacity for family functions", body: "Set for family thaals, pre-wedding dinners and community events — with room to breathe." },
    { icon: Utensils, title: "On-site catering", body: "Our own Babji kitchen — no outside vendor headache. From nikah menus to Bohra thaals." },
    { icon: Sparkles, title: "Decor-friendly", body: "Bring your own decorator or use our trusted partners. Stage, mehendi & flower setups welcome." },
    { icon: PartyPopper, title: "Made for celebrations", body: "Shitabi, sangeet, mehendi, birthdays, get-togethers & Muslim / Bohra community events." },
  ];

  return (
    <div data-testid="hall-page" className="pt-20">
      {/* HERO — hall function video plays in background continuously */}
      <section className="relative">
        <HallHeroBackground />
      </section>

      {/* DETAILS */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {includes.map((it, i) => {
              const Icon = it.icon;
              return (
                <div key={i} className="card-warm p-7 reveal" data-testid={`hall-feature-${i}`}>
                  <div className="w-11 h-11 rounded-full bg-cream-warm text-maroon flex items-center justify-center mb-4">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-display text-2xl text-maroon-deep mb-2">{it.title}</h3>
                  <p className="text-sm text-charcoal-soft leading-relaxed">{it.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HALL GALLERY — photos only (video plays continuously in the hero above) */}
      <section className="bg-cream-warm">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
          <div className="mb-10 reveal">
            <div className="gold-divider mb-4 justify-start max-w-xs"><span>The Space</span></div>
            <h2 className="font-display text-4xl md:text-5xl text-maroon-deep">Take a look inside.</h2>
            <p className="text-charcoal-soft mt-3 max-w-xl">From full-house dinners to family thaals — real photos from Babji Hall.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 md:auto-rows-[280px]">
            {HALL_GALLERY.map((item, i) => (
              <div
                key={item.src}
                data-testid={`hall-media-${i}`}
                className={`reveal overflow-hidden rounded-2xl relative bg-charcoal ${i === 0 ? "md:row-span-2 md:col-span-2" : ""}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-cream" id="location">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="reveal">
              <div className="gold-divider mb-4 justify-start max-w-xs"><span>Location</span></div>
              <h2 className="font-display text-4xl md:text-5xl text-maroon-deep mb-6">Find us in Mazgaon.</h2>
              <div className="space-y-4 text-charcoal">
                <div className="flex items-start gap-3">
                  <MapPin className="text-maroon mt-1" size={18} />
                  <div>
                    {SITE.addressLines.map((l) => (<div key={l}>{l}</div>))}
                    <a href={SITE.mapLink} onClick={handleExternalClick(SITE.mapLink)} target="_blank" rel="noopener noreferrer" data-testid="open-maps" className="mt-2 inline-block text-gold-deep hover:underline">Open in Google Maps →</a>
                  </div>
                </div>
                <div className="flex items-center gap-3"><Clock className="text-maroon" size={18} />{SITE.hours}</div>

                <div className="pt-2">
                  <div className="text-xs tracking-[0.3em] uppercase text-gold-deep mb-3">Speak to the Owners</div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {SITE.owners.map((o, i) => (
                      <div key={o.name} data-testid={`owner-card-${i}`} className="card-warm p-4">
                        <div className="font-display text-xl text-maroon-deep leading-tight">{o.name}</div>
                        <div className="text-xs text-charcoal-soft mb-2">{o.role}</div>
                        <a href={`tel:${o.phoneTel}`} data-testid={`owner-call-${i}`} className="flex items-center gap-2 text-sm text-charcoal hover:text-maroon transition-colors">
                          <Phone size={14} className="text-maroon" />{o.phoneDisplay}
                        </a>
                        <a
                          data-testid={`owner-wa-${i}`}
                          href={`https://wa.me/${o.whatsapp}?text=${encodeURIComponent("Hi Babji! I'd like to enquire about a function at the hall.")}`}
                          onClick={handleExternalClick(`https://wa.me/${o.whatsapp}?text=${encodeURIComponent("Hi Babji! I'd like to enquire about a function at the hall.")}`)}
                          target="_blank" rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#0f9d58] hover:underline"
                        >
                          <MessageCircle size={12} /> WhatsApp {o.name.split(" ")[0]}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-xs text-charcoal-soft mt-6">Reach either brother — Kasim (elder) or Burhan (younger). Both handle bookings.</p>
            </div>
            <div className="reveal rounded-3xl overflow-hidden border border-cream-warm shadow-xl aspect-video">
              <iframe
                data-testid="map-embed"
                title="Babji Caterers & Hall location on Google Maps"
                src={SITE.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="bg-maroon-deep text-cream relative overflow-hidden">
        <div className="grain absolute inset-0" />
        <div className="relative max-w-6xl mx-auto px-5 lg:px-8 py-20">
          <div className="max-w-2xl mb-10 reveal">
            <div className="gold-divider mb-4 justify-start max-w-xs"><span>Book the Hall</span></div>
            <h2 className="font-display text-4xl md:text-5xl mb-4 text-balance">Tell us about your celebration.</h2>
            <p className="text-cream/80">Share a few details and we'll confirm availability. Prefer to chat? Book on WhatsApp.</p>
          </div>

          {success ? (
            <div data-testid="booking-success" className="bg-cream text-charcoal rounded-3xl p-10 max-w-2xl">
              <div className="w-14 h-14 rounded-full bg-gold text-maroon-deep flex items-center justify-center mb-5">
                <CheckCircle2 size={28} />
              </div>
              <h3 className="font-display text-3xl text-maroon-deep mb-3">Thank you — we've got it.</h3>
              <p className="text-charcoal-soft mb-6">
                Our team will call you back within a day at <span className="font-medium text-charcoal">{form.phone}</span> to confirm your <span className="font-medium">{form.function_type.toLowerCase()}</span> on <span className="font-medium">{form.date}</span>.
              </p>
              <div className="flex flex-wrap gap-3">
                <a data-testid="booking-success-wa" href={waHref} onClick={handleExternalClick(waHref)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                  <MessageCircle size={16} /> Chat on WhatsApp
                </a>
                <button data-testid="booking-reset" onClick={() => { setSuccess(false); setForm(initialForm); }} className="btn-outline-cream !text-maroon !border-maroon">
                  Send another enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="grid lg:grid-cols-2 gap-10" data-testid="booking-form">
              <div className="bg-cream/5 backdrop-blur rounded-3xl p-6 md:p-8 border border-cream/10 space-y-5">
                <Field label="Function type">
                  <select
                    data-testid="field-function-type"
                    className="input-dark"
                    value={form.function_type}
                    onChange={onChange("function_type")}
                  >
                    {FUNCTION_TYPES.map((t) => (<option key={t}>{t}</option>))}
                  </select>
                </Field>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Date">
                    <input data-testid="field-date" type="date" required className="input-dark" value={form.date} onChange={onChange("date")} />
                  </Field>
                  <Field label="Time">
                    <input data-testid="field-time" type="time" required className="input-dark" value={form.time} onChange={onChange("time")} />
                  </Field>
                </div>
                <Field label="Number of guests">
                  <input data-testid="field-guests" type="number" min="1" placeholder="e.g., 120" required className="input-dark" value={form.guests} onChange={onChange("guests")} />
                </Field>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Your name">
                    <input data-testid="field-name" type="text" placeholder="Full name" required className="input-dark" value={form.name} onChange={onChange("name")} />
                  </Field>
                  <Field label="Phone">
                    <input data-testid="field-phone" type="tel" placeholder="+91 XXXXX XXXXX" required className="input-dark" value={form.phone} onChange={onChange("phone")} />
                  </Field>
                </div>
                <Field label="Anything else? (optional)">
                  <textarea data-testid="field-message" rows="3" className="input-dark resize-none" value={form.message} onChange={onChange("message")} placeholder="Menu preferences, decor needs, dietary notes…" />
                </Field>

                {errorMsg && <div data-testid="booking-error" className="text-sm text-gold">{errorMsg}</div>}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button data-testid="booking-submit" type="submit" disabled={submitting} className="btn-gold text-base disabled:opacity-70">
                    {submitting ? "Sending…" : "Submit Enquiry"}
                  </button>
                </div>

                <div className="pt-3">
                  <div className="text-xs tracking-[0.3em] uppercase text-cream/70 mb-2">Or book directly on WhatsApp</div>
                  <div className="flex flex-wrap gap-2">
                    {SITE.owners.map((o, i) => (
                      <a
                        key={o.whatsapp}
                        data-testid={i === 0 ? "booking-wa" : `booking-wa-${i}`}
                        href={ownerWa(o)}
                        onClick={handleExternalClick(ownerWa(o))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp !py-2.5 !px-4 text-sm"
                      >
                        <MessageCircle size={15} /> WhatsApp {o.name.split(" ")[0]}
                      </a>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-cream/60">By enquiring, you agree that our team may contact you back on this number.</p>
              </div>

              <aside className="hidden lg:block reveal">
                <div className="sticky top-28 rounded-3xl overflow-hidden">
                  <img src={HALL_GALLERY[2].src} alt="Community thaal at Babji Hall" className="w-full h-[520px] object-cover" />
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-xs tracking-[0.25em] uppercase text-cream/70 mb-1.5 block">{label}</span>
      {children}
      <style>{`
        .input-dark { width: 100%; padding: 0.85rem 1rem; border-radius: 0.9rem; background: rgba(251,249,246,0.06); color: #FBF9F6;
          border: 1px solid rgba(251,249,246,0.16); font-family: 'Hanken Grotesk', sans-serif; font-size: 1rem; outline: none; transition: border-color .2s, background-color .2s; }
        .input-dark::placeholder { color: rgba(251,249,246,0.45); }
        .input-dark:focus { border-color: #D4AF37; background: rgba(251,249,246,0.1); }
        .input-dark option { color: #2C2C2C; background: #FBF9F6; }
        .input-dark[type="date"]::-webkit-calendar-picker-indicator, .input-dark[type="time"]::-webkit-calendar-picker-indicator { filter: invert(1) opacity(0.7); cursor: pointer; }
      `}</style>
    </label>
  );
}


function HallHeroBackground() {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [showTip, setShowTip] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
    // Hide the "tap for sound" tip after a few seconds
    const t = setTimeout(() => setShowTip(false), 6000);
    return () => clearTimeout(t);
  }, []);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    setMuted(next);
    if (!next) {
      // ensure it keeps playing after unmuting
      v.play().catch(() => {
        v.muted = true;
        setMuted(true);
      });
    }
    setShowTip(false);
  };

  return (
    <div className="relative h-[70vh] min-h-[500px] overflow-hidden bg-maroon-deep">
      <video
        ref={videoRef}
        src={SITE.hallVideo}
        poster="https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/dewhusvo_crowded.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        aria-label="Live function at Babji Hall"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-deep/70 via-maroon-deep/45 to-maroon-deep/90" />
      <div className="grain absolute inset-0" />

      <div className="relative max-w-5xl mx-auto px-5 lg:px-8 h-full flex flex-col justify-end pb-16 text-cream">
        <div className="gold-divider mb-5 max-w-xs"><span>The Hall</span></div>
        <h1 className="font-display text-5xl md:text-7xl leading-[1.05] mb-4 text-balance">
          Our hall — set for your celebration.
        </h1>
        <p className="max-w-2xl text-cream/85 text-lg">
          A warm, decor-friendly hall in Sitafalwadi, Mazgaon — with on-site catering from
          the same family kitchen you already love.
        </p>
      </div>

      {/* Unmute toggle */}
      <button
        onClick={toggleMute}
        data-testid="hall-hero-mute-toggle"
        aria-label={muted ? "Unmute video" : "Mute video"}
        className="absolute top-24 right-5 lg:top-28 lg:right-8 w-12 h-12 rounded-full bg-black/50 backdrop-blur text-cream flex items-center justify-center hover:bg-black/70 transition-colors ring-1 ring-cream/20"
      >
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
      {showTip && muted && (
        <button
          onClick={toggleMute}
          className="absolute top-24 right-20 lg:top-28 lg:right-24 hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-full bg-black/45 text-cream text-xs backdrop-blur hover:bg-black/60 transition-colors animate-fade-in"
        >
          <Volume2 size={12} /> Tap for sound
        </button>
      )}
    </div>
  );
}

function HallVideoTile({ src, poster, alt, heightClass }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  const start = (e) => {
    e.stopPropagation();
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    const p = v.play();
    if (p && p.then) {
      p.then(() => setPlaying(true)).catch(() => {
        v.muted = true;
        v.play().then(() => setPlaying(true)).catch(() => {});
      });
    } else {
      setPlaying(true);
    }
  };

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        controls={playing}
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        className={`w-full ${heightClass} object-cover`}
        aria-label={alt}
      />
      {!playing && (
        <button
          onClick={start}
          data-testid="hall-video-play"
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/60 via-black/25 to-black/40 hover:from-black/40 hover:to-black/30 transition-colors"
          aria-label="Play hall video"
        >
          <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-cream/90 text-maroon flex items-center justify-center shadow-lg">
            <Play size={26} fill="currentColor" />
          </span>
          <span className="absolute bottom-4 left-4 chip !bg-black/50 !text-cream !border-cream/20">
            <Play size={12} /> Watch a live function
          </span>
        </button>
      )}
    </>
  );
}
