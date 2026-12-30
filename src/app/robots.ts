import type { MetadataRoute } from "next";
import { hq } from "@/lib/hq/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${hq.url}/sitemap.xml` };
}
