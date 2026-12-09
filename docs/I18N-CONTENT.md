# Contenido traducible (i18n de la base de datos)

Contrato compartido por Django (dueño del esquema), go-api (read side) y los
archivos de traducciones. El idioma por defecto (`es`) vive en las columnas
normales; los demás idiomas en una columna JSONB `translations` por tabla:

```json
{ "en": { "title": "…", "achievements": ["…"] } }
```

Un idioma nuevo no necesita migraciones: basta con añadirlo a `LANGUAGES`
(Django), a `SupportedLocales` (Go) y a `LOCALES` (frontend).

## Campos traducibles

| Tabla                | Campos                                                 | Clave natural (archivo)        |
|----------------------|--------------------------------------------------------|--------------------------------|
| `profile`            | headline, bio, location, philosophy                    | `profile` (singleton)          |
| `skill_category`     | name                                                   | `<slug>`                       |
| `skill`              | name, description                                      | `<category_slug>/<name>`       |
| `project`            | title, summary, description, problem, solution, outcome| `<slug>`                       |
| `project_image`      | caption                                                | `<project_slug>/<display_order>` |
| `experience`         | company, role, location, description, achievements[]   | `<company>/<YYYY-MM inicio>`   |
| `certification`      | name                                                   | `<issuer>/<name>`              |
| `education`          | institution, degree, field, description                | `<institution>/<degree>`       |
| `architecture_topic` | title, description                                     | `<slug>`                       |

La clave natural usa los valores **en el idioma por defecto** (columnas
normales), así el archivo sirve igual en cualquier entorno (los UUID cambian).

## Lectura (go-api)

`GET /api/v1/<recurso>?lang=en`. Para cada campo: el valor de
`translations -> lang` si existe y no está vacío; si no, la columna base.
Idioma desconocido o ausente → idioma por defecto. La respuesta lleva
`Content-Language`.

## Archivo de traducciones

`backend-graphql/portfolio/translations/<lang>.json`:

```json
{
  "profile":   { "profile": { "headline": "…" } },
  "project":   { "aml-multiagent-platform": { "title": "…" } },
  "skill":     { "backend-apis/Django": { "description": "…" } }
}
```

`python manage.py load_translations en` lo fusiona en `translations` (idempotente;
avisa de claves que no existen en la base). Se edita también desde el admin.
