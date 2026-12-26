"""Prerender the portfolio into index.html so crawlers see the full content
(name, sections, projects) without running JavaScript.

Usage (needs Python 3, Playwright and a local Chrome):
    python3 -m http.server 8000 &
    python3 scripts/prerender.py http://localhost:8000/index.html

Re-run after changing js/data.js or the session templates.
"""
import asyncio, hashlib, re, sys
from playwright.async_api import async_playwright

TARGET = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8000/index.html"
OUT = "index.html"

def stamp(html: str) -> str:
    # css/style.css?v=1a2b3c4d: the address changes with the content, so browsers never keep an old copy
    def version(m):
        with open(m.group(2), "rb") as f:
            digest = hashlib.sha256(f.read().replace(b"\r\n", b"\n")).hexdigest()[:8]
        return f'{m.group(1)}{m.group(2)}?v={digest}"'
    return re.sub(r'((?:src|href)=")((?:css|js|sessions|include)/[^"?]+)(?:\?v=[^"]*)?"', version, html)

def clean(html: str) -> str:
    # Remove transient state so the static file starts from a neutral state
    html = re.sub(r'(<html[^>]*class=")[^"]*(")', lambda m: m.group(1) + re.sub(r'\s*lenis[^\s"]*', '', m.group(0)[len(m.group(1)):-1]).strip() + m.group(2), html, count=1)
    html = re.sub(r'(<body[^>]*class=")([^"]*)(")', lambda m: m.group(1) + m.group(2).replace('modal-open', '').strip() + m.group(3), html, count=1)
    html = re.sub(r'(<div id="modal-overlay"[^>]*class=")([^"]*)(")', lambda m: m.group(1) + ' '.join(c for c in m.group(2).split() if c not in ('open', 'closing')) + m.group(3), html, count=1)
    html = re.sub(r'(<div id="modal-overlay"[^>]*)aria-hidden="false"', r'\1aria-hidden="true"', html, count=1)
    html = re.sub(r'(<div id="reading-progress"[^>]*?)\s*style="[^"]*"', r'\1', html, count=1)
    # js/glow-cursor.js adds this element again when the page opens
    html = re.sub(r'<div id="glow-cursor-root".*?</div>', '', html)
    return html

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=["--no-sandbox"])
        ctx = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await ctx.new_page()
        await page.add_init_script("localStorage.setItem('lang','en');localStorage.setItem('theme','dark');")
        await page.goto(TARGET, wait_until="load")
        await page.wait_for_selector("#scroller-content > section")
        await page.wait_for_timeout(800)
        html = await page.evaluate("document.documentElement.outerHTML")
        await browser.close()
    html = "<!DOCTYPE html>\n" + stamp(clean(html))
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(html)
    print("written", OUT, len(html), "bytes")

asyncio.run(main())
