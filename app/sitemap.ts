import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...site.pages.map((page) => page.href),
    ...services.map((service) => `/services/${service.slug}`),
    ...posts.map((post) => `/blog/${post.slug}`),
    ...site.legalPages.map((page) => page.href),
  ];

  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
