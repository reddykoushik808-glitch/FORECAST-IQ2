import { NextRequest, NextResponse } from "next/server";
import { parseJsonBody, rateLimitOrThrow } from "@/lib/api";
import { searchRecipeSchema } from "@/lib/schemas";
import { generateDishRecipe } from "@/lib/ai/groq";
import { recipeSchema } from "@/lib/ai/validators";
import { getSearchRecipe, saveSearchRecipe } from "@/lib/cache-service";
import type { GeneratedRecipe } from "@/lib/types";

export async function POST(request: NextRequest) {
  const limited = rateLimitOrThrow(request);
  if (limited) {
    return limited;
  }

  try {
    const { query } = await parseJsonBody(request, searchRecipeSchema);
    const cached = (await getSearchRecipe(query)) as { recipe: GeneratedRecipe } | null;

    if (cached) {
      return NextResponse.json({ source: "cache", data: cached.recipe });
    }

    const generated = await generateDishRecipe(query);
    const validated = recipeSchema.parse(generated);

    await saveSearchRecipe(query, validated);

    return NextResponse.json({ source: "ai", data: validated });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to search recipe." },
      { status: 500 }
    );
  }
}
