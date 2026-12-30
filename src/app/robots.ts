import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://flower-shop.flowerr.workers.dev";
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/apogee/", "/about", "/safety", "/terms", "/privacy"],
        disallow: ["/admin", "/api/", "/auth/", "/shop"],
      },
    ],
    sitemap: `${baseUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
