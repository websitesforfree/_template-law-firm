// ─── Single source of truth for all client content ───────────────────────────
// Edit this file to customize the site. All pages read from here.

export const siteConfig = {
  // Business info
  businessName: "Placeholder Law Group",
  tagline: "Experienced Attorneys Fighting for You",
  description:
    "A results-driven law firm dedicated to protecting your rights and achieving the best possible outcome. We take on the tough cases and keep you informed every step of the way.",

  // Contact
  phone: "(000) 000-0000",
  email: "hello@example.com",
  address: "123 Main St",
  city: "Salt Lake City",
  state: "UT",
  zip: "84101",
  serviceArea: "Greater Salt Lake City area",

  // Services
  services: [
    {
      name: "Personal Injury",
      description: "Car accidents, slip-and-fall, and wrongful death claims. We fight for maximum compensation on a contingency basis.",
    },
    {
      name: "Family Law",
      description: "Divorce, child custody, adoption, and domestic violence matters handled with compassion and strategic advocacy.",
    },
    {
      name: "Estate Planning",
      description: "Wills, trusts, powers of attorney, and healthcare directives to protect your family and legacy.",
    },
    {
      name: "Business Law",
      description: "Entity formation, contracts, employment matters, and dispute resolution for small and mid-size businesses.",
    },
    {
      name: "Criminal Defense",
      description: "Aggressive defense for misdemeanor and felony charges. Your rights matter — we protect them from day one.",
    },
    {
      name: "Real Estate Law",
      description: "Purchase and sale agreements, title disputes, landlord-tenant law, and commercial real estate transactions.",
    },
  ],

  // Design
  primaryColor: "#1E40AF",

  // Social
  instagramUrl: "",
  facebookUrl: "",
  googleBusinessUrl: "",

  // Images
  logoFile: "logo.svg",
  heroFile: "hero.svg",
  galleryFiles: [] as string[],
};
