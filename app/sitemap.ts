import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { services } from "@/lib/services";
import { site, sitePaths } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...sitePaths,
    ...services.map((service) => `/services/${service.slug}`),
    ...posts.map((post) => `/blog/${post.slug}`),
  ];

  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
