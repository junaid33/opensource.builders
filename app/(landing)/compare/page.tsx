import { Metadata } from 'next';
import { ComparisonPageClient } from '@/features/public-site/screens/ComparisonPage';
import { ogImages, twitterImages } from '@/features/public-site/lib/share-image';

const title = 'Compare Applications';
const description = 'Compare features and capabilities between applications.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    images: ogImages,
    title: title,
    description: description,
    url: "/compare",
    type: "website",
  },
  twitter: {
    images: twitterImages,
    card: "summary_large_image",
    title: title,
    description: description,
  },
  alternates: {
    canonical: "/compare",
  },
};

export default function ComparePage() {
  return <ComparisonPageClient />;
}
