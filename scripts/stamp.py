"""Adds the version of each CSS and JS file, and of the tab icons, to its address: style.css?v=1a2b3c4d.
The version changes with the content, so browsers never keep an old copy.

Usage, in the root of the site, after changing any CSS or JS:
    python3 scripts/stamp.py
"""
import glob, hashlib, os, re

def stamp(html: str, folder: str = "") -> str:
    def version(m):
        path = os.path.normpath(os.path.join(folder, m.group(2)))
        if not os.path.isfile(path):
            return m.group(0)
        with open(path, "rb") as f:
            digest = hashlib.sha256(f.read().replace(b"\r\n", b"\n")).hexdigest()[:8]
        return f'{m.group(1)}{m.group(2)}?v={digest}"'
    # CSS, JS and the icons of the browser tab, which browsers keep for days
    return re.sub(r'((?:src|href)=")((?!https?:)[^"?#]+\.(?:css|js)|(?:favicon|icon-192|apple-touch-icon)\.(?:ico|svg|png))(?:\?v=[^"]*)?"', version, html)

if __name__ == "__main__":
    pages = ["index.html"] + [p for app in ("salespoint", "lotedoc", "quotey", "smarttvremote", "abcmoz", "cv") for p in glob.glob(f"{app}/**/*.html", recursive=True)]
    for page in pages:
        with open(page, encoding="utf-8", newline="") as f:
            old = f.read()
        new = stamp(old, os.path.dirname(page))
        if new != old:
            with open(page, "w", encoding="utf-8", newline="") as f:
                f.write(new)
            print("updated", page)
