import { Schema, model, models } from "mongoose";

const searchRecipeSchema = new Schema(
  {
    query: { type: String, required: true },
    queryNormalized: { type: String, required: true, unique: true },
    recipe: { type: Schema.Types.Mixed, required: true },
    generatedAt: { type: Date, required: true, index: true }
  },
  { timestamps: true }
);

searchRecipeSchema.index({ queryNormalized: 1 }, { unique: true });

export const SearchRecipeModel =
  models.SearchRecipe || model("SearchRecipe", searchRecipeSchema);
