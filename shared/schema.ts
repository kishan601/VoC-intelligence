import { z } from "zod";

export const reviewSchema = z.object({
  id: z.string(),
  product_id: z.string().nullable().optional(),
  rating: z.number().nullable().optional(),
  title: z.string().nullable().optional(),
  text: z.string().nullable().optional(),
  date: z.string().nullable().optional(),
  sentiment: z.string().nullable().optional(),
  themes: z.string().nullable().optional(),
  created_at: z.string().nullable().optional()
});

export type Review = z.infer<typeof reviewSchema>;