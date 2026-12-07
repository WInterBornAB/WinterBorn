import type { MetadataRoute } from "next";
import { languagePaths, siteUrl } from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    sv: new URL(languagePaths.sv, siteUrl).href,
    en: new URL(languagePaths.en, siteUrl).href,
    "x-default": new URL(languagePaths.sv, siteUrl).href,
  };
  return [languages.sv, languages.en].map((url) => ({
    url, changeFrequency: "monthly", priority: 1, alternates: { languages },
  }));
}
