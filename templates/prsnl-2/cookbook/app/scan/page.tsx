import { PageHero } from "@/components/sections/page-hero";
import { ScanExperience } from "@/components/scan-experience";

export default function ScanPage() {
  return (
    <div>
      <PageHero
        title="Scan Ingredients"
        description="Upload an image of your ingredients and let AI suggest the best recipes for you."
      />
      <ScanExperience />
    </div>
  );
}
