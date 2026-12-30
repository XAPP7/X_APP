import type { MetadataRoute } from "next";
import { projects } from "@/lib/hq/projects";
import { hq } from "@/lib/hq/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: hq.url }, ...projects.map(({ slug }) => ({ url: `${hq.url}/projects/${slug}` }))];
}
