import { ExploreExperience } from "@/components/explore-experience";
import { PageHero } from "@/components/sections/page-hero";

export default function ExplorePage() {
  return (
    <div>
      <PageHero
        title="Explore Traditional Foods"
        description="Explore authentic traditional foods by country, state and region."
      />
      <ExploreExperience />
    </div>
  );
}
