// app\sitemap.ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://foamix.com.ua/",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://foamix.com.ua/business",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
