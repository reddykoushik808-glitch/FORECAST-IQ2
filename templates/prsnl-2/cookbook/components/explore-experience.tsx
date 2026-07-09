"use client";

import { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FoodEntry } from "@/lib/types";

type NavPayload = {
  countries: Array<{ name: string; code: string; flag: string }>;
  states: Array<{ country: string; state: string }>;
  regions: Array<{ country: string; state: string; region: string }>;
};

const fallbackNavigation: NavPayload = {
  countries: [{ name: "India", code: "IN", flag: "IN" }],
  states: [{ country: "India", state: "Andhra Pradesh" }],
  regions: [{ country: "India", state: "Andhra Pradesh", region: "North Andhra" }]
};

const fallbackFoods: FoodEntry[] = [
  {
    foodName: "Pesarattu",
    description: "A healthy green gram dosa popular in North Andhra.",
    history: "Often served for breakfast and loved for its earthy, comforting taste.",
    ingredients: [],
    recipe: [],
    nutrition: { calories: 220, protein: "9 g", carbohydrates: "28 g", fat: "7 g" },
    culturalSignificance: "",
    aiModel: "reference",
    generatedAt: ""
  },
  {
    foodName: "Pulasa Fish Curry",
    description: "Famous fish curry made with Pulasa fish and local spices.",
    history: "A seasonal delicacy celebrated in river communities of coastal Andhra.",
    ingredients: [],
    recipe: [],
    nutrition: { calories: 310, protein: "24 g", carbohydrates: "8 g", fat: "20 g" },
    culturalSignificance: "",
    aiModel: "reference",
    generatedAt: ""
  },
  {
    foodName: "Appam",
    description: "Soft rice appam served with coconut chutney.",
    history: "This airy pancake is widely enjoyed across South Indian households and festive tables.",
    ingredients: [],
    recipe: [],
    nutrition: { calories: 190, protein: "4 g", carbohydrates: "32 g", fat: "5 g" },
    culturalSignificance: "",
    aiModel: "reference",
    generatedAt: ""
  },
  {
    foodName: "Bobbatlu",
    description: "Sweet flatbread stuffed with jaggery and lentils.",
    history: "A celebratory sweet commonly prepared during festivals and family gatherings.",
    ingredients: [],
    recipe: [],
    nutrition: { calories: 280, protein: "6 g", carbohydrates: "42 g", fat: "9 g" },
    culturalSignificance: "",
    aiModel: "reference",
    generatedAt: ""
  }
];

const foodImages: Record<string, string> = {
  Pesarattu: "/reference/food-pesarattu.png",
  "Pulasa Fish Curry": "/reference/food-pulasa-curry.png",
  Appam: "/reference/food-appam.png",
  Bobbatlu: "/reference/food-bobbatlu.png"
};

export function ExploreExperience() {
  const [navigation, setNavigation] = useState<NavPayload>(fallbackNavigation);
  const [country, setCountry] = useState("India");
  const [state, setState] = useState("Andhra Pradesh");
  const [region, setRegion] = useState("North Andhra");
  const [loading, setLoading] = useState(false);
  const [foods, setFoods] = useState<FoodEntry[]>(fallbackFoods);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadNavigation() {
      try {
        const response = await fetch("/api/explore");
        if (!response.ok) return;
        const payload = await response.json();
        setNavigation(payload);
      } catch {
        setNavigation(fallbackNavigation);
      }
    }

    loadNavigation();
  }, []);

  const filteredStates = navigation.states.filter((entry) => entry.country === country);
  const filteredRegions = navigation.regions.filter((entry) => entry.country === country && entry.state === state);

  useEffect(() => {
    if (filteredStates.length && !filteredStates.some((entry) => entry.state === state)) {
      setState(filteredStates[0].state);
    }
  }, [filteredStates, state]);

  useEffect(() => {
    if (filteredRegions.length && !filteredRegions.some((entry) => entry.region === region)) {
      setRegion(filteredRegions[0].region);
    }
  }, [filteredRegions, region]);

  useEffect(() => {
    setFoods(fallbackFoods);
  }, [country, state, region]);

  async function handleExplore() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/explore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ country, state, region })
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || "Unable to explore foods.");
      }
      setFoods(payload.data);
    } catch (exploreError) {
      setError(exploreError instanceof Error ? exploreError.message : "Unable to load foods.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="soft-panel overflow-hidden p-5 sm:p-6">
      <div className="grid gap-5 md:grid-cols-3">
        <SelectField label="Select Country" value={country} onChange={setCountry} options={navigation.countries.map((entry) => entry.name)} />
        <SelectField label="Select State" value={state} onChange={setState} options={filteredStates.map((entry) => entry.state)} />
        <SelectField label="Select Region" value={region} onChange={setRegion} options={filteredRegions.map((entry) => entry.region)} />
      </div>

      {error ? <p className="mt-4 rounded-2xl bg-[#8f2d2d]/10 px-4 py-3 text-sm text-[#8f2d2d]">{error}</p> : null}

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.32fr_0.68fr]">
        <div>
          <div className="flex h-full items-center justify-center rounded-[24px] bg-[radial-gradient(circle_at_center,rgba(209,169,111,0.16),transparent_70%)] p-4">
            <div className="overflow-hidden rounded-[18px]">
              <img src="/reference/explore-map.png" alt="Map visual" className="h-auto w-full max-w-[260px]" />
            </div>
          </div>
        </div>

        <div>
          <div className="mb-5 text-center">
            <h2 className="font-display text-[40px] leading-tight text-[#4f2712]">Traditional Foods of {region}</h2>
            <div className="mx-auto mt-3 ornament-divider">
              <span />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {foods.map((food) => (
              <article key={food.foodName} className="overflow-hidden rounded-[22px] border border-[#e1ceb0] bg-white/80 shadow-[0_12px_24px_rgba(92,65,35,0.05)]">
                <div className="h-[170px] overflow-hidden bg-[#f0dfbb]">
                  <img src={foodImages[food.foodName] || "/reference/food-pesarattu.png"} alt={food.foodName} className="h-full w-full object-cover" />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-display text-[28px] leading-tight text-[#4f2712]">{food.foodName}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5d503e]">{food.description}</p>
                  <Button variant="outline" className="mt-4 border-[#d8bd95] bg-white text-[#5a2d14] hover:bg-[#fff6eb]">
                    View Details
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <Button onClick={handleExplore} disabled={loading} className="bg-[#7c1f1f] px-8 text-white hover:bg-[#641717]">
              {loading ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : null}
              View More Foods
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <label className="block space-y-2 text-sm text-[#5d503e]">
      <span>{label}</span>
      <select
        className="h-12 w-full rounded-[16px] border border-[#d8bd95] bg-white/80 px-4 text-[#4f4334] outline-none focus-visible:ring-2 focus-visible:ring-[#c89c59]"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
