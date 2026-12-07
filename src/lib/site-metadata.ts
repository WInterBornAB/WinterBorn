import type { Metadata } from "next";
import type { Language } from "../content/site-content";

export const siteUrl = "https://www.winterborn.se";
export const languagePaths = { sv: "/", en: "/en" } as const;

const copy = {
  sv: {
    title: "WinterBorn AB – Digitala produkter för spel, träning, fritid och hem",
    description: "WinterBorn AB utvecklar Remote Raid, WNTR Training, LureWise och en renoveringsplattform för bostadsägare som samlar budget, materialval och dokumentation.",
    locale: "sv_SE",
  },
  en: {
    title: "WinterBorn AB – Digital products for gaming, training, leisure and home",
    description: "WinterBorn AB builds Remote Raid, WNTR Training, LureWise, and a renovation platform for property owners to manage budgets, materials and documents.",
    locale: "en_US",
  },
};

export function siteMetadata(language: Language): Metadata {
  const { title, description, locale } = copy[language];
  const canonical = languagePaths[language];
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical,
      languages: { ...languagePaths, "x-default": languagePaths.sv },
    },
    openGraph: {
      title, description, url: canonical, siteName: "WinterBorn AB", type: "website", locale,
      alternateLocale: copy[language === "sv" ? "en" : "sv"].locale,
    },
    twitter: { card: "summary", title, description },
  };
}
