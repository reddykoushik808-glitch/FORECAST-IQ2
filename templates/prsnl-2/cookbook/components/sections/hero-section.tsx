import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20">
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_top_right,rgba(193,18,31,0.18),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(139,69,19,0.15),transparent_18%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="space-y-6 self-center animate-reveal">
          <Badge>Heritage cooking, reimagined</Badge>
          <h1 className="font-display text-5xl leading-tight text-primary sm:text-6xl">
            Explore recipes, ingredients, and food traditions across the world.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-foreground/75 sm:text-lg">
            Scan ingredients from your kitchen, search iconic dishes, and dive into regional food history with an elegant cookbook experience built for modern discovery.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/scan">Scan Ingredients</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/explore">Explore Regions</Link>
            </Button>
          </div>
        </div>
        <Card className="animate-float overflow-hidden border-primary/20 bg-gradient-to-br from-white/85 to-secondary/30">
          <CardContent className="space-y-4 p-0">
            <div className="border-b border-primary/10 p-6">
              <p className="font-display text-3xl text-primary">Tonight’s inspiration</p>
              <p className="mt-2 text-sm text-foreground/70">AI-assisted recipe generation with historical richness and regional authenticity.</p>
            </div>
            <div className="grid gap-3 p-6">
              {[
                "Ingredient vision with Gemini",
                "Recipe generation with Groq",
                "MongoDB caching for fast repeats",
                "Country to region food explorer"
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-primary/10 bg-background/70 px-4 py-3">
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
