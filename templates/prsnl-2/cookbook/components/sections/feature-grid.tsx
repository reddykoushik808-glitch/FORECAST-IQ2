import { Camera, Globe2, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "Ingredient Scanner",
    description: "Turn a pantry snapshot into a complete recipe with nutrition and cooking tips.",
    icon: Camera
  },
  {
    title: "Dish Search",
    description: "Search for any dish and get a structured recipe with history and regional variations.",
    icon: Search
  },
  {
    title: "Traditional Foods Explorer",
    description: "Navigate by country, state, and region to uncover authentic heritage foods.",
    icon: Globe2
  }
];

export function FeatureGrid() {
  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-4xl text-primary">Built like a living cookbook</h2>
          <p className="mt-3 text-foreground/70">
            Every flow is designed for fast utility, beautiful presentation, and repeatable AI-backed results.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="animate-reveal" style={{ animationDelay: `${index * 120}ms` }}>
                <CardHeader>
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-foreground/70">
                  Premium visual design, validation-first APIs, and MongoDB-backed caching keep the experience fast and dependable.
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
