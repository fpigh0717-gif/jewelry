import type { Order, Product, Review } from "@/types";

export const products: Product[] = [
  {
    id: "golden-pearl-necklace",
    name: "Golden Pearl Necklace",
    category: "Necklace",
    price: 2450000,
    description: "A luminous Akoya pearl pendant on an 18K gold chain, designed for the soft architecture of evening light.",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=85"
    ],
    rating: 4.9,
    reviewCount: 128,
    stock: 12,
    isBestSeller: true,
    isNew: true,
    materials: ["18K Gold", "Akoya Pearl", "Hand polished"]
  },
  {
    id: "minimal-bracelet",
    name: "Minimal Bracelet",
    category: "Bracelet",
    price: 1280000,
    description: "A precise white-gold bracelet with a barely-there silhouette and a quiet reflective finish.",
    images: [
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=85"
    ],
    rating: 4.8,
    reviewCount: 84,
    stock: 18,
    isBestSeller: true,
    materials: ["White Gold", "Mirror finish", "Adjustable clasp"]
  },
  {
    id: "silver-anklet",
    name: "Silver Anklet",
    category: "Anklet",
    price: 890000,
    description: "A delicate sterling anklet inspired by coastal reflections, finished with micro-charms.",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1200&q=85"
    ],
    rating: 4.7,
    reviewCount: 51,
    stock: 24,
    materials: ["Sterling Silver", "Micro charms", "Satin polish"]
  },
  {
    id: "diamond-ring",
    name: "Diamond Ring",
    category: "Ring",
    price: 5600000,
    description: "A brilliant-cut diamond set in a sculptural band, engineered to hold light from every angle.",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e1?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1603561596112-db1d676d549f?auto=format&fit=crop&w=1200&q=85"
    ],
    rating: 5,
    reviewCount: 207,
    stock: 5,
    isBestSeller: true,
    materials: ["Platinum", "VVS Diamond", "Knife-edge setting"]
  },
  {
    id: "elegant-earrings",
    name: "Elegant Earrings",
    category: "Earrings",
    price: 3120000,
    description: "Emerald teardrops suspended from warm gold settings, balanced for movement and stillness.",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1588444650733-d0767b753fc8?auto=format&fit=crop&w=1200&q=85"
    ],
    rating: 4.9,
    reviewCount: 96,
    stock: 9,
    isNew: true,
    materials: ["18K Gold", "Emerald", "Balanced pair"]
  },
  {
    id: "obsidian-solitaire",
    name: "Obsidian Solitaire",
    category: "Ring",
    price: 1450000,
    description: "A black obsidian cabochon set in polished silver for a bold, architectural signature.",
    images: [
      "https://images.unsplash.com/photo-1603974372039-adc49044b6bd?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=85"
    ],
    rating: 4.6,
    reviewCount: 63,
    stock: 15,
    materials: ["Obsidian", ".925 Silver", "High polish"]
  }
];

export const reviews: Review[] = [
  {
    id: "review-1",
    author: "Minseo K.",
    rating: 5,
    body: "The packaging, finishing, and quiet glow of the pearl all feel considered. It is understated in the best way.",
    productId: "golden-pearl-necklace"
  },
  {
    id: "review-2",
    author: "Jiwon L.",
    rating: 5,
    body: "The bracelet sits almost weightless on the wrist. The boutique experience translated beautifully online.",
    productId: "minimal-bracelet"
  },
  {
    id: "review-3",
    author: "Hannah C.",
    rating: 4,
    body: "Fast delivery, beautiful order updates, and the emerald earrings are even richer in person.",
    productId: "elegant-earrings"
  }
];

export const mockOrders: Order[] = [
  {
    id: "LM-2026-0421",
    date: "2026-04-21",
    status: "Delivered",
    total: 3730000,
    items: [
      { product: products[0], quantity: 1 },
      { product: products[1], quantity: 1 }
    ]
  },
  {
    id: "LM-2026-0503",
    date: "2026-05-03",
    status: "Preparing",
    total: 3120000,
    items: [{ product: products[4], quantity: 1 }]
  }
];

export const categories = ["Necklace", "Bracelet", "Anklet", "Ring", "Earrings"] as const;
