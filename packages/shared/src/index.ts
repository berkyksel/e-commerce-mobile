import { z } from "zod";

export const productSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  price: z.number().nonnegative(),
  compareAtPrice: z.number().nonnegative().nullable(),
  imageUrl: z.string().url(),
  category: z.string(),
  weight: z.string(),
  stock: z.number().int().nonnegative(),
  featured: z.boolean()
});

export const createOrderSchema = z.object({
  customerName: z.string().trim().min(2).max(100),
  email: z.string().trim().email(),
  phone: z.string().trim().min(10).max(20),
  address: z.string().trim().min(8).max(500),
  items: z.array(z.object({
    productId: z.string().min(1),
    quantity: z.number().int().min(1).max(50)
  })).min(1)
});

export type Product = z.infer<typeof productSchema>;
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type CartItem = {
  product: Product;
  quantity: number;
};

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 2
  }).format(amount);

export const cartTotal = (items: CartItem[]) =>
  items.reduce((total, item) => total + item.product.price * item.quantity, 0);
