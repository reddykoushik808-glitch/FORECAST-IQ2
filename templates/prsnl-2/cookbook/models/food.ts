import { Schema, model, models } from "mongoose";

const foodSchema = new Schema(
  {
    country: { type: String, required: true, index: true },
    state: { type: String, required: true, index: true },
    region: { type: String, required: true, index: true },
    foodName: { type: String, required: true },
    description: { type: String, required: true },
    history: { type: String, required: true },
    ingredients: [{ type: String, required: true }],
    recipe: [{ type: String, required: true }],
    nutrition: {
      calories: { type: Number, required: true },
      protein: { type: String, required: true },
      carbohydrates: { type: String, required: true },
      fat: { type: String, required: true }
    },
    culturalSignificance: { type: String, required: true },
    generatedAt: { type: Date, required: true, index: true },
    aiModel: { type: String, required: true }
  },
  { timestamps: true }
);

foodSchema.index({ country: 1, state: 1, region: 1, foodName: 1 }, { unique: true });

export const FoodModel = models.Food || model("Food", foodSchema);
