import { z } from "zod";

export const searchRecipeSchema = z.object({
  query: z.string().min(2).max(120)
});

export const exploreFoodsSchema = z.object({
  country: z.string().min(2).max(80),
  state: z.string().min(2).max(80),
  region: z.string().min(2).max(80)
});

export const scanIngredientsSchema = z.object({
  imageBase64: z.string().min(10),
  mimeType: z.enum(["image/jpeg", "image/png", "image/webp"])
});
