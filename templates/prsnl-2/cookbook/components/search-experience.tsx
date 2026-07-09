"use client";

import { useState } from "react";
import { Clock3, Sparkles, UtensilsCrossed, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { GeneratedRecipe } from "@/lib/types";

type CuratedRecipe = {
  id: string;
  title: string;
  blurb: string;
  description: string;
  cookingTime: string;
  servings: string;
  difficulty: string;
  ingredients: string[];
  procedure: string[];
  nutrition: string[];
  history: string;
  tips: string[];
};

const curatedRecipes: CuratedRecipe[] = [
  {
    id: "chicken-biryani",
    title: "Chicken Biryani",
    blurb: "Aromatic and flavorful biryani made with basmati rice and spiced chicken.",
    description: "A world-famous biryani made with marinated chicken, fragrant basmati rice, herbs and traditional spices.",
    cookingTime: "60 mins",
    servings: "4 Servings",
    difficulty: "Medium",
    ingredients: [
      "500 g Chicken",
      "2 cups Basmati Rice",
      "2 Onions (sliced)",
      "2 Tomatoes",
      "1/2 cup Yogurt",
      "Whole Spices",
      "Biryani Masala",
      "Ginger Garlic Paste",
      "Mint Leaves",
      "Coriander Leaves",
      "Ghee / Oil",
      "Salt to taste"
    ],
    procedure: [
      "Marinate chicken with yogurt, ginger garlic paste and biryani masala.",
      "Parboil basmati rice with whole spices until just tender.",
      "Layer rice, chicken, fried onions, herbs and saffron milk in a heavy pot.",
      "Cook on dum until the rice is fluffy and the chicken is fully tender."
    ],
    nutrition: ["520 kcal", "22 g Protein", "58 g Carbs", "18 g Fat"],
    history: "Biryani evolved through Persian and South Asian royal kitchens, then became a beloved celebratory dish across the Indian subcontinent.",
    tips: [
      "Use aged basmati rice for longer grains.",
      "Do not overcook the rice before layering.",
      "Rest the pot for 10 minutes before serving."
    ]
  },
  {
    id: "hyderabadi-biryani",
    title: "Hyderabadi Biryani",
    blurb: "The royal biryani from Hyderabad with layered rice, saffron and dum cooking.",
    description: "A regal style biryani known for deep masala, saffron fragrance and slow dum cooking.",
    cookingTime: "70 mins",
    servings: "5 Servings",
    difficulty: "Medium",
    ingredients: [
      "Chicken or Mutton",
      "Basmati Rice",
      "Browned Onions",
      "Yogurt",
      "Green Chilies",
      "Mint and Coriander",
      "Saffron Milk",
      "Lemon Juice"
    ],
    procedure: [
      "Prepare the raw marinated meat base.",
      "Parboil rice until 70 percent cooked.",
      "Layer the rice over meat with herbs and fried onions.",
      "Seal and cook on dum until aromatic."
    ],
    nutrition: ["560 kcal", "24 g Protein", "60 g Carbs", "21 g Fat"],
    history: "The dish is strongly associated with the Nizams of Hyderabad and reflects Persian court influence blended with Deccan spice traditions.",
    tips: ["Use a tight seal for dum.", "Balance heat with fried onions and yogurt.", "Serve with mirchi ka salan or raita."]
  },
  {
    id: "thalassery-biryani",
    title: "Thalassery Biryani",
    blurb: "A delicious biryani from Kerala with fragrant short-grain rice and subtle spice.",
    description: "This Kerala classic uses kaima rice and a lighter masala profile for a fragrant, layered biryani.",
    cookingTime: "55 mins",
    servings: "4 Servings",
    difficulty: "Medium",
    ingredients: [
      "Kaima Rice",
      "Chicken",
      "Ghee",
      "Onion",
      "Tomato",
      "Cashews and Raisins",
      "Garam Masala",
      "Mint Leaves"
    ],
    procedure: [
      "Saute the masala until aromatic.",
      "Cook the chicken gently in the masala base.",
      "Prepare the rice in ghee and whole spices.",
      "Layer and finish with fried onions, nuts and raisins."
    ],
    nutrition: ["510 kcal", "20 g Protein", "57 g Carbs", "17 g Fat"],
    history: "Thalassery biryani grew from Malabar trade routes, where Arab and Kerala culinary traditions met.",
    tips: ["Use kaima rice for authenticity.", "Do not overpower the spices.", "Finish with fried nuts for texture."]
  }
];

export function SearchExperience() {
  const [query, setQuery] = useState("Chicken Biryani");
  const [activeRecipeId, setActiveRecipeId] = useState("chicken-biryani");
  const [activeTab, setActiveTab] = useState<"ingredients" | "recipe" | "nutrition" | "history" | "tips">("ingredients");
  const [result, setResult] = useState<{ source: string; data: GeneratedRecipe } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/recipes/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query })
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || "Search failed.");
      }

      setResult(payload);
    } catch (searchError) {
      setError(searchError instanceof Error ? searchError.message : "Unable to search recipe.");
    } finally {
      setLoading(false);
    }
  }

  const fallbackRecipe = curatedRecipes.find((recipe) => recipe.id === activeRecipeId) || curatedRecipes[0];
  const activeRecipe = result?.data
    ? {
        title: result.data.title,
        description: result.data.description || fallbackRecipe.description,
        cookingTime: result.data.cookingTime,
        servings: result.data.servings,
        difficulty: result.data.dietaryClassification,
        ingredients: result.data.ingredients,
        procedure: result.data.procedure.map((step) => step.instruction),
        nutrition: [
          `${result.data.nutrition.calories} kcal`,
          result.data.nutrition.protein,
          result.data.nutrition.carbohydrates,
          result.data.nutrition.fat
        ],
        history: result.data.history || fallbackRecipe.history,
        tips: result.data.cookingTips
      }
    : fallbackRecipe;

  return (
    <div className="grid gap-6 xl:grid-cols-[0.34fr_0.66fr]">
      <section className="soft-panel p-5 sm:p-6">
        <div className="flex gap-3">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Chicken Biryani"
            className="border-[#d6bf98] bg-white/80"
          />
          <Button onClick={handleSearch} disabled={loading || query.trim().length < 2} className="bg-[#7c1f1f] text-white hover:bg-[#641717]">
            {loading ? <Sparkles className="h-4 w-4 animate-spin" /> : "Search"}
          </Button>
        </div>
        <p className="mt-4 text-sm text-[#5f513f]">Search any dish and get detailed recipes, nutrition, history and more.</p>
        {error ? <p className="mt-4 rounded-2xl bg-[#8f2d2d]/10 px-4 py-3 text-sm text-[#8f2d2d]">{error}</p> : null}

        <div className="mt-8">
          <h3 className="font-display text-[30px] text-[#4f2712]">Top Results</h3>
          <div className="mt-4 space-y-3">
            {curatedRecipes.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setQuery(item.title);
                  setActiveRecipeId(item.id);
                  setActiveTab("ingredients");
                  setResult(null);
                }}
                className={`flex w-full items-center gap-3 rounded-[18px] border p-3 text-left transition hover:bg-white ${
                  activeRecipeId === item.id && !result ? "border-[#b57b63] bg-[#fff7ef]" : "border-[#e0ceb2] bg-white/80"
                }`}
              >
                <div className="h-20 w-20 overflow-hidden rounded-[14px] border border-[#ead9c0] bg-[#f0dfbb]">
                  <img src="/reference/search-biryani.png" alt={item.title} className="h-full w-full object-cover" />
                </div>
                <div>
                  <p className="font-display text-[24px] leading-tight text-[#4f2712]">{item.title}</p>
                  <p className="mt-1 text-sm leading-6 text-[#5f513f]">{item.blurb}</p>
                </div>
              </button>
            ))}
          </div>
          <Button variant="outline" className="mt-5 w-full border-[#d9bf93] bg-white/70 text-[#5a2d14] hover:bg-white">
            View More Results
          </Button>
        </div>
      </section>

      <section className="soft-panel p-5 sm:p-6">
        <div className="grid gap-5 lg:grid-cols-[0.53fr_0.47fr]">
          <div className="overflow-hidden rounded-[24px] border border-[#e1ceb0] bg-[#f0dfbb]">
            <img src="/reference/search-biryani.png" alt={activeRecipe.title} className="h-full w-full object-cover" />
          </div>
          <div>
            <h2 className="font-display text-[42px] leading-tight text-[#4f2712]">{activeRecipe.title}</h2>
            <p className="mt-3 text-sm leading-7 text-[#5f513f]">{activeRecipe.description}</p>
            <div className="mt-5 flex flex-wrap gap-4 text-sm text-[#5f513f]">
              <Stat icon={Clock3} text={activeRecipe.cookingTime} />
              <Stat icon={Users} text={activeRecipe.servings} />
              <Stat icon={UtensilsCrossed} text={activeRecipe.difficulty} />
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-[22px] border border-[#e1ceb0] bg-white/78">
          <div className="flex flex-wrap border-b border-[#ead9c0] px-4">
            {[
              { id: "ingredients", label: "Ingredients" },
              { id: "recipe", label: "Recipe" },
              { id: "nutrition", label: "Nutrition" },
              { id: "history", label: "History" },
              { id: "tips", label: "Tips" }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`border-b-2 px-5 py-4 text-sm transition ${
                  activeTab === tab.id ? "border-[#7e2222] text-[#4f2712]" : "border-transparent text-[#6a5a46]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-5">
            {loading ? <p className="text-sm text-[#7a6a53]">Searching cookbook records...</p> : null}
            {activeTab === "ingredients" ? (
              <div className="grid gap-x-10 gap-y-4 md:grid-cols-2">
                {activeRecipe.ingredients.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm text-[#534635]">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#5a2d14]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            ) : null}

            {activeTab === "recipe" ? (
              <div className="space-y-3">
                {activeRecipe.procedure.map((item, index) => (
                  <div key={`${index + 1}-${item}`} className="rounded-[16px] border border-[#efe0c9] bg-[#fffaf1] px-4 py-3 text-sm leading-7 text-[#534635]">
                    <span className="font-medium text-[#4f2712]">Step {index + 1}:</span> {item}
                  </div>
                ))}
              </div>
            ) : null}

            {activeTab === "nutrition" ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {activeRecipe.nutrition.map((item) => (
                  <div key={item} className="rounded-[16px] border border-[#efe0c9] bg-[#fffaf1] px-4 py-5 text-center font-display text-[26px] text-[#5a2d14]">
                    {item}
                  </div>
                ))}
              </div>
            ) : null}

            {activeTab === "history" ? <p className="text-sm leading-8 text-[#534635]">{activeRecipe.history}</p> : null}

            {activeTab === "tips" ? (
              <div className="space-y-3">
                {activeRecipe.tips.map((item) => (
                  <div key={item} className="rounded-[16px] border border-[#efe0c9] bg-[#fffaf1] px-4 py-3 text-sm text-[#534635]">
                    {item}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ icon: Icon, text }: { icon: typeof Clock3; text: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#e1ceb0] bg-white/75 px-3 py-2">
      <Icon className="h-4 w-4 text-[#7a4a18]" />
      {text}
    </span>
  );
}
