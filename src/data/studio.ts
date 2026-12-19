export type LookCategory =
  | "All"
  | "Chrome"
  | "Bridal"
  | "3D Art"
  | "Gel"
  | "Cat-Eye";

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<LookCategory, "All">;
  tags: string[];
  image: string;
  alt: string;
  shape: string;
  duration: string;
  estimate: string;
  artistNote: string;
  swatches: PaletteSwatch[];
  aspectClass: string;
}

export interface ServiceItem {
  name: string;
  description: string;
  duration: string;
  price: string;
  popular?: boolean;
}

export interface ServiceCategory {
  id: string;
  label: string;
  tagline: string;
  items: ServiceItem[];
}

export interface ReviewItem {
  id: string;
  author: string;
  service: string;
  rating: number;
  quote: string;
  tag: string;
}

export const STUDIO_INFO = {
  name: "Nailholic",
  subName: "The Nail Art Studio",
  neighborhood: "Koregaon Park",
  city: "Pune",
  instagramHandle: "@nailholic.studio",
  instagramUrl: "https://www.instagram.com/nailholic.studio",
  googleMapsUrl:
    "https://www.google.com/maps/search/Nailholic+Koregaon+Park+Pune/@18.5251497,73.8711116,14z",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Nailholic%20Anuraya%20Complex%20North%20Main%20Road%20Koregaon%20Park%20Pune&t=&z=16&ie=UTF8&iwloc=&output=embed",
  addressLines: [
    "Shop No. 2 & 3, Anuraya Complex, S.No. 31/2",
    "North Main Road, Between 4th & 5th Lane",
    "Next to HDFC Bank, Koregaon Park, Pune 411001",
  ],
  phoneDisplay: "+91 77090 83813",
  phoneHref: "tel:+917709083813",
  whatsappNumber: "917709083813",
  hoursLabel: "Monday – Sunday",
  hoursTime: "10:00 AM – 10:00 PM",
  openHourIST: 10,
  closeHourIST: 22,
  rating: "5.0",
  reviewCount: "1,000+",
};

