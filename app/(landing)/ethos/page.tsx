import { Metadata } from 'next';
import { EthosPage } from '@/features/public-site/screens'
import { ogImages, twitterImages } from '@/features/public-site/lib/share-image';

const title = 'Our Ethos';
const description = 'The mission and story behind Opensource.Builders - helping you find and build open source alternatives.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    images: ogImages,
    title: title,
    description: description,
    url: "/ethos",
    type: "website",
  },
  twitter: {
    images: twitterImages,
    card: "summary_large_image",
    title: title,
    description: description,
  },
  alternates: {
    canonical: "/ethos",
  },
};

export default function About() {
  return <EthosPage />
}