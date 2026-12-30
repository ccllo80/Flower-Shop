import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://flower-shop.flowerr.workers.dev").replace(/\/$/, "");
  const paths = ["/apogee/", "/about", "/safety", "/terms", "/privacy"];
  return paths.map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "/apogee/" ? 1 : 0.5,
  }));
}
