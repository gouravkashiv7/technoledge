import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { services } from "@/lib/services";
import { site, sitePaths } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...sitePaths,
    ...services.map((service) => `/services/${service.slug}`),
  ];
  const url = (path: string) => new URL(path, site.url).toString();

  return [
    ...paths.map((path) => ({ url: url(path) })),
    // Only articles record when their text last changed.
    ...posts.map(({ slug, updated }) => ({
      url: url(`/blog/${slug}`),
      lastModified: updated,
    })),
  ];
}
