import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FoodDetailPage({ params }: { params: { slug: string } }) {
  const title = params.slug.replace(/-/g, " ");

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Card>
        <CardHeader>
          <CardTitle className="capitalize">Food detail: {title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-foreground/75">
          <p>This route is prepared for richer regional food detail rendering once you connect links from the explorer results or a saved archive.</p>
          <Link href="/explore" className="text-primary underline underline-offset-4">Back to explorer</Link>
        </CardContent>
      </Card>
    </div>
  );
}
