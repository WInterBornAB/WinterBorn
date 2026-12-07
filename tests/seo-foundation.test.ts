import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { languagePaths, siteMetadata, siteUrl } from "../src/lib/site-metadata.ts";
import { remoteRaidLinks, siteContent } from "../src/content/site-content.ts";

const read = (path: string) => readFileSync(path, "utf8");

test("WinterBorn provides localized, canonical and reciprocal metadata", () => {
  assert.equal(siteUrl, "https://www.winterborn.se");
  for (const language of ["sv", "en"] as const) {
    const data = siteMetadata(language);
    assert.equal(data.alternates?.canonical, languagePaths[language]);
    assert.deepEqual(data.alternates?.languages, {sv:"/", en:"/en", "x-default":"/"});
    assert.match(String(data.description), /Remote Raid, WNTR Training, LureWise/);
  }
  assert.match(String(siteMetadata("sv").title), /Digitala produkter för spel, träning, fritid och hem/);
  assert.match(String(siteMetadata("sv").description), /bostadsägare/);
  assert.match(String(siteMetadata("en").description), /property owners/);
});

test("WinterBorn exposes both language versions in the sitemap and allows indexing", () => {
  const sitemap = read("src/app/sitemap.ts");
  const robots = read("src/app/robots.ts");
  assert.ok(sitemap.includes("languages.sv, languages.en"));
  assert.ok(sitemap.includes("alternates: { languages }"));
  assert.ok(robots.includes('allow: "/"'));
  assert.ok(robots.includes("https://www.winterborn.se/sitemap.xml"));
});

test("Renovation is in development in both languages and serves more than houses", () => {
  for (const [language, name, status] of [["sv","Renovering & hem","Under utveckling"], ["en","Renovation & home","In development"]] as const) {
    const card = siteContent[language].products.items.find(item => item.name === name);
    assert.equal(card?.status, status);
    assert.equal(card?.href, undefined);
    assert.match(card?.description ?? "", language === "sv" ? /bostadsrätter och fritidshus/ : /apartments and holiday homes/);
  }
  assert.match(siteContent.sv.products.intro, /Fyra produkter i olika faser/);
  assert.match(siteContent.en.products.intro, /Four products at different stages/);
  assert.ok(!read("src/content/site-content.ts").includes("Korsövägen"));
});

test("Remote Raid points to the public introduction and official Play listing, not the web app", () => {
  assert.equal(remoteRaidLinks.landing, "https://remoteraid.app/remote-raids");
  assert.equal(remoteRaidLinks.googlePlay, "https://play.google.com/store/apps/details?id=app.remoteraid");
  assert.equal(siteContent.sv.products.items[0].status, "Finns på Google Play");
  assert.equal(siteContent.en.products.items[0].status, "Available on Google Play");
  assert.match(siteContent.sv.products.items[0].description, /Pokémon GO/);
  assert.match(siteContent.en.products.items[0].description, /Pokémon GO/);
});

test("Unreachable WNTR Training destination is not linked from either language", () => {
  for (const content of Object.values(siteContent)) {
    assert.equal(content.products.items.find(item => item.name === "WNTR Training")?.href, undefined);
  }
});
