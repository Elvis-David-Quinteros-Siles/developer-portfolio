"""Carga portfolio/translations/<lang>.json en la columna `translations`.

Formato y claves: docs/I18N-CONTENT.md. Idempotente: fusiona solo los campos
traducibles del idioma pedido y no toca otros idiomas ni las columnas base.

Solo se traducen objetos vivos (`objects`): un soft-deleted no se muestra, y en
el perfil (singleton lógico) varios borrados compartirían la clave "profile".
"""
from __future__ import annotations

import json
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

from django.apps import apps
from django.conf import settings
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from portfolio.models import TranslatableModel

TRANSLATIONS_DIR = Path(__file__).resolve().parents[2] / "translations"


@dataclass
class TableReport:
    updated: int = 0
    unchanged: int = 0
    missing_keys: list[str] = field(default_factory=list)
    unknown_fields: set[str] = field(default_factory=set)


def translatable_models() -> dict[str, type[TranslatableModel]]:
    """db_table → modelo, para todos los modelos traducibles de la app."""
    return {
        model._meta.db_table: model
        for model in apps.get_app_config("portfolio").get_models()
        if issubclass(model, TranslatableModel)
    }


def merge(current: dict[str, Any], lang: str, values: dict[str, Any]) -> dict[str, Any]:
    """Nuevo dict de traducciones con `values` fusionado en `lang`."""
    return {**current, lang: {**current.get(lang, {}), **values}}


class Command(BaseCommand):
    help = "Fusiona translations/<lang>.json en la columna translations (idempotente)."

    def add_arguments(self, parser) -> None:
        parser.add_argument("lang", help="Código de idioma, p. ej. en")
        parser.add_argument("--file", type=Path, help="Ruta alternativa al JSON")
        parser.add_argument("--dry-run", action="store_true", help="Muestra los cambios sin guardar")

    def handle(self, *args: Any, lang: str, file: Path | None, dry_run: bool, **options: Any) -> None:
        self._validate_lang(lang)
        data = self._read(file or TRANSLATIONS_DIR / f"{lang}.json")
        models_by_table = translatable_models()

        unknown_tables = sorted(set(data) - set(models_by_table))
        if unknown_tables:
            raise CommandError(f"Tablas desconocidas en el archivo: {', '.join(unknown_tables)}")

        with transaction.atomic():
            for table, entries in data.items():
                report = self._load_table(models_by_table[table], lang, entries, dry_run)
                self._print(table, report)
            if dry_run:
                transaction.set_rollback(True)

        self.stdout.write(self.style.WARNING("dry-run: nada guardado") if dry_run else self.style.SUCCESS("ok"))

    # ------------------------------------------------------------ helpers --
    def _validate_lang(self, lang: str) -> None:
        codes = [code for code, _ in settings.LANGUAGES]
        if lang not in codes:
            raise CommandError(f"Idioma '{lang}' no está en settings.LANGUAGES ({', '.join(codes)})")
        if lang == settings.LANGUAGE_CODE:
            raise CommandError(f"'{lang}' es el idioma por defecto: vive en las columnas normales")

    def _read(self, path: Path) -> dict[str, dict[str, dict[str, Any]]]:
        if not path.is_file():
            raise CommandError(f"No existe {path}")
        try:
            return json.loads(path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            raise CommandError(f"JSON inválido en {path}: {exc}") from exc

    def _load_table(
        self,
        model: type[TranslatableModel],
        lang: str,
        entries: dict[str, dict[str, Any]],
        dry_run: bool,
    ) -> TableReport:
        report = TableReport()
        allowed = set(model.translatable_fields)
        # translation_key de Skill/ProjectImage lee su FK: se trae en la misma query
        foreign_keys = [f.name for f in model._meta.fields if f.many_to_one]
        by_key = {obj.translation_key: obj for obj in model.objects.select_related(*foreign_keys)}

        for key, values in entries.items():
            obj = by_key.get(key)
            if obj is None:
                report.missing_keys.append(key)
                continue
            report.unknown_fields |= set(values) - allowed
            clean = {name: value for name, value in values.items() if name in allowed}
            merged = merge(obj.translations or {}, lang, clean)
            if merged == obj.translations:
                report.unchanged += 1
                continue
            obj.translations = merged
            if not dry_run:
                obj.save(update_fields=["translations", "updated_at"])
            report.updated += 1
        return report

    def _print(self, table: str, report: TableReport) -> None:
        self.stdout.write(f"{table}: {report.updated} actualizados, {report.unchanged} sin cambios")
        for key in report.missing_keys:
            self.stdout.write(self.style.WARNING(f"  clave sin objeto en la base: {key}"))
        if report.unknown_fields:
            fields = ", ".join(sorted(report.unknown_fields))
            self.stdout.write(self.style.WARNING(f"  campos no traducibles ignorados: {fields}"))
