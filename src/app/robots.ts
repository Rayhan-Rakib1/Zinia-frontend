import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const privatePaths = ["/api/", "/auth/", "/account", "/checkout", "/profile", "/cart", "/wishlist"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privatePaths,
      },
      {
        userAgent: ["Googlebot", "Googlebot-Image", "Googlebot-Mobile"],
        allow: "/",
        disallow: privatePaths,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
