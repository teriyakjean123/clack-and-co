import { Product } from "@prisma/client";

// Define a transformed product type that handles decimals as numbers
export type TransformedProduct = Omit<Product, 'price' | 'discount' | 'createdAt' | 'updatedAt'> & {
  price: number;
  discount: number | null;
  createdAt: string;
  updatedAt: string;
};

// CartItem based on the transformed product type
export type CartItem = TransformedProduct & {
  quantity: number
};