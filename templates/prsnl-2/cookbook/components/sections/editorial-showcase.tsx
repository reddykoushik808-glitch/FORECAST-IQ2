import Link from "next/link";
import { ArrowRight, Camera, Globe2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Camera,
    title: "Scan Ingredients",
    description: "Upload an image of ingredients and get recipe suggestions.",
    href: "/scan"
  },
  {
    icon: Search,
    title: "Search Recipes",
    description: "Search any dish and get detailed recipes and nutrition info.",
    href: "/search"
  },
  {
    icon: Globe2,
    title: "Explore Traditional Foods",
    description: "Explore traditional foods by country, state and region.",
    href: "/explore"
  }
];

export function EditorialShowcase() {
  return (
    <div>
      <section className="grid gap-7 lg:grid-cols-[0.4fr_0.6fr] lg:gap-0">
        <div className="flex flex-col justify-center px-2 py-4 lg:pr-10">
          <h1 className="max-w-md font-display text-[50px] leading-[0.96] tracking-[-0.04em] text-[#5a2d14] sm:text-[62px] lg:text-[74px]">
            Discover Recipes From Around the World
          </h1>
          <div className="my-6 ornament-divider">
            <span />
          </div>
          <p className="max-w-md text-[18px] leading-9 text-[#5a4d3c]">
            Explore traditional cuisines, scan ingredients, search any dish, and discover the rich food heritage of every region.
          </p>
          <Button
            asChild
            className="mt-8 h-12 w-fit rounded-xl bg-[#7c1f1f] px-6 text-base text-white shadow-[0_12px_24px_rgba(115,24,24,0.2)] hover:bg-[#641717]"
          >
            <Link href="/scan">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="relative min-h-[340px] overflow-hidden rounded-[28px] border border-[#dfccad] bg-[#e7d3af] lg:min-h-[620px] lg:rounded-l-[0] lg:border-y-0 lg:border-r-0 lg:border-l">
          <img src="/reference/home-hero.png" alt="Global cookbook hero" className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <article key={feature.title} className="paper-card p-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#edd7b2] text-[#7a4a18] shadow-[inset_0_0_0_1px_rgba(122,74,24,0.06)]">
                <Icon className="h-7 w-7" />
              </div>
              <h2 className="mt-5 font-display text-[34px] leading-tight text-[#3a2312]">{feature.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[#5d503e]">{feature.description}</p>
            </article>
          );
        })}
      </section>
    </div>
  );
}
