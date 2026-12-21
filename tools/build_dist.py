"""Build a standalone copy of the game for ordinary web hosting (GitHub Pages).

    python3 -I tools/build_dist.py [out_dir]     (default: dist/)

The artifact page (web/index.html) has no <!doctype>/<head>: the claude.ai publisher wraps it. Here we add that
wrapper ourselves, and switch off the memorial hall and suggestions board, which need claude.ai's shared database.
"""
import os, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB = os.path.join(ROOT, "web")
OUT = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(ROOT, "dist")
SKIP = {"index.html", "community.js"}

HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta property="og:type" content="website">
<meta property="og:title" content="Korean Life Simulator">
<meta property="og:description" content="A text life simulation: born somewhere in Korea, from your first breath to your last. Made by @_jaewonnie">
<meta property="og:image" content="https://jayshin999.github.io/korean-life-simulator/thumb.png">
<meta property="og:url" content="https://jayshin999.github.io/korean-life-simulator/">
<style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]{display:none!important}</style>
</head>
<body>
"""

def main():
    page = open(os.path.join(WEB, "index.html"), encoding="utf-8").read()
    swaps = [
        ('<script src="community.js"></script>\n', ""),
        ("const community = window.KLS.community = window.KLS.makeCommunity(ui);", "const community = window.KLS.community = null;   // standalone: no shared boards"),
        ('  document.getElementById("land-community").append(', '  if (community) document.getElementById("land-community").append('),
        ('<link rel="artifact-thumbnail" href="thumb.png">\n', ""),
        ('<meta name="claude:viewport-fit-sides" content="cover">\n', ""),
    ]
    for old, new in swaps:
        if page.count(old) != 1:
            sys.exit(f"build_dist: expected exactly one of: {old[:60]!r}")
        page = page.replace(old, new)
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(OUT)
    with open(os.path.join(OUT, "index.html"), "w", encoding="utf-8") as f:
        f.write(HEAD + page + "\n</body>\n</html>\n")
    for name in sorted(os.listdir(WEB)):
        if name in SKIP or name.startswith((".", "desktop-", "phone-")):
            continue
        shutil.copy2(os.path.join(WEB, name), os.path.join(OUT, name))
    open(os.path.join(OUT, ".nojekyll"), "w").close()   # serve files as they are
    print("wrote", OUT, len(os.listdir(OUT)), "files")

main()
