import type { Metadata } from "next";
import { site } from "@/config/site";

/** Social sharing image, generated at build time by src/app/og-image.png/route.tsx. */
export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${site.name}: ${site.tagline}`,
};

type PageMeta = {
  title: string;
  description: string;
  /** Path with trailing slash, e.g. "/services/". */
  path: string;
  /** Use the title as-is instead of the "%s | Swan Salon & Skin" template. */
  absoluteTitle?: boolean;
};

/** Per-page metadata with canonical URL, Open Graph and Twitter tags. */
export function pageMetadata({ title, description, path, absoluteTitle = false }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_CA",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}
