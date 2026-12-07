"""Smoke-test an already running local production build with Chromium/Playwright."""
import os
import sys
import xml.etree.ElementTree as ET
from urllib.parse import urlparse, urlunparse
from playwright.sync_api import sync_playwright, expect

def normalized(url):
    parsed = urlparse(url)
    return urlunparse(parsed._replace(path=parsed.path or "/"))

origin = sys.argv[1]
assert urlparse(origin).scheme == "http" and urlparse(origin).hostname == "127.0.0.1"
with sync_playwright() as p:
    browser = p.chromium.launch(**(
        {"executable_path": os.environ["CHROMIUM_BIN"]} if "CHROMIUM_BIN" in os.environ else {}
    ))
    for width in (320, 768, 1440):
        for lang, slug, heading, product, about, download in (
            ("sv", "/", "Hör av dig.", "Renovering & hem", "Läs mer om Remote Raid", "Ladda ner på Google Play"),
            ("en", "/en", "Get in touch.", "Renovation & home", "Learn more about Remote Raid", "Get it on Google Play"),
        ):
            context = browser.new_context(viewport={"width": width, "height": 900}, reduced_motion="reduce")
            page = context.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(origin+"/") else route.abort())
            assert page.goto(origin+slug).ok
            expect(page.locator("html")).to_have_attribute("lang", lang)
            expect(page.get_by_role("heading", name=product, exact=True)).to_be_visible()
            expect(page.get_by_role("heading", name=heading, exact=True)).to_be_visible()
            card = page.locator("#remote-raid")
            expected = {
                about: "https://remoteraid.app/remote-raids",
                download: "https://play.google.com/store/apps/details?id=app.remoteraid",
            }
            for label, url in expected.items():
                link = card.get_by_role("link", name=label)
                expect(link).to_have_attribute("href", url)
                expect(link).to_be_visible()
                assert link.bounding_box()["height"] >= 44
            assert card.get_by_role("link").count() == 2
            expect(card.locator(".preview-toolbar")).to_have_count(0)
            img = card.locator(".app-preview img")
            img.scroll_into_view_if_needed()
            page.wait_for_function("() => document.querySelector('.app-preview img').naturalWidth > 0")
            assert img.evaluate("i => i.naturalWidth===723 && i.naturalHeight===731")
            assert img.evaluate("i => { const r=i.getBoundingClientRect();return Math.abs(r.width/r.height-723/731)<0.01; }")
            assert img.evaluate("""i => {
              const box=i.parentElement.getBoundingClientRect(), r=i.getBoundingClientRect();
              return r.x>=box.x && r.right<=box.right && r.y>=box.y && r.bottom<=box.bottom;
            }""")
            contact = page.locator("#contact")
            assert contact.evaluate("a => parseFloat(getComputedStyle(a).paddingTop)<=56")
            assert contact.locator("h2").evaluate("a => parseFloat(getComputedStyle(a).fontSize)<=39.2")
            mail = contact.get_by_role("link", name="hello@winterborn.se")
            expect(mail).to_have_attribute("href", "mailto:hello@winterborn.se")
            assert mail.evaluate("a => parseFloat(getComputedStyle(a).fontSize)<=23.2")
            assert page.evaluate("document.documentElement.scrollWidth===window.innerWidth")
            canonical = "https://www.winterborn.se"+slug
            assert normalized(page.locator('link[rel="canonical"]').get_attribute("href")) == canonical
            expect(page.locator('link[hreflang="en"][rel="alternate"]')).to_have_attribute("href","https://www.winterborn.se/en")
            assert normalized(page.locator('link[hreflang="sv"][rel="alternate"]').get_attribute("href")) == "https://www.winterborn.se/"
            assert not page.locator('a[href*="wntrtraining.app"]').count()
            if width == 320 and lang == "sv":
                page.get_by_role("button", name="Öppna meny").click()
                page.locator("#mobile-navigation").get_by_role("link", name="Kontakt").click()
                assert page.url.endswith("#contact")
                expect(page.locator("#mobile-navigation")).to_have_count(0)
            page.get_by_role("link", name="English" if lang=="sv" else "Svenska").click()
            expect(page.locator("html")).to_have_attribute("lang", "en" if lang=="sv" else "sv")
            assert not errors, errors
            context.close()
            print(f"PASS: {width}px {lang}, image, links, navigation, contact, metadata and overflow",flush=True)
    context = browser.new_context()
    response = context.request.get(origin + "/sitemap.xml")
    assert response.ok
    root = ET.fromstring(response.text())
    urls = {normalized(e.text) for e in root.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")}
    assert urls == {"https://www.winterborn.se/","https://www.winterborn.se/en"}
    assert "Sitemap: https://www.winterborn.se/sitemap.xml" in context.request.get(origin + "/robots.txt").text()
    print("PASS: live local sitemap and robots include both language versions",flush=True)
    browser.close()
