"""Edición de traducciones en el admin (docs/I18N-CONTENT.md).

Por cada idioma de settings.LANGUAGES distinto de LANGUAGE_CODE, el formulario
gana un campo `<campo>__<lang>` por cada campo traducible, agrupados en un
fieldset plegado por idioma. Al guardar se vuelcan en `translations[lang]`;
la columna JSON en bruto no se muestra.
"""
from __future__ import annotations

from typing import Any

from django import forms
from django.conf import settings
from django.db import models

from portfolio.models import TranslatableModel

SEPARATOR = "__"


def translation_languages() -> list[tuple[str, str]]:
    """Idiomas que se traducen: todos menos el de las columnas normales."""
    return [(code, name) for code, name in settings.LANGUAGES if code != settings.LANGUAGE_CODE]


def translation_field_name(field: str, lang: str) -> str:
    return f"{field}{SEPARATOR}{lang}"


def _is_list_field(model_field: models.Field) -> bool:
    """Los JSONField traducibles son listas de texto (p. ej. achievements)."""
    return isinstance(model_field, models.JSONField)


def _build_form_field(model_field: models.Field, lang_name: str) -> forms.Field:
    label = f"{model_field.verbose_name} ({lang_name})"
    if _is_list_field(model_field):
        return forms.CharField(
            label=label,
            required=False,
            widget=forms.Textarea(attrs={"rows": 4}),
            help_text="Un elemento por línea.",
        )
    form_field = model_field.formfield(required=False)
    form_field.label = label
    form_field.help_text = ""
    return form_field


class TranslationFormMixin(forms.ModelForm):
    """ModelForm que lee y escribe los campos `<campo>__<lang>` en `translations`."""

    translatable_fields: tuple[str, ...] = ()

    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, **kwargs)
        stored = self.instance.translations or {}
        for lang, _ in translation_languages():
            for field in self.translatable_fields:
                name = translation_field_name(field, lang)
                if name not in self.fields:
                    continue
                value = stored.get(lang, {}).get(field)
                if isinstance(value, list):
                    value = "\n".join(value)
                self.fields[name].initial = value

    def _collect(self, lang: str) -> dict[str, Any]:
        """Valores no vacíos de un idioma; las listas se parten por líneas."""
        values: dict[str, Any] = {}
        for field in self.translatable_fields:
            raw = self.cleaned_data.get(translation_field_name(field, lang))
            if _is_list_field(self.instance._meta.get_field(field)):
                items = [line.strip() for line in (raw or "").splitlines() if line.strip()]
                if items:
                    values[field] = items
            elif raw not in (None, ""):
                values[field] = raw
        return values

    def save(self, commit: bool = True):
        translations = dict(self.instance.translations or {})
        for lang, _ in translation_languages():
            values = self._collect(lang)
            if values:
                translations[lang] = values
            else:
                translations.pop(lang, None)
        self.instance.translations = translations
        return super().save(commit=commit)


def build_translation_form(model: type[TranslatableModel], base: type[forms.ModelForm]) -> type:
    """Form del admin con los campos traducibles de `model` declarados."""
    attrs: dict[str, Any] = {"translatable_fields": model.translatable_fields, "__module__": __name__}
    for lang, lang_name in translation_languages():
        for field in model.translatable_fields:
            model_field = model._meta.get_field(field)
            attrs[translation_field_name(field, lang)] = _build_form_field(model_field, lang_name)
    bases = (TranslationFormMixin,) if base is forms.ModelForm else (TranslationFormMixin, base)
    return type(f"{model.__name__}TranslationForm", bases, attrs)


def _translation_field_names(model: type[TranslatableModel]) -> set[str]:
    return {
        translation_field_name(field, lang)
        for lang, _ in translation_languages()
        for field in model.translatable_fields
    }


def _without(fields: Any, hidden: set[str]) -> list[Any]:
    """Quita `hidden` de una lista de campos de fieldset (admite filas en tupla)."""
    cleaned: list[Any] = []
    for entry in fields:
        if isinstance(entry, (list, tuple)):
            row = tuple(name for name in entry if name not in hidden)
            if row:
                cleaned.append(row)
        elif entry not in hidden:
            cleaned.append(entry)
    return cleaned


class TranslationAdminMixin:
    """Para ModelAdmin e inlines de modelos TranslatableModel.

    Debe ir antes de la clase de admin en la herencia:
    `class ProjectAdmin(TranslationAdminMixin, BaseAdmin)`.
    """

    exclude = ("translations",)

    def __init__(self, *args: Any, **kwargs: Any) -> None:
        # ModelAdmin recibe (model, site) e InlineModelAdmin (parent_model, site):
        # en ambos casos el modelo editado queda en self.model.
        super().__init__(*args, **kwargs)  # type: ignore[call-arg]
        self.form = build_translation_form(self.model, self.form)  # type: ignore[attr-defined,has-type]

    def get_fieldsets(self, request: Any, obj: Any = None) -> list[tuple[str | None, dict[str, Any]]]:
        fieldsets = super().get_fieldsets(request, obj)  # type: ignore[misc]
        hidden = _translation_field_names(self.model) | {"translations"}  # type: ignore[attr-defined]
        base = [(name, {**opts, "fields": _without(opts["fields"], hidden)}) for name, opts in fieldsets]
        per_language = [
            (
                lang_name,
                {
                    "classes": ("collapse",),
                    "fields": [
                        translation_field_name(field, lang)
                        for field in self.model.translatable_fields  # type: ignore[attr-defined]
                    ],
                },
            )
            for lang, lang_name in translation_languages()
        ]
        return base + per_language
