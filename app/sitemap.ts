import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/products";
import { siteUrl } from "@/lib/site";

// Régénéré au plus toutes les heures, pour inclure les nouveaux pagnes.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  return [
    { url: siteUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/catalogue`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    ...products.map((p) => ({
      url: `${siteUrl}/produit/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: p.available ? 0.8 : 0.4,
      ...(p.image.startsWith("http") ? { images: [p.image] } : {}),
    })),
  ];
}
