# Babji Caterers & Hall — Landing Site PRD

## Original problem statement
Premium mobile-first 3-page site for "Babji Caterers & Hall", a catering business and function hall in Sitafalwadi, Mazgaon, Mumbai 400010. Warm, welcoming, celebratory, trustworthy tone with a premium finish.

## User personas
- **Bride/Groom's family** browsing on mobile — needs to see the hall, sample menu, book fast.
- **Family celebrating milestones** (mehendi, birthday, community thaal) — wants trust + local reputation.
- **Community members / repeat customers** — quick access to phone/WhatsApp/directions.

## Core requirements
- Routes: `/` Home, `/catering` Catering & Menu, `/hall` The Hall & Booking.
- Shared sticky nav (Home, Catering, The Hall, Book Now) + shared footer.
- Scroll-scrubbed cinematic hero on Home (500vh track, sticky video, currentTime driven by scroll with easing). Mobile / iOS / reduced-motion fallback: autoplay muted loop with cycling headlines.
- Framed portrait interview video with tap-to-play + sound on Home.
- Booking form on Hall page → POST /api/bookings (MongoDB); success state + WhatsApp deep-link fallback.
- Google Maps iframe embed for Sitafalwadi, Mazgaon 400010.
- Warm palette: maroon `#6B2D31`, gold `#D4AF37`, cream `#FBF9F6`, charcoal `#2C2C2C`. Fonts: Cormorant Garamond (display), DM Sans (body).
- Lenis smooth scroll; prefers-reduced-motion respected; lazy-loaded images.

## What's been implemented (2026-07-07)
- ✅ Backend: FastAPI `/api/bookings` (POST/GET) with Pydantic validation, MongoDB persistence, timestamp ISO storage.
- ✅ Frontend: React Router shell with Nav, Footer, Home, Catering, Hall.
- ✅ Scroll-scrubbed hero (`ScrollHero.jsx`) with rAF eased seeking, mobile/reduced-motion fallback, progress states 0→3 including CTA end state.
- ✅ Interview player (`InterviewPlayer.jsx`) with tap-to-play, unmuted playback, mute toggle.
- ✅ Booking form with success state + WhatsApp button.
- ✅ Lenis smooth scroll integrated globally.
- ✅ All interactive elements have kebab-case `data-testid` attributes.
- ✅ Testing agent (iter 1): backend 100% / frontend 100%.

## Prioritized backlog
- **P1** — Owner to replace placeholder phone `+91 99999 99999`, WhatsApp `919999999999`, founding year `1985`.
- **P1** — Owner to add real hall photos + food photos (currently Unsplash placeholders).
- **P2** — Package prices are `₹—` placeholders; owner to fill.
- **P2** — Optional email notification on booking (needs Resend/SendGrid API key).
- **P2** — Analytics / booking admin dashboard.
- **P3** — Multi-language (English/Hindi/Gujarati) toggle.
- **P3** — WhatsApp business click-tracking events.

## Next tasks
- Owner review & real content swap (phone, WhatsApp, pricing, photos).
- Wire booking notifications (email/WhatsApp API) once numbers are final.
- SEO refinements (structured data — LocalBusiness schema).
