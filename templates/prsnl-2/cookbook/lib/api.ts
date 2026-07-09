import { NextRequest, NextResponse } from "next/server";
import { ZodTypeAny } from "zod";
import { applyRateLimit } from "@/lib/rate-limit";

export async function parseJsonBody<T extends ZodTypeAny>(request: NextRequest, schema: T) {
  const json = await request.json();
  return schema.parse(json);
}

export function rateLimitOrThrow(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  const key = forwarded?.split(",")[0]?.trim() || "anonymous";
  const result = applyRateLimit(key);

  if (!result.success) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429 }
    );
  }

  return null;
}
