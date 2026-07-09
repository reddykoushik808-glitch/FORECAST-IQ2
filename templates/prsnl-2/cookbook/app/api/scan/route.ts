import { NextRequest, NextResponse } from "next/server";
import { parseJsonBody, rateLimitOrThrow } from "@/lib/api";
import { scanIngredientsSchema } from "@/lib/schemas";
import { detectIngredientsFromImage } from "@/lib/ai/gemini";
import { generateRecipeFromIngredients } from "@/lib/ai/groq";
import { recipeSchema } from "@/lib/ai/validators";
import { getIngredientRecipeFromCache, saveIngredientRecipeToCache } from "@/lib/cache-service";
import type { GeneratedRecipe } from "@/lib/types";

export async function POST(request: NextRequest) {
  const limited = rateLimitOrThrow(request);
  if (limited) {
    return limited;
  }

  try {
    const { imageBase64, mimeType } = await parseJsonBody(request, scanIngredientsSchema);
    const detected = await detectIngredientsFromImage(imageBase64, mimeType);

    if (!detected.ingredients.length) {
      return NextResponse.json({ error: "No ingredients detected." }, { status: 422 });
    }

    const cached = (await getIngredientRecipeFromCache(detected.ingredients)) as { recipe: GeneratedRecipe } | null;
    if (cached) {
      return NextResponse.json({ source: "cache", detected, data: cached.recipe });
    }

    const generated = await generateRecipeFromIngredients(detected.ingredients);
    const validated = recipeSchema.parse(generated);

    await saveIngredientRecipeToCache({
      ingredients: detected.ingredients,
      recipe: validated,
      nutrition: validated.nutrition
    });

    return NextResponse.json({ source: "ai", detected, data: validated });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to scan ingredients."
      },
      { status: 500 }
    );
  }
}
