import { PageHero } from "@/components/sections/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="pb-16">
      <PageHero badge="About" title="A digital archive for living food traditions" description="Global Cookbook blends AI tooling with heritage-minded storytelling so recipes feel both useful and culturally grounded." />
      <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:px-6 lg:px-8 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>What it does</CardTitle></CardHeader>
          <CardContent className="text-foreground/75">Ingredient vision, full recipe generation, and structured regional food exploration built on one reusable backend architecture.</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>How it behaves</CardTitle></CardHeader>
          <CardContent className="text-foreground/75">Every request checks MongoDB first, validates AI output, caches results, and returns polished data for a responsive frontend.</CardContent>
        </Card>
      </div>
    </div>
  );
}
