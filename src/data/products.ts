export type ProductCategory = "standard" | "modified";
export type ProductSize = "Small" | "Medium" | "Large" | "XL";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  size: ProductSize;
  price: number;
  dimensions: string;
  inventory: number;
  description: string;
  features: string[];
  image: string;
  gallery: string[];
};

export const products: Product[] = [
  {
    slug: "standard-small",
    name: "Standard Small",
    category: "standard",
    size: "Small",
    price: 129,
    dimensions: '18" W × 14" D × 18" H',
    inventory: 14,
    description:
      "A compact wheeled storage box with a durable shell, smooth-rolling casters and a clean industrial finish.",
    features: ["Four locking casters", "Reinforced shell", "Textured matte finish"],
    image: "/storage-standard.svg",
    gallery: [
      "/storage-standard.svg",
      "/storage-standard.svg",
    ],
  },
  {
    slug: "standard-medium",
    name: "Standard Medium",
    category: "standard",
    size: "Medium",
    price: 179,
    dimensions: '24" W × 18" D × 22" H',
    inventory: 9,
    description:
      "The versatile all-rounder. Generous storage, a low profile and effortless mobility for studios and homes.",
    features: ["Four locking casters", "Integrated side handles", "Stackable profile"],
    image: "/storage-standard.svg",
    gallery: [
      "/storage-standard.svg",
      "/storage-standard.svg",
    ],
  },
  {
    slug: "standard-large",
    name: "Standard Large",
    category: "standard",
    size: "Large",
    price: 229,
    dimensions: '30" W × 22" D × 26" H',
    inventory: 7,
    description:
      "High-capacity storage with a composed, architectural silhouette and industrial-grade mobility.",
    features: ["Heavy-duty casters", "Reinforced corners", "Wide access opening"],
    image: "/storage-standard.svg",
    gallery: [
      "/storage-standard.svg",
      "/storage-standard.svg",
    ],
  },
  {
    slug: "standard-xl",
    name: "Standard XL",
    category: "standard",
    size: "XL",
    price: 289,
    dimensions: '36" W × 26" D × 30" H',
    inventory: 4,
    description:
      "Maximum storage without visual bulk. Built for demanding spaces and heavy daily use.",
    features: ["Oversized locking casters", "Double-wall construction", "High-load base"],
    image: "/storage-standard.svg",
    gallery: [
      "/storage-standard.svg",
      "/storage-standard.svg",
    ],
  },
  {
    slug: "modified-shelf-small",
    name: "Shelf Edition Small",
    category: "modified",
    size: "Small",
    price: 179,
    dimensions: '18" W × 14" D × 18" H',
    inventory: 8,
    description:
      "A compact Standard box fitted with a precision three-shelf interior for orderly everyday storage.",
    features: ["Three removable shelves", "Soft-close runners", "Locking casters"],
    image: "/storage-modified.svg",
    gallery: [
      "/storage-modified.svg",
      "/storage-standard.svg",
    ],
  },
  {
    slug: "modified-drawer-medium",
    name: "Drawer Edition Medium",
    category: "modified",
    size: "Medium",
    price: 259,
    dimensions: '24" W × 18" D × 22" H',
    inventory: 6,
    description:
      "A refined Medium box with four smooth drawers, designed for accessible and categorized storage.",
    features: ["Four soft-close drawers", "Powder-coated pulls", "Locking casters"],
    image: "/storage-modified.svg",
    gallery: [
      "/storage-modified.svg",
      "/storage-standard.svg",
    ],
  },
  {
    slug: "modified-divider-large",
    name: "Divider Edition Large",
    category: "modified",
    size: "Large",
    price: 319,
    dimensions: '30" W × 22" D × 26" H',
    inventory: 5,
    description:
      "A configurable divider system for tools, equipment and collections that deserve a place of their own.",
    features: ["Six adjustable dividers", "Anti-slip lining", "Heavy-duty casters"],
    image: "/storage-modified.svg",
    gallery: [
      "/storage-modified.svg",
      "/storage-standard.svg",
    ],
  },
  {
    slug: "modified-studio-xl",
    name: "Studio Edition XL",
    category: "modified",
    size: "XL",
    price: 389,
    dimensions: '36" W × 26" D × 30" H',
    inventory: 3,
    description:
      "Our flagship modified box: shelves, drawers and dividers arranged as a complete mobile workspace.",
    features: ["Two drawers", "Four shelves", "Modular divider kit"],
    image: "/storage-modified.svg",
    gallery: [
      "/storage-modified.svg",
      "/storage-standard.svg",
    ],
  },
];

export const getProduct = (slug: string) =>
  products.find((product) => product.slug === slug);