export const LOOKBOOK_CATEGORIES: LookCategory[] = [
  "All",
  "Chrome",
  "Bridal",
  "3D Art",
  "Gel",
  "Cat-Eye",
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "pearl-glazed-chrome",
    title: "Pearl Glazed Champagne",
    subtitle: "Iridescent mirror veil over sheer porcelain gel",
    category: "Chrome",
    tags: ["Chrome", "Gel", "Bridal"],
    image: "/images/look-glazed-chrome.jpg",
    alt: "Almond-shaped iridescent pearl glazed champagne chrome nails beside a fluted crystal glass",
    shape: "Almond",
    duration: "75 mins",
    estimate: "₹1,650+",
    artistNote:
      "Hand-buffed with ultra-fine white pearl pigment over a luminous milky base for that weightless, glass-like shine that catches Pune's golden hour.",
    swatches: [
      { name: "Milky Veil", hex: "#F4EDE6" },
      { name: "Pearl Glaze", hex: "#E8DDD2" },
      { name: "Champagne Mist", hex: "#CDB08B" },
    ],
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "velvet-champagne-cateye",
    title: "Velvet Rose Cat-Eye",
    subtitle: "Magnetic silk dimension with champagne shimmer",
    category: "Cat-Eye",
    tags: ["Cat-Eye", "Gel"],
    image: "/images/look-velvet-cateye.jpg",
    alt: "Luminous velvet champagne-rose magnetic cat-eye gel nails on warm sand linen",
    shape: "Medium Almond",
    duration: "80 mins",
    estimate: "₹1,850+",
    artistNote:
      "Sculpted using dual-magnet layering to pull fine metallic velvet particles toward the center, shifting softly from muted rosewood to sunlit champagne.",
    swatches: [
      { name: "Muted Rosewood", hex: "#B98B82" },
      { name: "Velvet Sand", hex: "#D6B7A5" },
      { name: "Warm Quartz", hex: "#F0DFD3" },
    ],
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "sculpted-dewdrop-3d",
    title: "Sculpted Dewdrop & Pearl",
    subtitle: "Translucent 3D gel ripples & tiny pearl accents",
    category: "3D Art",
    tags: ["3D Art", "Bridal", "Chrome"],
    image: "/images/look-sculpted-3d.jpg",
    alt: "Minimalist 3D sculpted clear gel swirl and pearl-drop relief nail art over sheer nude extensions",
    shape: "Tapered Almond",
    duration: "95 mins",
    estimate: "₹2,400+",
    artistNote:
      "Freehand viscosity gel sculpted into organic water-like contours with micro-pearls over a barely-there builder overlay. Ideal for modern bridal & editorial looks.",
    swatches: [
      { name: "Sheer Bisque", hex: "#EBDCD1" },
      { name: "Clear Dew", hex: "#F5F2EE" },
      { name: "Freshwater Pearl", hex: "#F7F3EE" },
    ],
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "espresso-micro-french",
    title: "Espresso Micro-French",
    subtitle: "Fine roasted-espresso tips with a gold hairline",
    category: "Gel",
    tags: ["Gel", "Chrome"],
    image: "/images/look-espresso-french.jpg",
    alt: "Chic micro-French manicure with espresso brown tips and champagne gold hairline on short squoval gel nails",
    shape: "Short Squoval",
    duration: "65 mins",
    estimate: "₹1,350+",
    artistNote:
      "An elevated take on the timeless French manicure—razor-thin deep espresso tips paired with a whisper of brushed gold for crisp editorial polish.",
    swatches: [
      { name: "Porcelain Blush", hex: "#EFE4DD" },
      { name: "Dark Espresso", hex: "#3B2820" },
      { name: "Hairline Gold", hex: "#BA935A" },
    ],
    aspectClass: "aspect-[3/4]",
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "extensions",
    label: "Extensions",
    tagline: "Sculpted architecture crafted to balance length, strength & comfort.",
    items: [
      {
        name: "Gel Nail Extensions (Full Set)",
        description: "Lightweight, glossy custom-shaped extensions with single gel color.",
        duration: "90 mins",
        price: "₹1,800",
        popular: true,
      },
      {
        name: "Acrylic Nail Extensions",
        description: "High-durability sculpted length ideal for statement almond or coffin shapes.",
        duration: "100 mins",
        price: "₹1,700",
      },
      {
        name: "Builder Gel (BIAB) Overlay",
        description: "Strengthening natural-nail structure with a sheer porcelain or nude finish.",
        duration: "60 mins",
        price: "₹1,200",
        popular: true,
      },
      {
        name: "Polygel Hybrid Extensions",
        description: "Featherlight flexibility meets acrylic resilience for long-lasting wear.",
        duration: "90 mins",
        price: "₹1,950",
      },
      {
        name: "Extension Refill & Rebalance",
        description: "Growth-gap infill, apex reshaping, and fresh gel colour polish.",
        duration: "75 mins",
        price: "₹1,300",
      },
    ],
  },
  {
    id: "art",
    label: "Art & Finishes",
    tagline: "Bespoke editorial artistry inspired by runway textures and modern tones.",
    items: [
      {
        name: "Glazed Pearl & Mirror Chrome",
        description: "Hand-rubbed iridescent chrome finish in pearl, champagne, or rose-gold.",
        duration: "20 mins add-on",
        price: "₹550",
        popular: true,
      },
      {
        name: "Velvet Magnetic Cat-Eye",
        description: "Multi-dimensional velvet shimmer sculpted per finger with precision magnets.",
        duration: "25 mins add-on",
        price: "₹650",
        popular: true,
      },
      {
        name: "3D Sculpted Relief & Pearls",
        description: "Custom water-droplet gel contours, charms, or delicate pearl placements.",
        duration: "35 mins add-on",
        price: "₹900+",
      },
      {
        name: "Micro-French & Ombré Fade",
        description: "Hairline espresso, classic ivory, or seamless soft baby-boomer gradients.",
        duration: "25 mins add-on",
        price: "₹500",
      },
      {
        name: "Bespoke Bridal Nail Suite",
        description: "Consultation, trial swatching, gold foil, micro-pearls & custom motifs.",
        duration: "110–130 mins",
        price: "₹2,800+",
      },
    ],
  },
  {
    id: "manipedi",
    label: "Mani & Pedi",
    tagline: "Unhurried hand & foot rituals in a serene, spotless Koregaon Park setting.",
    items: [
      {
        name: "Signature Russian Manicure",
        description: "Precision dry e-file cuticle refinement with deep nourishing serum.",
        duration: "50 mins",
        price: "₹950",
        popular: true,
      },
      {
        name: "Classic Gel Manicure",
        description: "Shaping, gentle cuticle care, high-gloss gel colour & hand massage.",
        duration: "55 mins",
        price: "₹900",
      },
      {
        name: "Botanical Spa Pedicure",
        description: "Warm mineral soak, exfoliation, heel smoothing, mask & restorative balm.",
        duration: "60 mins",
        price: "₹1,100",
      },
      {
        name: "Gel Pedicure Polish",
        description: "Chip-resistant gel gloss tailored to withstand Pune monsoons & travel.",
        duration: "55 mins",
        price: "₹1,250",
      },
    ],
  },
  {
    id: "care",
    label: "Care & Removal",
    tagline: "Gentle, damage-free maintenance designed to protect your natural nail bed.",
    items: [
      {
        name: "Safe Gel Polish Removal",
        description: "Gentle soak-off followed by buffer shine and cold-pressed cuticle oil.",
        duration: "25 mins",
        price: "₹350",
      },
      {
        name: "Acrylic / Hard Gel Removal",
        description: "Controlled reduction & hydration treatment keeping natural nails healthy.",
        duration: "40 mins",
        price: "₹550",
      },
      {
        name: "Single Nail Repair / Rebuild",
        description: "Seamless extension replacement matching your existing set shape & tone.",
        duration: "20 mins",
        price: "₹250",
      },
      {
        name: "Nail Shaping & Buff Ritual",
        description: "Quick refresh with architectural filing and keratin strengthening serum.",
        duration: "20 mins",
        price: "₹300",
      },
    ],
  },
];

