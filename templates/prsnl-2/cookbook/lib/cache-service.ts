import crypto from "crypto";
import { connectToDatabase } from "@/lib/db";
import { IngredientRecipeModel } from "@/models/ingredient-recipe";
import { FoodModel } from "@/models/food";
import { SearchRecipeModel } from "@/models/search-recipe";
import { normalizeIngredients } from "@/lib/utils";

export async function getIngredientRecipeFromCache(ingredients: string[]) {
  await connectToDatabase();
  const normalized = normalizeIngredients(ingredients);
  const cacheKey = hashKey(normalized.join("|"));
  return IngredientRecipeModel.findOne({ cacheKey }).lean();
}

export async function saveIngredientRecipeToCache(input: {
  ingredients: string[];
  recipe: unknown;
  nutrition: unknown;
}) {
  await connectToDatabase();
  const normalized = normalizeIngredients(input.ingredients);
  const cacheKey = hashKey(normalized.join("|"));

  return IngredientRecipeModel.findOneAndUpdate(
    { cacheKey },
    {
      ...input,
      ingredients: normalized,
      cacheKey,
      generatedAt: new Date()
    },
    { upsert: true, new: true }
  );
}

export async function getSearchRecipe(query: string) {
  await connectToDatabase();
  return SearchRecipeModel.findOne({ queryNormalized: query.trim().toLowerCase() }).lean();
}

export async function saveSearchRecipe(query: string, recipe: unknown) {
  await connectToDatabase();
  return SearchRecipeModel.findOneAndUpdate(
    { queryNormalized: query.trim().toLowerCase() },
    {
      query,
      queryNormalized: query.trim().toLowerCase(),
      recipe,
      generatedAt: new Date()
    },
    { upsert: true, new: true }
  );
}

export async function getRegionalFoods(country: string, state: string, region: string) {
  await connectToDatabase();
  return FoodModel.find({ country, state, region }).lean();
}

export async function saveRegionalFoods(country: string, state: string, region: string, foods: Array<Record<string, unknown>>) {
  await connectToDatabase();
  await FoodModel.deleteMany({ country, state, region });
  return FoodModel.insertMany(
    foods.map((food) => ({
      ...food,
      country,
      state,
      region,
      generatedAt: new Date()
    }))
  );
}

function hashKey(value: string) {
  return crypto.createHash("sha256").update(value).digest("hex");
}
