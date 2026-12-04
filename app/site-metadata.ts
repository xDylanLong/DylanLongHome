import type { Metadata } from "next";
import { homeHeroImage, siteCopy, siteUrl } from "./site-data";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, siteUrl);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description,
      url,
      siteName: "Dylan Long",
      locale: "en_US",
      images: [{
        url: new URL(homeHeroImage.src, siteUrl),
        width: homeHeroImage.width,
        height: homeHeroImage.height,
        alt: siteCopy.en.home.heroAlt,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [new URL(homeHeroImage.src, siteUrl)],
    },
  };
}
