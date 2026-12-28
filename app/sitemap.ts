import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://www.seenrotech.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL },
    { url: `${BASE_URL}/about` },
    { url: `${BASE_URL}/solutions` },
    { url: `${BASE_URL}/core` },
    { url: `${BASE_URL}/security-ai` },
    { url: `${BASE_URL}/faq` },
    { url: `${BASE_URL}/contact` },
  ];
}
