import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/data/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const url = getSiteUrl();
  return [
    { url, changeFrequency: "monthly", priority: 1 },
    { url: `${url}/privacidad`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${url}/terminos`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
