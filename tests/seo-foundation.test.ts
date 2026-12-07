import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path: string) => readFileSync(path, "utf8");

test("WinterBorn exposes descriptive canonical metadata", () => {
  const layout = read("src/app/layout.tsx");

  assert.ok(
    layout.includes(
      "WinterBorn AB – Digitala produkter för spel, träning, fritid och hem"
    )
  );
  assert.ok(layout.includes("https://www.winterborn.se"));
  assert.ok(layout.includes('canonical: "/"'));
  assert.ok(layout.includes("Remote Raid, WNTR Training, LureWise"));
});

test("WinterBorn exposes sitemap and robots routes", () => {
  const sitemap = read("src/app/sitemap.ts");
  const robots = read("src/app/robots.ts");

  assert.ok(sitemap.includes("https://www.winterborn.se"));
  assert.ok(robots.includes('allow: "/"'));
  assert.ok(
    robots.includes("https://www.winterborn.se/sitemap.xml")
  );
});

 test("Renovation project is described in both languages as in development", () => {
  const content = read("src/content/site-content.ts");
  for (const [name, status] of [["Renovering & hem", "Under utveckling"], ["Renovation & home", "In development"]]) {
    const card = content.split('name: "' + name + '"')[1]?.split("},")[0];
    assert.ok(card?.includes('status: "' + status + '"'));
    assert.ok(!card?.includes("href:"));
  }
  assert.ok(content.includes("Fyra produkter i olika faser"));
  assert.ok(content.includes("Four products at different stages"));
  assert.ok(!content.includes("Korsövägen"));
});
