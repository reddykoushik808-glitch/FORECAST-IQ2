"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { Camera, Clock3, LoaderCircle, UploadCloud, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { GeneratedRecipe } from "@/lib/types";

const sampleIngredients = [
  { name: "Tomato", image: "/reference/scan-tomato.png" },
  { name: "Onion", image: "/reference/scan-onion.png" },
  { name: "Garlic", image: "/reference/scan-garlic.png" },
  { name: "Green Chili", image: "/reference/scan-chili.png" },
  { name: "Coriander", image: "/reference/scan-coriander.png" }
] as const;

const sampleRecipe = {
  title: "Tomato Onion Curry",
  description: "A simple and delicious curry made with tomatoes, onions and spices.",
  cookingTime: "30 mins",
  servings: "4 Servings",
  difficulty: "Easy",
  nutrition: {
    calories: "220 kcal",
    protein: "6 g",
    carbohydrates: "28 g",
    fat: "10 g"
  }
};

export function ScanExperience() {
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<{ source: string; detected: { ingredients: string[] }; data: GeneratedRecipe } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please upload a JPG, PNG, or WEBP image.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Please upload an image smaller than 10MB.");
      return;
    }

    setError(null);
    setLoading(true);
    setPreview(URL.createObjectURL(file));

    const base64 = await fileToBase64(file);

    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: base64.split(",")[1],
          mimeType: file.type
        })
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || "Scan failed.");
      }

      setResult(payload);
    } catch (scanError) {
      setError(scanError instanceof Error ? scanError.message : "Unable to scan image.");
    } finally {
      setLoading(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [],
      "image/png": [],
      "image/webp": []
    },
    maxFiles: 1,
    noClick: true
  });

  const detectedIngredients = result?.detected.ingredients.length ? result.detected.ingredients : sampleIngredients.map((item) => item.name);
  const displayedRecipe = result
    ? {
        title: result.data.title,
        description: result.data.description || sampleRecipe.description,
        cookingTime: result.data.cookingTime,
        servings: result.data.servings,
        difficulty: result.data.dietaryClassification,
        nutrition: {
          calories: `${result.data.nutrition.calories} kcal`,
          protein: result.data.nutrition.protein,
          carbohydrates: result.data.nutrition.carbohydrates,
          fat: result.data.nutrition.fat
        }
      }
    : sampleRecipe;

  return (
    <div className="grid gap-6 lg:grid-cols-[0.42fr_0.58fr]">
      <section className="soft-panel p-5 sm:p-6">
        <div className="flex min-h-full flex-col justify-center space-y-5">
          <div
            {...getRootProps()}
            className={`rounded-[24px] border border-dashed px-6 py-14 text-center transition ${
              isDragActive ? "border-[#a04332] bg-[#fff4e7]" : "border-[#ddc7a7] bg-[#fffaf1]"
            }`}
          >
            <input {...getInputProps()} capture="environment" />
            <UploadCloud className="mx-auto h-12 w-12 text-[#6c3f17]" />
            <p className="mt-5 font-display text-[34px] leading-tight text-[#4f2712]">Upload or Drag & Drop</p>
            <p className="mt-2 text-sm text-[#6d5a44]">PNG, JPG, WEBP up to 10MB</p>
            <Button type="button" className="mt-6 bg-[#7c1f1f] text-white hover:bg-[#641717]" onClick={open}>
              Choose Image
            </Button>
          </div>

          <div className="flex justify-center text-sm text-[#796954]">or</div>

          <Button type="button" variant="outline" className="w-full border-[#d9bf93] bg-white/70 text-[#5a2d14] hover:bg-white" onClick={open}>
            <Camera className="mr-2 h-4 w-4" />
            Take a Photo
          </Button>

          {preview ? (
            <div className="overflow-hidden rounded-[20px] border border-[#dfcdad] bg-white/80">
              <img src={preview} alt="Ingredient preview" className="h-44 w-full object-cover" />
            </div>
          ) : null}

          {error ? <p className="rounded-2xl bg-[#8f2d2d]/10 px-4 py-3 text-sm text-[#8f2d2d]">{error}</p> : null}
        </div>
      </section>

      <section className="space-y-5">
        <div className="soft-panel p-5 sm:p-6">
          <h2 className="font-display text-[32px] text-[#4f2712]">Detected Ingredients</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
            {detectedIngredients.map((item) => {
              const sample = sampleIngredients.find((ingredient) => ingredient.name.toLowerCase() === item.toLowerCase());
              return (
                <div key={item} className="rounded-[18px] border border-[#e1ceb0] bg-white/82 p-3 text-center">
                  <div className="mx-auto flex h-[78px] w-[78px] items-center justify-center overflow-hidden rounded-[18px] bg-[#fff7ea] shadow-[inset_0_0_0_1px_rgba(122,74,24,0.08)]">
                    {sample ? (
                      <img src={sample.image} alt={item} className="h-full w-full object-cover" />
                    ) : (
                      <span className="font-display text-2xl text-[#7a4a18]">{item.slice(0, 1)}</span>
                    )}
                  </div>
                  <p className="mt-3 text-sm text-[#4f4334]">{item}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="soft-panel p-5 sm:p-6">
          <h2 className="font-display text-[32px] text-[#4f2712]">Recipes You Can Make</h2>

          <div className="mt-5 rounded-[22px] border border-[#e1ceb0] bg-white/78 p-4">
            <div className="grid gap-5 lg:grid-cols-[0.38fr_0.62fr]">
              <div className="overflow-hidden rounded-[18px] border border-[#e5d3b4] bg-[#f1e2c6]">
                <img src="/reference/scan-curry.png" alt={displayedRecipe.title} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-[34px] leading-tight text-[#4f2712]">{displayedRecipe.title}</h3>
                      <p className="mt-3 max-w-[420px] text-sm leading-7 text-[#5d503e]">{displayedRecipe.description}</p>
                    </div>
                    {loading ? <LoaderCircle className="mt-1 h-5 w-5 animate-spin text-[#7c1f1f]" /> : null}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-5 text-sm text-[#4f4334]">
                    <InfoPill icon={Clock3} value={displayedRecipe.cookingTime} />
                    <InfoPill icon={Users} value={displayedRecipe.servings} />
                    <InfoPill value={displayedRecipe.difficulty} />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button type="button" className="bg-[#7c1f1f] text-white hover:bg-[#641717]">
                    View Recipe
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="soft-panel p-5 sm:p-6">
          <h3 className="font-display text-[28px] text-[#4f2712]">Nutrition (Per Serving)</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-4">
            <Metric label="Calories" value={displayedRecipe.nutrition.calories} />
            <Metric label="Protein" value={displayedRecipe.nutrition.protein} />
            <Metric label="Carbs" value={displayedRecipe.nutrition.carbohydrates} />
            <Metric label="Fat" value={displayedRecipe.nutrition.fat} />
          </div>
          <p className="mt-4 text-xs text-[#7b6a52]">AI-generated results may vary. Please verify important information.</p>
        </div>
      </section>
    </div>
  );
}

function InfoPill({ icon: Icon, value }: { icon?: typeof Clock3; value: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-[#4f4334]">
      {Icon ? <Icon className="h-4 w-4 text-[#7a4a18]" /> : null}
      {value}
    </span>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] border border-[#e2d2b8] bg-[#fff9ef] px-4 py-3 text-center">
      <p className="text-xs text-[#6e5f4c]">{label}</p>
      <p className="mt-2 font-display text-[26px] text-[#5a2d14]">{value}</p>
    </div>
  );
}

function fileToBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
