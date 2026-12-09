"""Genera src/content/fallback.<lang>.ts a partir de la API (?lang=<lang>).

El fallback en español (content/fallback.ts) se mantiene a mano; los demás
idiomas son una instantánea de la API, así las traducciones viven en un solo
sitio (la base de datos / backend-graphql/portfolio/translations/).

Uso, con la red interna del compose (el gateway no se publica fuera):
    docker run --rm --network portfolio_internal -v "$PWD":/w -w /w python:3.11-slim \
        python3 scripts/generate-fallback.py en
"""

from __future__ import annotations

import json
import os
import sys
import urllib.request
from pathlib import Path

API = os.environ.get("API_URL", "http://gateway:8080/api/v1")
OUT_DIR = Path(__file__).resolve().parents[1] / "src" / "content"

# export → (endpoint, tipo TS)
LISTS = {
    "skills": ("/skills", "SkillCategory[]"),
    "experience": ("/experience", "Experience[]"),
    "architecture": ("/architecture", "ArchitectureTopic[]"),
    "certifications": ("/certifications", "Certification[]"),
    "education": ("/education", "Education[]"),
}


# Marcas de tiempo: no están en los tipos del frontend y harían que cada
# regeneración cambie el archivo aunque el contenido sea el mismo.
VOLATILE_KEYS = {"created_at", "updated_at"}


def strip_volatile(value):
    if isinstance(value, dict):
        return {k: strip_volatile(v) for k, v in value.items() if k not in VOLATILE_KEYS}
    if isinstance(value, list):
        return [strip_volatile(v) for v in value]
    return value


def fetch(path: str, lang: str):
    sep = "&" if "?" in path else "?"
    with urllib.request.urlopen(f"{API}{path}{sep}lang={lang}", timeout=10) as res:
        return strip_volatile(json.load(res)["data"])


def render(lang: str) -> str:
    profile = fetch("/profile", lang)
    # La lista no trae problem/solution/outcome: el detalle de cada proyecto sí
    projects = [fetch(f"/projects/{p['slug']}", lang) for p in fetch("/projects", lang)]
    content = {
        "profile": (profile, "Profile"),
        "projects": (projects, "Project[]"),
        **{name: (fetch(path, lang), ts) for name, (path, ts) in LISTS.items()},
    }

    body = "\n".join(
        f"  {name}: {json.dumps(value, ensure_ascii=False, indent=2)} satisfies {ts},".replace(
            "\n", "\n  "
        )
        for name, (value, ts) in content.items()
    )
    return f"""// GENERADO por scripts/generate-fallback.py desde la API (?lang={lang}). No editar a mano.
import type {{ PortfolioContent }} from "@/content/types";
import type {{
  ArchitectureTopic,
  Certification,
  Education,
  Experience,
  Profile,
  Project,
  SkillCategory,
}} from "@/types/api";

/** Contenido en «{lang}» para cuando la API no responde (ver content/index.ts). */
export const fallbackContent: PortfolioContent = {{
{body}
  // El blog aún no está traducido: sin artículos locales
  posts: [],
}};
"""


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] == "es":
        sys.exit("uso: generate-fallback.py <lang>  (es se mantiene a mano en fallback.ts)")
    lang = sys.argv[1]
    target = OUT_DIR / f"fallback.{lang}.ts"
    target.write_text(render(lang), encoding="utf-8")
    print(f"escrito {target}")
