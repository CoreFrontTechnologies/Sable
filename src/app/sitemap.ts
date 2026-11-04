import { MetadataRoute } from "next";
import { servicesData } from "@/data/services";
import { articlesData } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sablestrategy.com"; // Configurable base domain
  const currentDate = new Date().toISOString().split("T")[0];

  const staticPages = [
    "",
    "/services",
    "/industries",
    "/approach",
    "/work",
    "/insights",
    "/about",
    "/faqs",
    "/contact",
    "/privacy-and-legal",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const servicePages = servicesData.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const insightPages = articlesData.map((a) => ({
    url: `${baseUrl}/insights/${a.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...servicePages, ...insightPages];
}
