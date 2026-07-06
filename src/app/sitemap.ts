import type { MetadataRoute } from "next";

const BASE_URL = "https://clevelandwholesale.com";

const routes = [
  "",
  "/about",
  "/products",
  "/weekly-specials",
  "/delivery-area",
  "/become-a-customer",
  "/customer-login",
  "/contact",
  "/privacy-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/weekly-specials" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
