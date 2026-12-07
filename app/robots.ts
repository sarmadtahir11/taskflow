
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/signin", "/signup"],
      disallow: ["/dashboard"],
    },
    sitemap: "https://taskflow-lac-chi.vercel.app/sitemap.xml",
  };
}

