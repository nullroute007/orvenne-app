import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/apparel", "/eyewear", "/footwear", "/lookbook", "/archive", "/about", "/faq", "/privacy"]
    .map((path) => ({ url: `https://orvenneedesign.vercel.app${path}` }));
}