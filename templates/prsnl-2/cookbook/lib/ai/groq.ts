import Groq from "groq-sdk";
import { getEnv } from "@/lib/env";
import { FoodEntry, GeneratedRecipe } from "@/lib/types";

async function completeJson(prompt: string) {
  const env = getEnv();
  const groq = new Groq({ apiKey: env.GROQ_API_KEY });
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0.5,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: "You are a culinary expert. Produce accurate, structured JSON only."
      },
      { role: "user", content: prompt }
    ]
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("Groq returned an empty response.");
  }

  return JSON.parse(content);
}

export async function generateRecipeFromIngredients(ingredients: string[]): Promise<GeneratedRecipe> {
  return completeJson(`Using these ingredients: ${ingredients.join(", ")}.
Generate a polished recipe and return strict JSON:
{
  "title": "",
  "description": "",
  "ingredients": [""],
  "procedure": [{"step":1,"instruction":""}],
  "preparationTime": "",
  "cookingTime": "",
  "servings": "",
  "nutrition": {
    "calories": 0,
    "protein": "",
    "carbohydrates": "",
    "fat": ""
  },
  "dietaryClassification": "",
  "cookingTips": [""]
}`);
}

export async function generateDishRecipe(query: string): Promise<GeneratedRecipe> {
  return completeJson(`Create an authentic, detailed recipe for ${query}.
Return strict JSON:
{
  "title": "",
  "description": "",
  "ingredients": [""],
  "procedure": [{"step":1,"instruction":""}],
  "preparationTime": "",
  "cookingTime": "",
  "servings": "",
  "nutrition": {
    "calories": 0,
    "protein": "",
    "carbohydrates": "",
    "fat": ""
  },
  "dietaryClassification": "",
  "cookingTips": [""],
  "history": "",
  "regionalVariations": [""]
}`);
}

export async function generateRegionalFoods(country: string, state: string, region: string): Promise<{ foods: FoodEntry[] }> {
  return completeJson(`Act as a food historian and culinary expert.
Provide authentic traditional foods from ${region}, ${state}, ${country}.
Return strict JSON:
{
  "foods": [
    {
      "foodName": "",
      "description": "",
      "history": "",
      "ingredients": [""],
      "recipe": [""],
      "nutrition": {
        "calories": 0,
        "protein": "",
        "carbohydrates": "",
        "fat": ""
      },
      "culturalSignificance": "",
      "aiModel": "llama-3.3-70b-versatile",
      "generatedAt": "${new Date().toISOString()}"
    }
  ]
}`);
}
