import type { Metadata } from "next";
import { site } from "@/lib/site";

/** Metadata for an inner page, so it doesn't inherit the homepage's canonical URL. */
export function pageMetadata(
  title: string,
  description: string,
  path: `/${string}`,
): Metadata {
  const social = { title: `${title} | ${site.name}`, description };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...social,
      type: "website",
      locale: "en_IN",
      url: path,
      siteName: "Technoledge India",
    },
    twitter: { ...social, card: "summary_large_image" },
  };
}
