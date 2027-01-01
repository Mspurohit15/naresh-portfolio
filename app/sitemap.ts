import type { MetadataRoute } from "next";
import { cases, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, ...cases.map((c) => ({ url: `${site.url}/work/${c.slug}` }))];
}
