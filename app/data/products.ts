// app/data/products.ts

// The shape of one product. Everything in the app is typed against this.
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string; // card art background color
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#d8e6c6",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#e7d9f3",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "daybreak-watch",
    name: "Daybreak Watch",
    tagline: "A focused fitness watch for days on the move.",
    price: 179,
    category: "Wearables",
    emoji: "⌚",
    accent: "#dce8f0",
    description:
      "A clear, always-on display pairs with reliable activity tracking and a week-long battery.",
    specs: ["7-day battery", "GPS tracking", "Water resistant", "Soft-touch band"],
  },
  {
    id: "weekender-pack",
    name: "Weekender Pack",
    tagline: "A carry-all built for commutes and quick getaways.",
    price: 98,
    category: "Gadgets",
    emoji: "🎒",
    accent: "#f0d7c6",
    description:
      "A durable, thoughtfully organized everyday pack with room for the essentials and then some.",
    specs: ["20L capacity", "Recycled fabric", "Padded laptop sleeve", "Weather resistant"],
  },
  {
    id: "studio-sound",
    name: "Studio Sound",
    tagline: "Over-ear comfort for deep-work listening.",
    price: 149,
    category: "Audio",
    emoji: "🎶",
    accent: "#e8e2c6",
    description:
      "Balanced wireless sound, plush ear cushions, and all-day comfort for wherever you work.",
    specs: ["30h battery", "Wireless + wired", "Fold-flat design", "USB-C charging"],
  },
  {
    id: "coastline-slides",
    name: "Coastline Slides",
    tagline: "Easy-on comfort for the in-between moments.",
    price: 54,
    category: "Sneakers",
    emoji: "🩴",
    accent: "#d5e6df",
    description:
      "A cushioned, quick-drying slide with a contoured footbed for post-run recovery and slow mornings.",
    specs: ["Contoured footbed", "Quick-drying", "Lightweight foam", "Unisex sizing"],
  },
];

// Helper: look up one product by its id. Returns undefined if not found.
export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}