export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  description: string;
  ingredients: string[];
  price: string;
  image: string;
  accent: string;
};

export const products: Product[] = [
  {
    id: 1,
    slug: "violet-muse",
    name: "Violet Muse",
    category: "Entremet",
    description:
      "A delicate composition of berry, vanilla and lime, finished with a soft violet glaze.",
    ingredients: ["Berry", "Vanilla", "Lime"],
    price: "Rp 68.000",
    image:
      "https://images.unsplash.com/photo-1576618148400-c5e5d2e6f9a1?auto=format&fit=crop&w=1200&q=85",
    accent: "#D9C7CF",
  },

  {
    id: 2,
    slug: "golden-hour",
    name: "Golden Hour",
    category: "Pastry",
    description:
      "Buttery pastry layered with caramel, roasted hazelnut and a touch of sea salt.",
    ingredients: ["Caramel", "Hazelnut", "Sea Salt"],
    price: "Rp 52.000",
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=85",
    accent: "#A8B82A",
  },

  {
    id: 3,
    slug: "verde-no-03",
    name: "Verde No. 03",
    category: "Signature",
    description:
      "A bright pistachio and lemon dessert balanced with a smooth layer of cream.",
    ingredients: ["Pistachio", "Lemon", "Cream"],
    price: "Rp 64.000",
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1200&q=85",
    accent: "#5A4768",
  },

  {
    id: 4,
    slug: "rose-reverie",
    name: "Rose Reverie",
    category: "Entremet",
    description:
      "A floral dessert combining raspberry, rose and white chocolate.",
    ingredients: ["Raspberry", "Rose", "White Chocolate"],
    price: "Rp 70.000",
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1200&q=85",
    accent: "#D9C7CF",
  },

  {
    id: 5,
    slug: "pistachio-bloom",
    name: "Pistachio Bloom",
    category: "Tart",
    description:
      "A crisp tart shell filled with pistachio cream, citrus curd and fresh herbs.",
    ingredients: ["Pistachio", "Citrus", "Herbs"],
    price: "Rp 58.000",
    image:
      "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=1200&q=85",
    accent: "#A8B82A",
  },

  {
    id: 6,
    slug: "midnight-cocoa",
    name: "Midnight Cocoa",
    category: "Chocolate",
    description:
      "Dark chocolate mousse with espresso, cocoa crumble and a subtle vanilla finish.",
    ingredients: ["Dark Chocolate", "Espresso", "Vanilla"],
    price: "Rp 66.000",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=85",
    accent: "#5A4768",
  },
];