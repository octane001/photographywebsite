export const blurDataUrl =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMiIgaGVpZ2h0PSIxMiI+PHJlY3Qgd2lkdGg9IjEyIiBoZWlnaHQ9IjEyIiBmaWxsPSIjZjVmM2VmIi8+PC9zdmc+";

export const site = {
  name: "Aryan Mehta",
  tagline: "Capturing light. Telling stories.",
  location: "Mumbai, India",
  email: "hello@aryanmehta.studio",
  phone: "+91 98765 43210",
  instagram: "https://www.instagram.com/",
  youtube: "https://www.youtube.com/",
  whatsapp:
    "https://wa.me/919876543210?text=Hi%20Aryan%2C%20I%27d%20love%20to%20book%20a%20shoot."
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" }
] as const;

export const heroImage = {
  src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=85&w=2400",
  alt: "Photographer holding a camera in soft natural light"
};

export const aboutImage = {
  src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=85&w=1400",
  alt: "Portrait of photographer Aryan Mehta"
};

export const portfolioFilters = [
  "All",
  "Photography",
  "Videography",
  "Events",
  "Portraits"
] as const;

export type PortfolioFilter = (typeof portfolioFilters)[number];
export type PortfolioTag = Exclude<PortfolioFilter, "All">;
export type PortfolioSpan = "standard" | "wide" | "tall";

export type PortfolioItem = {
  title: string;
  category: PortfolioTag;
  tags: PortfolioTag[];
  src: string;
  alt: string;
  span: PortfolioSpan;
};

export const portfolioItems: PortfolioItem[] = [
  {
    title: "Monsoon Vows",
    category: "Events",
    tags: ["Photography", "Events"],
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=85&w=1400",
    alt: "A couple photographed during an intimate wedding ceremony",
    span: "tall"
  },
  {
    title: "Morning Light",
    category: "Portraits",
    tags: ["Photography", "Portraits"],
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=85&w=1400",
    alt: "Editorial portrait in soft daylight",
    span: "standard"
  },
  {
    title: "Slow Cinema",
    category: "Videography",
    tags: ["Videography"],
    src: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=85&w=1600",
    alt: "Film camera and production setup",
    span: "wide"
  },
  {
    title: "Haldi Afternoon",
    category: "Events",
    tags: ["Photography", "Events"],
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=85&w=1400",
    alt: "Wedding guests celebrating in warm afternoon light",
    span: "standard"
  },
  {
    title: "City Session",
    category: "Portraits",
    tags: ["Photography", "Portraits"],
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=85&w=1400",
    alt: "Outdoor portrait session in the city",
    span: "standard"
  },
  {
    title: "Brand Film",
    category: "Videography",
    tags: ["Videography"],
    src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=85&w=1400",
    alt: "Camera prepared for a brand film shoot",
    span: "tall"
  },
  {
    title: "After Hours",
    category: "Events",
    tags: ["Videography", "Events"],
    src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=85&w=1600",
    alt: "Live event photographed from the audience",
    span: "wide"
  },
  {
    title: "Quiet Editorial",
    category: "Portraits",
    tags: ["Photography", "Portraits"],
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=85&w=1400",
    alt: "Minimal studio portrait with a calm expression",
    span: "standard"
  }
];

export const stats = [
  { value: "120+", label: "shoots" },
  { value: "5", label: "years" },
  { value: "3", label: "cities" }
] as const;

export type ServicePackage = {
  name: string;
  description: string;
  includes: string[];
  price: string;
  highlighted?: boolean;
};

export const services: ServicePackage[] = [
  {
    name: "Essential",
    description: "A focused session for portraits, intimate moments, or a crisp personal refresh.",
    includes: ["90-minute shoot", "35 edited photographs", "Private online gallery"],
    price: "₹15,000"
  },
  {
    name: "Signature",
    description: "The balanced choice for couples, events, and stories that need breathing room.",
    includes: ["Half-day coverage", "90 edited photographs", "Short highlight film"],
    price: "₹28,000",
    highlighted: true
  },
  {
    name: "Premium",
    description: "Fuller coverage for weddings, brand films, and multi-location visual stories.",
    includes: ["Full-day coverage", "180 edited photographs", "Cinematic 3-minute film"],
    price: "₹50,000"
  }
];

export const testimonials = [
  {
    quote:
      "Aryan found the exact stillness inside our very loud wedding day. The photos feel like memory, not performance.",
    name: "Naina & Rohan",
    detail: "Wedding, Mumbai"
  },
  {
    quote:
      "He made our brand film feel warm and human. Every frame had intention without ever feeling staged.",
    name: "Mira Kapoor",
    detail: "Founder, Studio Marigold"
  },
  {
    quote:
      "I usually dread being photographed, but Aryan made the portrait session feel easy, quiet, and honest.",
    name: "Kabir S.",
    detail: "Editorial Portraits"
  }
] as const;
