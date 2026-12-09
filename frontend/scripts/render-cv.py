"""Renderiza un CV en HTML (brand/cv-*.html) a PDF tamaño carta con Chromium.

Uso (ver el comentario de brand/cv-en.html para el comando con Docker):
    python3 scripts/render-cv.py <entrada.html> <salida.pdf>
"""

import pathlib
import sys

from playwright.sync_api import sync_playwright


def render(source: pathlib.Path, target: pathlib.Path) -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto(source.resolve().as_uri(), wait_until="networkidle")
        # Márgenes y tamaño los fija el @page del HTML
        page.pdf(path=str(target), prefer_css_page_size=True, print_background=True)
        browser.close()


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    render(pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]))
