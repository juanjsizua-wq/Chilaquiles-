import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  description: z.string().optional(),
  price: z.number(),
  currency: z.string().optional()
});

export const CartItemSchema = z.object({ productId: z.string(), quantity: z.number().min(1) });

export const OrderSchema = z.object({
  id: z.string().optional(),
  userId: z.string().optional(),
  userEmail: z.string().email().optional(),
  items: z.array(CartItemSchema).min(1),
  total: z.number()
});

export default { ProductSchema, CartItemSchema, OrderSchema };
