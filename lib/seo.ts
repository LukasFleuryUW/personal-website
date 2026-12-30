import type { Metadata } from "next";

// The www address is the one that works, so every shared link uses it.
export const SITE_URL = "https://www.lukasfleury.com";

const DEFAULT_IMAGE = {
  src: "/images/og-image.png",
  alt: "Lukas Fleury, Mechanical Engineering portfolio",
};

// Page title, description, and the preview card shown when a link is shared.
// Preview images are 1200 x 630.
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  image?: { src: string; alt: string };
}): Metadata {
  const images = [{ url: image.src, width: 1200, height: 630, alt: image.alt }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Lukas Fleury",
      url: path,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
