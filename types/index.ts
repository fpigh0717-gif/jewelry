export type Category = "Necklace" | "Bracelet" | "Anklet" | "Ring" | "Earrings";

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  editablePrice?: number;
  description: string;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  isBestSeller?: boolean;
  isNew?: boolean;
  materials: string[];
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Order = {
  id: string;
  date: string;
  status: "Paid" | "Preparing" | "Shipped" | "Delivered";
  total: number;
  items: CartItem[];
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  body: string;
  productId: string;
};
