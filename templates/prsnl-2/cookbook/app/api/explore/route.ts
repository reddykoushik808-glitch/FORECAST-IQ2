import { NextRequest, NextResponse } from "next/server";
import { parseJsonBody, rateLimitOrThrow } from "@/lib/api";
import { foodsSchema } from "@/lib/ai/validators";
import { generateRegionalFoods } from "@/lib/ai/groq";
import { getRegionalFoods, saveRegionalFoods } from "@/lib/cache-service";
import { seedNavigation } from "@/lib/navigation-data";
import { exploreFoodsSchema } from "@/lib/schemas";
import { connectToDatabase } from "@/lib/db";
import { CountryModel } from "@/models/country";
import { RegionModel } from "@/models/region";
import { StateModel } from "@/models/state";

export async function GET() {
  try {
    await connectToDatabase();

    const [countries, states, regions] = await Promise.all([
      CountryModel.find().sort({ name: 1 }).lean(),
      StateModel.find().sort({ state: 1 }).lean(),
      RegionModel.find().sort({ region: 1 }).lean()
    ]);

    if (countries.length) {
      return NextResponse.json({ countries, states, regions });
    }
  } catch {
    // Fall back to bundled navigation data when MongoDB is not configured yet.
  }

  return NextResponse.json({
    countries: seedNavigation.map(({ name, code, flag }) => ({ name, code, flag })),
    states: seedNavigation.flatMap((country) =>
      country.states.map((state) => ({ country: country.name, state: state.name }))
    ),
    regions: seedNavigation.flatMap((country) =>
      country.states.flatMap((state) =>
        state.regions.map((region) => ({ country: country.name, state: state.name, region }))
      )
    )
  });
}

export async function POST(request: NextRequest) {
  const limited = rateLimitOrThrow(request);
  if (limited) {
    return limited;
  }

  try {
    const { country, state, region } = await parseJsonBody(request, exploreFoodsSchema);
    const cached = await getRegionalFoods(country, state, region);

    if (cached.length) {
      return NextResponse.json({ source: "cache", data: cached });
    }

    const generated = await generateRegionalFoods(country, state, region);
    const validated = foodsSchema.parse(generated);

    const saved = await saveRegionalFoods(country, state, region, validated.foods);
    return NextResponse.json({ source: "ai", data: saved });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to load regional foods." },
      { status: 500 }
    );
  }
}
