"use client";
import Link from "next/link";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import { handleExternalClick } from "@/lib/openExternal";

export default function Footer() {
  const year = new Date().getFullYear();
  const waHref = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    "Hi Babji Caterers, I'd like to enquire about a function."
  )}`;

  return (
    <footer data-testid="site-footer" className="relative bg-maroon-deep text-cream">
      <div className="grain absolute inset-0" />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-16 grid gap-12 lg:grid-cols-4">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#0f3a2e] ring-1 ring-gold/40 shadow-lg">
              <img src={SITE.brandLogo} alt="Babji Caterers logo" className="w-full h-full object-cover scale-[2.1] object-[50%_38%]" />
            </div>
            <div>
              <div className="font-display text-3xl leading-none">Babji Caterers & Hall</div>
              <div className="text-xs tracking-[0.3em] uppercase text-cream/70 mt-1">Since {SITE.foundedYear} · Mazgaon, Mumbai</div>
            </div>
          </div>
          <p className="text-cream/80 max-w-md text-sm leading-relaxed">
            Full-service catering and a warm function hall — trusted by families in Mazgaon
            for weddings, pre-wedding functions and community celebrations since {SITE.foundedYear}.
          </p>
          <a data-testid="footer-wa" href={waHref} onClick={handleExternalClick(waHref)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !py-2.5 !px-4 text-sm">
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
        </div>

        <div className="space-y-3">
          <div className="text-xs tracking-[0.3em] uppercase text-gold">Visit</div>
          <div className="flex items-start gap-3 text-sm text-cream/85">
            <MapPin size={16} className="mt-0.5 text-gold" />
            <div>
              {SITE.addressLines.map((l) => (
                <div key={l}>{l}</div>
              ))}
              <a href={SITE.mapLink} onClick={handleExternalClick(SITE.mapLink)} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-gold hover:underline">Open in Maps →</a>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm text-cream/85"><Clock size={16} className="text-gold" />{SITE.hours}</div>
          <div className="pt-1 space-y-1.5">
            {SITE.owners.map((o, i) => (
              <a key={o.name} href={`tel:${o.phoneTel}`} data-testid={`footer-owner-${i}`} className="flex items-center gap-3 text-sm text-cream/85 hover:text-gold transition-colors">
                <Phone size={14} className="text-gold" />
                <span><span className="text-cream">{o.name.split(" ")[0]}</span> · {o.phoneDisplay}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="text-xs tracking-[0.3em] uppercase text-gold">Explore</div>
          <div className="flex flex-col gap-2 text-sm">
            <Link data-testid="footer-home" href="/" className="hover:text-gold transition-colors">Home</Link>
            <Link data-testid="footer-catering" href="/catering" className="hover:text-gold transition-colors">Catering & Menu</Link>
            <Link data-testid="footer-hall" href="/hall" className="hover:text-gold transition-colors">The Hall & Booking</Link>
          </div>
        </div>
      </div>

      <div className="relative border-t border-cream/15">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/60">
          <div>© {year} Babji Caterers & Hall. Made with love in Mazgaon.</div>
          <div>Kasim: +91 89760 86766 · Burhan: +91 96640 74104</div>
        </div>
      </div>
    </footer>
  );
}
