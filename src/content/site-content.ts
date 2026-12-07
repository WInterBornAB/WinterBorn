export type Language = "sv" | "en";

export const remoteRaidLinks = {
  landing: "https://remoteraid.app/remote-raids",
  googlePlay: "https://play.google.com/store/apps/details?id=app.remoteraid",
} as const;

export type Product = {
  name: string;
  eyebrow: string;
  description: string;
  status: string;
  href?: string;
  external?: boolean;
  logo?: string;
};

export type SiteContent = {
  nav: { products: string; about: string; contact: string };
  hero: { title: string; description: string; explore: string; contact: string };
  products: { kicker: string; title: string; intro: string; featuredLink: string; playLink: string; previewAlt: string; items: Product[] };
  about: { kicker: string; title: string; body: string };
  company: { kicker: string; title: string; body: string; location: string; registration: string };
  contact: { kicker: string; title: string; body: string; email: string };
  footer: { rights: string };
};

export const siteContent: Record<Language, SiteContent> = {
  sv: {
    nav: { products: "Produkter", about: "Om", contact: "Kontakt" },
    hero: {
      title: "Digitala produkter för det du gillar att göra.",
      description: "Vi bygger digitala tjänster för spel, träning, fritid och hemmet. Med fokus på enkelhet, användbarhet och upplevelsen i varje detalj.",
      explore: "Utforska Remote Raid",
      contact: "Kontakta oss",
    },
    products: {
      kicker: "Produkter",
      featuredLink: "Läs mer om Remote Raid",
      playLink: "Ladda ner på Google Play",
      previewAlt: "Remote Raids gränssnitt med val mellan Raids och Dynamax Raids.",
      title: "Byggda för att användas.",
      intro: "Fyra produkter i olika faser, samlade under samma bolag och samma ambition: tydliga digitala lösningar som höjer upplevelser.",
      items: [
        {
          name: "Remote Raid",
          eyebrow: "Gaming utility",
          description: "En digital tjänst som hjälper Pokémon GO-spelare att hitta, organisera och genomföra remote raids på ett smidigt sätt.",
          status: "Finns på Google Play",
        },
        {
          name: "WNTR Training",
          logo: "/brand/wntr-training.svg",
          eyebrow: "Training platform",
          description: "En träningsplattform för atleter och coacher med strukturerade program, progression och enkel uppföljning.",
          status: "Under utveckling",
        },
        {
          name: "LureWise",
          eyebrow: "Fishing intelligence",
          description: "En kommande plattform för smartare val av fiskedrag, tackelhantering och fångstloggning.",
          status: "Kommer senare",
        },
        {
          name: "Renovering & hem",
          eyebrow: "Renovering och bostadsägande",
          description: "Vi utvecklar en smart plattform för bostadsägare som samlar renoveringsplanering, budget, materialval och dokumentation på ett ställe – från första idé till färdigt hem. För villor, bostadsrätter och fritidshus.",
          status: "Under utveckling",
        },
      ],
    },
    about: {
      kicker: "Om WinterBorn",
      title: "Ett produktbolag, flera idéer.",
      body: "WinterBorn AB utvecklar och driver egna digitala produkter. Fokus ligger på enkelhet, användbarhet och långsiktiga lösningar som kan växa med sina användare.",
    },
    company: {
      kicker: "Bolaget",
      title: "WinterBorn AB",
      body: "Svenskt aktiebolag med fokus på utveckling och drift av digitala produkter och tjänster.",
      location: "Växjö, Sverige",
      registration: "Org.nr 559604-4239",
    },
    contact: {
      kicker: "Kontakt",
      title: "Hör av dig.",
      body: "För frågor om WinterBorn eller våra produkter.",
      email: "hello@winterborn.se",
    },
    footer: { rights: "WinterBorn AB. Alla rättigheter förbehållna." },
  },
  en: {
    nav: { products: "Products", about: "About", contact: "Contact" },
    hero: {
      title: "Digital products for what you love doing.",
      description: "We build digital services for gaming, training, leisure and the home. With a focus on simplicity, usability and the details that shape the experience.",
      explore: "Explore Remote Raid",
      contact: "Contact us",
    },
    products: {
      kicker: "Products",
      featuredLink: "Learn more about Remote Raid",
      playLink: "Get it on Google Play",
      previewAlt: "Remote Raid interface with a choice between Raids and Dynamax Raids.",
      title: "Built to be used.",
      intro: "Four products at different stages, brought together by one company and one ambition: clear digital solutions that elevate experiences.",
      items: [
        {
          name: "Remote Raid",
          eyebrow: "Gaming utility",
          description: "A digital service that helps Pokémon GO players find, organize and take part in remote raids with ease.",
          status: "Available on Google Play",
        },
        {
          name: "WNTR Training",
          logo: "/brand/wntr-training.svg",
          eyebrow: "Training platform",
          description: "A training platform for athletes and coaches with structured programming, progression and simple follow-up.",
          status: "In development",
        },
        {
          name: "LureWise",
          eyebrow: "Fishing intelligence",
          description: "An upcoming platform for smarter lure selection, tackle management and catch logging.",
          status: "Coming later",
        },
        {
          name: "Renovation & home",
          eyebrow: "Home renovation platform",
          description: "We’re developing a smart platform for property owners that brings renovation planning, budgets, material choices and documentation together in one place, from the first idea to a finished home. For houses, owner-occupied apartments and holiday homes.",
          status: "In development",
        },
      ],
    },
    about: {
      kicker: "About WinterBorn",
      title: "One product company, several ideas.",
      body: "WinterBorn AB develops and operates its own digital products, with a focus on simplicity, usability and long-term solutions that can grow with their users.",
    },
    company: {
      kicker: "Company",
      title: "WinterBorn AB",
      body: "A Swedish limited company focused on developing and operating digital products and services.",
      location: "Växjö, Sweden",
      registration: "Company no. 559604-4239",
    },
    contact: {
      kicker: "Contact",
      title: "Get in touch.",
      body: "For questions about WinterBorn or our products.",
      email: "hello@winterborn.se",
    },
    footer: { rights: "WinterBorn AB. All rights reserved." },
  },
};
