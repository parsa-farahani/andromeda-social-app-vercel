import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://andromeda-social-app-vercel-tau.vercel.app",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
   //  {
   //    url: "https://andromeda-social-app-vercel-tau.vercel.app/about",
   //    lastModified: new Date(),
   //    changeFrequency: "monthly",
   //    priority: 0.8,
   //  },
  ];
}