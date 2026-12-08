import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { listVehicles } from "@/lib/vehicles";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const vehicles = listVehicles().filter((vehicle) => vehicle.published);
  return [
    { url: `${base}/`, changeFrequency: "daily", priority: 1 },
    { url: `${base}/results`, changeFrequency: "daily", priority: 0.5 },
    ...vehicles.map((vehicle) => ({
      url: `${base}/vehicles/${vehicle.slug}`,
      lastModified: lastModified(vehicle.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}

function lastModified(value: string) {
  const date = new Date(value.includes("T") ? value : value.replace(" ", "T"));
  return Number.isNaN(date.getTime()) ? undefined : date;
}
