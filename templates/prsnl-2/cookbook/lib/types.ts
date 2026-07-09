export type Nutrition = {
  calories: number;
  protein: string;
  carbohydrates: string;
  fat: string;
};

export type RecipeStep = {
  step: number;
  instruction: string;
};

export type GeneratedRecipe = {
  title: string;
  description?: string;
  ingredients: string[];
  procedure: RecipeStep[];
  preparationTime: string;
  cookingTime: string;
  servings: string;
  nutrition: Nutrition;
  dietaryClassification: string;
  cookingTips: string[];
  history?: string;
  regionalVariations?: string[];
};

export type FoodEntry = {
  foodName: string;
  description: string;
  history: string;
  ingredients: string[];
  recipe: string[];
  nutrition: Nutrition;
  culturalSignificance: string;
  aiModel: string;
  generatedAt: string;
};

export type RegionPath = {
  country: string;
  state: string;
  region: string;
};
