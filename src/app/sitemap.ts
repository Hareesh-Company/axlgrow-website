import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Add routes here as pages are built.
const routes = [
  "/",
  "/about",
  "/contact",
  "/services",
  "/services/staff-management",
  "/services/digital-marketing",
  "/services/it-services",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
