import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${profile.siteUrl}/gui`, priority: 1 },
    { url: `${profile.siteUrl}/terminal`, priority: 0.8 },
  ];
}
