"""Adds the version of each CSS and JS file to its address: style.css?v=1a2b3c4d.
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
    return re.sub(r'((?:src|href)=")((?!https?:)[^"?#]+\.(?:css|js))(?:\?v=[^"]*)?"', version, html)

if __name__ == "__main__":
    pages = ["index.html"] + [p for app in ("lotedoc", "quotey", "smarttvremote", "abcmoz") for p in glob.glob(f"{app}/**/*.html", recursive=True)]
    for page in pages:
        with open(page, encoding="utf-8", newline="") as f:
            old = f.read()
        new = stamp(old, os.path.dirname(page))
        if new != old:
            with open(page, "w", encoding="utf-8", newline="") as f:
                f.write(new)
            print("updated", page)
