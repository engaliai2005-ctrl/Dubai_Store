/**
 * Dubai Store — Sitemap generator
 * Generated for GitHub Pages static export
 */

import type { MetadataRoute } from "next";
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from "../lib/seed-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://engaliai2005-ctrl.github.io/Dubai_Store";
  const now = new Date();

  const categoryEntries: MetadataRoute.Sitemap = INITIAL_CATEGORIES.map((cat) => ({
    url: `${baseUrl}/products/${cat.id}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.85,
  }));

  const productEntries: MetadataRoute.Sitemap = INITIAL_PRODUCTS.map((product) => ({
    url: `${baseUrl}/product/${product.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    ...categoryEntries,
    ...productEntries,
  ];
}
