import { z } from "zod";

export const nutritionSchema = z.object({
  calories: z.number(),
  protein: z.string(),
  carbohydrates: z.string(),
  fat: z.string()
});

export const recipeSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  ingredients: z.array(z.string()).min(1),
  procedure: z.array(
    z.object({
      step: z.number(),
      instruction: z.string()
    })
  ),
  preparationTime: z.string(),
  cookingTime: z.string(),
  servings: z.string(),
  nutrition: nutritionSchema,
  dietaryClassification: z.string(),
  cookingTips: z.array(z.string()),
  history: z.string().optional(),
  regionalVariations: z.array(z.string()).optional()
});

export const foodsSchema = z.object({
  foods: z.array(
    z.object({
      foodName: z.string(),
      description: z.string(),
      history: z.string(),
      ingredients: z.array(z.string()),
      recipe: z.array(z.string()),
      nutrition: nutritionSchema,
      culturalSignificance: z.string(),
      aiModel: z.string(),
      generatedAt: z.string()
    })
  )
});
