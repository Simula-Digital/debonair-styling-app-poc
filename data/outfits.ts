import type { ImageSourcePropType } from "react-native";

export type OutfitItem = {
  name: string;
  category: string;
  brand: string;
  size: string;
  price: string; // "$120"
};

export type Outfit = {
  id: number;
  image: ImageSourcePropType;
  title: string;
  description: string;
  items: OutfitItem[];
};

// export const outfits: Outfit[] = [ ...your data from before... ]

export const outfits = [
  {
    id: 1,
    image: require("@/assets/outfits/outfit1.jpg"),
    title: "Modern Smart Casual",
    description:
      "A confident smart-casual look perfect for meetings or evening outings.",
    items: [
      {
        name: "Light Blue Blazer",
        category: "Outerwear",
        brand: "Hugo Boss",
        size: "M",
        price: "$140",
      },
      {
        name: "White Crewneck Tee",
        category: "Top",
        brand: "Uniqlo",
        size: "M",
        price: "$35",
      },
      {
        name: "Black Slim Trousers",
        category: "Bottom",
        brand: "Zara",
        size: "32",
        price: "$90",
      },
      {
        name: "Black Leather Sneakers",
        category: "Shoes",
        brand: "Cole Haan",
        size: "10",
        price: "$110",
      },
      {
        name: "Silver Chain Necklace",
        category: "Accessory",
        brand: "Michael Kors",
        size: "One Size",
        price: "$45",
      },
      {
        name: "Silver Wristwatch",
        category: "Accessory",
        brand: "Citizen",
        size: "One Size",
        price: "$120",
      },
    ],
  },
  {
    id: 2,
    image: require("@/assets/outfits/outfit2.jpg"),
    title: "Relaxed Urban Minimalist",
    description:
      "A laid-back, versatile outfit for city days and casual meetups.",
    items: [
      {
        name: "Charcoal Overshirt",
        category: "Outerwear",
        brand: "Everlane",
        size: "L",
        price: "$85",
      },
      {
        name: "White Cotton Tee",
        category: "Top",
        brand: "Muji",
        size: "L",
        price: "$30",
      },
      {
        name: "Black Relaxed-Fit Pants",
        category: "Bottom",
        brand: "COS",
        size: "32",
        price: "$75",
      },
      {
        name: "White Slip-On Socks",
        category: "Footwear",
        brand: "Nike",
        size: "One Size",
        price: "$10",
      },
    ],
  },
  {
    id: 3,
    image: require("@/assets/outfits/outfit3.jpg"),
    title: "Weekend Soft Streetwear",
    description: "Soft tones and effortless layering for casual comfort.",
    items: [
      {
        name: "Green Gradient Long-Sleeve Tee",
        category: "Top",
        brand: "Urban Outfitters",
        size: "M",
        price: "$55",
      },
      {
        name: "Black Denim Jeans",
        category: "Bottom",
        brand: "Levi’s",
        size: "32",
        price: "$85",
      },
      {
        name: "Casual Bracelet",
        category: "Accessory",
        brand: "MVMT",
        size: "One Size",
        price: "$25",
      },
    ],
  },
];
