import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RecipeDetailPage({ params }: { params: { slug: string } }) {
  const title = params.slug.replace(/-/g, " ");

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Card>
        <CardHeader>
          <CardTitle className="capitalize">Recipe detail: {title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-foreground/75">
          <p>This route is ready for deeper MongoDB-backed detail pages and can be connected to a saved recipe index or bookmarks flow.</p>
          <Link href="/search" className="text-primary underline underline-offset-4">Back to recipe search</Link>
        </CardContent>
      </Card>
    </div>
  );
}
