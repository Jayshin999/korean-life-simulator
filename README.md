# Korean Life Simulator

A free text life simulation: you're born somewhere in Korea, by chance, and live one whole life — school, the Suneung, military service, work, love, family and old age — in cozy pixel art.

**Play:** https://jayshin999.github.io/korean-life-simulator/

English and Russian. Your game saves itself in your browser.

Made by 재원 | Джевон · Instagram [@_jaewonnie](https://www.instagram.com/_jaewonnie/)

## What's in this repository

| Path | What it is |
|---|---|
| `index.html` and the `.js` / `.png` files | The playable site, served by GitHub Pages from the root of `main` |
| `artifact/index.html` | The same page as published on claude.ai (the hosting there adds the page head itself) |
| `tools/build_dist.py` | Turns the artifact page into the standalone site: adds the page head, switches off the memorial hall and suggestions board (they need claude.ai's shared database) |

The memorial hall and suggestions board only work in the claude.ai version.
