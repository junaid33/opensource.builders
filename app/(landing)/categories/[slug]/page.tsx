import { Metadata } from "next";
import { fetchCategoryDetails } from "@/features/public-site/lib/data";
import { Container } from "@/features/public-site/components/shared";
import { CategoryPageClient } from "@/features/public-site/screens/CategoryPageClient";
import { notFound } from "next/navigation";
import { ogImages, twitterImages } from "@/features/public-site/lib/share-image";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const category = await fetchCategoryDetails(slug);
    const title = `Open Source Alternatives for ${category.name}`;
    const description = category.description || `Discover the best open source alternatives for ${category.name} software.`;

    return {
      title,
      description,
      openGraph: {
        images: ogImages,
        title,
        description,
        url: `/categories/${slug}`,
        type: "website",
      },
      twitter: {
        images: twitterImages,
        card: "summary_large_image",
        title,
        description,
      },
      alternates: {
        canonical: `/categories/${slug}`,
      },
    };
  } catch {
    return { title: "Category Not Found" };
  }
}

export default async function CategoryDetailPage({ params }: PageProps) {
  const { slug } = await params;

  let category;
  try {
    category = await fetchCategoryDetails(slug);
  } catch (e) {
    notFound();
  }

  return (
    <Container>
      <CategoryPageClient category={category} />
    </Container>
  );
}
