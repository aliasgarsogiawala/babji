// Central site config — real Babji Caterers details.
export const SITE = {
  name: "Babji Caterers & Hall",
  tagline: "Celebrations, catered with love.",
  location: "Sitafalwadi, Mazgaon, Mumbai 400010",
  addressLines: [
    "Babji Caterers & Hall",
    "Sitafalwadi, Mazgaon",
    "Mumbai 400010, Maharashtra",
  ],

  // Two brothers who run Babji — real numbers.
  owners: [
    { name: "Kasim Vadiwala", role: "Elder brother · Owner", phoneDisplay: "+91 89760 86766", phoneTel: "+918976086766", whatsapp: "918976086766" },
    { name: "Burhan Vadiwala", role: "Younger brother · Owner", phoneDisplay: "+91 96640 74104", phoneTel: "+919664074104", whatsapp: "919664074104" },
  ],
  // Primary contact = elder brother, Kasim.
  phoneDisplay: "+91 89760 86766",
  phoneTel: "+918976086766",
  whatsappNumber: "918976086766",
  email: "hello@babjicaterers.example",
  foundedYear: "1985", // OWNER TO REPLACE if different
  hours: "Open daily · 10:00 AM – 10:00 PM",

  // Google Maps embed (public, no API key) — Mazgaon, Mumbai area
  mapEmbed:
    "https://www.google.com/maps?q=Sitafalwadi%2C%20Mazgaon%2C%20Mumbai%20400010&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Sitafalwadi%2C%20Mazgaon%2C%20Mumbai%20400010",

  heroVideo:
    "https://customer-assets.emergentagent.com/job_a764dbb0-40a6-4d2e-8613-654ecab78d05/artifacts/5t0w1uxc_251512.mp4",
  interviewVideo:
    "https://customer-assets.emergentagent.com/job_a764dbb0-40a6-4d2e-8613-654ecab78d05/artifacts/9lazzf1k_474324.mp4",
};

// Real signature dishes from Babji Caterers (owner-provided photos).
export const SIGNATURE_DISHES = [
  {
    src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/4prjp9p3_587624.jpg.jpeg",
    name: "Babji Special Tandoori Fried Fish",
    tag: "House Special",
    blurb: "Whole fish, tandoor-charred and hand-spiced. Served with mint & lime.",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/l4585ujf_63208.jpg.jpeg",
    name: "Chicken Rollet",
    tag: "Sold Out Regularly",
    blurb: "Hand-rolled chicken, seared to a golden crust, plated on crisp greens.",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/uw25rrk8_74367.jpg.jpeg",
    name: "Sizzler in Pink Cream",
    tag: "Guest Favourite",
    blurb: "House-recipe pink cream sizzler — a Babji showstopper for celebrations.",
  },
];

export const FOOD_GALLERY = [
  { src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/4prjp9p3_587624.jpg.jpeg", alt: "Babji Special Tandoori Fried Fish" },
  { src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/l4585ujf_63208.jpg.jpeg", alt: "Chicken rollet on fresh salad" },
  { src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/uw25rrk8_74367.jpg.jpeg", alt: "Pink cream sizzler by Babji" },
  { src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=70", alt: "Aromatic biryani platter" },
  { src: "https://images.unsplash.com/photo-1588644525273-f37b60d78512?auto=format&fit=crop&w=900&q=70", alt: "Indian thaal spread with breads and curries" },
  { src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=70", alt: "Grilled tandoori spread" },
];

export const HALL_GALLERY = [
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=70", alt: "Wedding hall decorated with warm lights" },
  { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=70", alt: "Reception setup with round tables" },
  { src: "https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=1200&q=70", alt: "Elegant banquet hall setting" },
  { src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=70", alt: "Function hall with floral decor" },
  { src: "https://images.unsplash.com/photo-1530023367847-a683933f4172?auto=format&fit=crop&w=1200&q=70", alt: "Stage decor for pre-wedding function" },
  { src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=70", alt: "Warm banquet dinner setting" },
];

export const HIGHLIGHTS = [
  { src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/4prjp9p3_587624.jpg.jpeg", alt: "Tandoori fried fish" },
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=70", alt: "Decorated hall" },
  { src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/l4585ujf_63208.jpg.jpeg", alt: "Chicken rollet" },
  { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=70", alt: "Reception decor" },
  { src: "https://customer-assets.emergentagent.com/job_festive-hall-mumbai/artifacts/uw25rrk8_74367.jpg.jpeg", alt: "Pink cream sizzler" },
  { src: "https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=900&q=70", alt: "Banquet interior" },
];

export const TESTIMONIALS = [
  {
    quote:
      "Babji catered our nikah — every guest is still talking about the biryani. Warm, generous, on time.",
    name: "Fatima R.",
    role: "Wedding · Mumbai",
  },
  {
    quote:
      "We booked the hall for our mehendi and used their catering. Felt like family, not a vendor.",
    name: "Zainab K.",
    role: "Pre-wedding · Mazgaon",
  },
  {
    quote:
      "Growing up in Sitafalwadi, Babji has fed us at every milestone. Nothing else feels like home.",
    name: "Aliasger P.",
    role: "Family celebration",
  },
];

export const PACKAGES = [
  {
    name: "Classic",
    tagline: "Warm, homely feast for smaller gatherings.",
    priceFrom: "₹—",
    dishes: [
      "2 starters (1 veg · 1 non-veg)",
      "Chicken biryani or mutton pulao",
      "Dal fry & seasonal sabzi",
      "Rotis, salad, chutneys",
      "Kheer or seviyaan",
    ],
    accent: "cream",
  },
  {
    name: "Signature",
    tagline: "Our most-loved menu — the Babji thaal.",
    priceFrom: "₹—",
    dishes: [
      "4 starters (veg + non-veg)",
      "Mutton biryani & butter chicken",
      "Paneer lababdar, mixed dal",
      "Assorted breads, raita, papad",
      "Firni or gulab jamun",
    ],
    accent: "gold",
    featured: true,
  },
  {
    name: "Premium",
    tagline: "A wedding-scale spread with live counters.",
    priceFrom: "₹—",
    dishes: [
      "Welcome mocktails & live chaat",
      "6 starters · 3 mains · biryani",
      "Live tandoor & pasta counter",
      "Assorted breads, curries, sides",
      "Dessert counter with 4 sweets",
    ],
    accent: "maroon",
  },
];

export const EVENT_TAGS = [
  "Weddings",
  "Pre-wedding functions",
  "Family gatherings",
  "Religious & community events",
  "Private parties",
  "Corporate lunches",
];
