import { PageHero } from "@/components/sections/page-hero";
import { SearchExperience } from "@/components/search-experience";

export default function SearchPage() {
  return (
    <div>
      <PageHero
        title="Search Recipes"
        description="Search any dish and get detailed recipes, nutrition, history and more."
      />
      <SearchExperience />
    </div>
  );
}
