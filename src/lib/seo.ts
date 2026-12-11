import type { Metadata } from "next";
import { SITE } from "@/config/site";

export interface SeoImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: SeoImage;
  absoluteTitle?: boolean;
}

export const DEFAULT_OG_IMAGE: SeoImage = {
  url: "/images/gouv.webp",
  width: 1912,
  height: 937,
  alt: "Los Santos sur le serveur FiveM WESTLINE RP",
};

export function absoluteUrl(path: string) {
  return new URL(path, `${SITE.url}/`).toString();
}

export function createPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const canonical = absoluteUrl(path);
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  const socialImage = { ...image, url: absoluteUrl(image.url) };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      siteName: SITE.name,
      url: canonical,
      title: socialTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage.url],
    },
  };
}
