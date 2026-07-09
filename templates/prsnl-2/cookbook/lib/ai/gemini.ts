import { GoogleGenerativeAI } from "@google/generative-ai";
import { getEnv } from "@/lib/env";

export async function detectIngredientsFromImage(imageBase64: string, mimeType: string) {
  const env = getEnv();
  const client = new GoogleGenerativeAI(env.GEMINI_API_KEY);
  const model = client.getGenerativeModel({ model: "gemini-1.5-flash" });

  const result = await model.generateContent([
    {
      inlineData: {
        data: imageBase64,
        mimeType
      }
    },
    `Identify visible cooking ingredients from this image.
Return strict JSON with shape:
{"ingredients":["item1","item2"],"confidence":"high|medium|low","notes":"short note"}
Only include edible ingredients.`
  ]);

  const text = result.response.text();
  return JSON.parse(extractJson(text)) as {
    ingredients: string[];
    confidence: string;
    notes: string;
  };
}

function extractJson(value: string) {
  const match = value.match(/\{[\s\S]*\}/);
  if (!match) {
    throw new Error("Gemini response did not contain valid JSON.");
  }

  return match[0];
}
