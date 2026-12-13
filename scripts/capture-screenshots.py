#!/usr/bin/env python3
"""Genera las capturas de docs/images/ con la app en ejecución.

Requisitos: pip install playwright pillow  (y `playwright install chromium`,
o define CHROME_PATH con la ruta de un Chrome/Chromium ya instalado).

Uso:
    npm run dev -- --port 5199 &            # en otra terminal
    python3 scripts/capture-screenshots.py [--base http://127.0.0.1:5199] [--out docs/images]

Captura escritorio (1280x800) y móvil (390x844) en tema claro y oscuro usando las
cuentas de demostración, y guarda WebP optimizados con los nombres que usa el README.
"""
import argparse
import io
import os
import sys

from PIL import Image
from playwright.sync_api import sync_playwright

DESKTOP = dict(viewport={"width": 1280, "height": 800}, device_scale_factor=1)
MOBILE = dict(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
WIDTH = {"desktop": 1200, "mobile": 480}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:5199")
    ap.add_argument("--out", default=os.path.join(os.path.dirname(__file__), "..", "docs", "images"))
    args = ap.parse_args()
    out = os.path.abspath(args.out)
    os.makedirs(out, exist_ok=True)

    def save(png: bytes, name: str, kind: str) -> None:
        im = Image.open(io.BytesIO(png)).convert("RGB")
        w = WIDTH[kind]
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        im.save(os.path.join(out, f"{name}.webp"), "WEBP", quality=86, method=6)
        print("✓", name)

    def go(page, path: str) -> None:
        page.goto(args.base + path, wait_until="networkidle")
        page.wait_for_timeout(900)

    launch = {"args": ["--no-sandbox"]}
    if os.environ.get("CHROME_PATH"):
        launch["executable_path"] = os.environ["CHROME_PATH"]

    with sync_playwright() as p:
        browser = p.chromium.launch(**launch)

        def new_page(kind: str, theme: str):
            ctx = browser.new_context(**(DESKTOP if kind == "desktop" else MOBILE), color_scheme="light")
            ctx.add_init_script(f"try{{localStorage.setItem('petcare-theme','{theme}')}}catch(e){{}}")
            return ctx, ctx.new_page()

        for kind in ("desktop", "mobile"):
            for theme in ("light", "dark"):
                ctx, page = new_page(kind, theme)
                shot = lambda n: save(page.screenshot(), f"{kind}-{theme}-{n}", kind)

                go(page, "/");                shot("01-inicio")
                go(page, "/explorar");        shot("02-explorar")
                if kind == "desktop":
                    page.get_by_role("button", name="4 estrellas o más").click()
                    page.wait_for_timeout(600)
                    shot("02b-explorar-filtrado")
                go(page, "/proveedores/p1");  shot("03-proveedor")
                page.get_by_text("Reseñas de propietarios").first.scroll_into_view_if_needed()
                page.evaluate("window.scrollBy(0, -90)")
                page.wait_for_timeout(500)
                shot("03b-resenas")
                go(page, "/login");           shot("04-login")

                page.get_by_role("button", name="Entrar como propietario").click()
                page.wait_for_url("**/propietario**")
                page.wait_for_timeout(700)
                go(page, "/solicitar/s1");               shot("05-solicitar")
                go(page, "/propietario/solicitudes");    shot("06-mis-solicitudes")
                go(page, "/propietario/perfil");         shot("10-perfil-propietario")

                go(page, "/login")
                page.get_by_role("button", name="Entrar como proveedor").click()
                page.wait_for_url("**/proveedor**")
                page.wait_for_timeout(700)
                go(page, "/proveedor");                  shot("07-panel-proveedor")
                go(page, "/proveedor/solicitudes");      shot("08-solicitudes-proveedor")
                go(page, "/proveedor/servicios");        shot("09-servicios")
                go(page, "/proveedor/perfil");           shot("11-perfil-proveedor")
                page.get_by_role("heading", name="Disponibilidad para solicitudes").scroll_into_view_if_needed()
                page.evaluate("window.scrollBy(0, -90)")
                page.wait_for_timeout(500)
                shot("12-disponibilidad")
                ctx.close()

        ctx, page = new_page("mobile", "dark")
        go(page, "/")
        page.get_by_role("button", name="Abrir menú", exact=True).click()
        page.wait_for_timeout(600)
        save(page.screenshot(), "mobile-dark-menu", "mobile")
        ctx.close()

        ctx, page = new_page("desktop", "light")
        go(page, "/")
        page.get_by_role("button", name="Cambiar tema de color").click()
        page.wait_for_timeout(500)
        save(page.screenshot(), "desktop-selector-tema", "desktop")
        go(page, "/design-system")
        save(page.screenshot(), "desktop-design-system", "desktop")
        ctx.close()

        browser.close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