export const MARQUEE_ITEMS = [
  "Glazed Pearl Chrome",
  "Builder Gel Overlays",
  "Modern Bridal Sets",
  "Velvet Cat-Eye",
  "3D Sculpted Art",
  "Russian Manicure",
  "Micro-French Tips",
  "Botanical Spa Pedicure",
];

export const CRAFT_PILLARS = [
  {
    number: "01",
    title: "Hospital-Grade Hygiene",
    description:
      "Every metal implement is autoclaved and sealed between guests, paired with fresh single-use files and buffers.",
  },
  {
    number: "02",
    title: "Nail Health First",
    description:
      "Gentle e-file prep and soak-off protocols keep your natural nail plate resilient beneath every extension.",
  },
  {
    number: "03",
    title: "Editorial Detailing",
    description:
      "From barely-there Korean milk gel to intricate Indian bridal sets, each nail is finished as a tiny piece of art.",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Ananya D.",
    service: "Bridal Gel Extensions",
    rating: 5,
    quote:
      "They recreated my inspiration board even more delicately than I imagined. Three weeks later, not a single pearl or edge had lifted.",
    tag: "Bridal Client",
  },
  {
    id: "rev-2",
    author: "Rhea K.",
    service: "Glazed Pearl Chrome",
    rating: 5,
    quote:
      "The calmest little sanctuary in Koregaon Park. Spotlessly clean tools, polite artists who actually listen, and flawless symmetry.",
    tag: "Regular Guest",
  },
  {
    id: "rev-3",
    author: "Meera S.",
    service: "Russian Manicure & Cat-Eye",
    rating: 5,
    quote:
      "My cuticles have never looked this neat! The velvet cat-eye shimmer catches the light everywhere—I get asked about my nails daily.",
    tag: "First Visit",
  },
];

export const NAIL_SHAPES = [
  "Almond",
  "Soft Squoval",
  "Coffin / Ballerina",
  "Round",
  "Stiletto",
];

export const TIME_SLOTS = [
  "10:30 AM",
  "12:00 PM",
  "02:00 PM",
  "04:00 PM",
  "06:00 PM",
  "07:45 PM",
];
