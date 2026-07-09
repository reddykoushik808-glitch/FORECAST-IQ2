import { PageHero } from "@/components/sections/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <div className="pb-16">
      <PageHero badge="Contact" title="Bring your region’s food story into the archive" description="Use this page as the starting point for editorial partnerships, culinary data curation, or product support." />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Card>
          <CardHeader><CardTitle>Contact details</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-foreground/75">
            <p>Email: hello@globalcookbook.app</p>
            <p>Partnerships: partnerships@globalcookbook.app</p>
            <p>Support: support@globalcookbook.app</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
