import { Schema, model, models } from "mongoose";

const ingredientRecipeSchema = new Schema(
  {
    cacheKey: { type: String, required: true, unique: true },
    ingredients: [{ type: String, required: true }],
    recipe: { type: Schema.Types.Mixed, required: true },
    nutrition: { type: Schema.Types.Mixed, required: true },
    generatedAt: { type: Date, required: true, index: true }
  },
  { timestamps: true }
);

ingredientRecipeSchema.index({ cacheKey: 1 }, { unique: true });

export const IngredientRecipeModel =
  models.IngredientRecipe || model("IngredientRecipe", ingredientRecipeSchema);
