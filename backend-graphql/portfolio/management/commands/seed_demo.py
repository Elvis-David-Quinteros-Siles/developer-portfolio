"""Seed idempotente con contenido demo profesional en español.

Por defecto solo CREA lo que falta (get_or_create con claves naturales):
re-ejecutarlo en cada arranque del contenedor no pisa ediciones hechas vía
admin o updateProfile. Con --refresh fuerza el contenido demo canónico.
"""
from __future__ import annotations

import datetime
import logging

from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils import timezone

from portfolio.models import (
    ArchitectureTopic,
    Certification,
    Education,
    Experience,
    Post,
    Profile,
    Project,
    ProjectImage,
    SkillCategory,
    Skill,
)

logger = logging.getLogger("portfolio.seed")


def _upsert(model, lookup: dict, defaults: dict, refresh: bool) -> tuple[object, bool]:
    if refresh:
        obj, created = model.all_objects.update_or_create(**lookup, defaults={**defaults, "deleted_at": None})
    else:
        obj, created = model.all_objects.get_or_create(**lookup, defaults=defaults)
    return obj, created


# Primer artículo propio (publicado). Texto largo en Markdown: constante aparte
# para que el listado de posts siga legible.
CONTACT_FLOW_POST = """\
Cuando alguien escribe en el formulario de contacto de este portafolio y pulsa *Enviar*, el mensaje no va directo a una base de datos. Atraviesa cinco piezas: **Nginx → gateway en Go → go-api → Django → PostgreSQL**, y una sexta, **Celery**, termina el trabajo en segundo plano.

Para un formulario de cuatro campos parece demasiado, y si el único objetivo fuera recibir correos lo sería. Pero el formulario es la única **escritura pública** del sistema: ahí se ve si la arquitectura aguanta o si solo queda bien en un diagrama. Este es el recorrido completo, con las decisiones que tomé y lo que cuesta cada una.

## 1. El borde: Nginx no piensa

Nginx termina la conexión, comprime, cachea estáticos y pone las cabeceras de seguridad. Nada más. No tiene lógica de negocio a propósito: es configuración declarativa, y lo que es declarativo se puede reemplazar. Si mañana esto corre en Kubernetes, Nginx se convierte en un Ingress y nadie más se entera.

## 2. El gateway: las reglas que valen para todos

Todo lo transversal vive en un gateway propio escrito en Go (ADR-0001):

- **Rate limiting con ventana deslizante en Redis**: 100 peticiones por minuto por IP en general y **5 por hora** para el contacto. Al excederlo responde `429` en formato RFC 7807, con `Retry-After`.
- **`X-Request-ID`**: se genera aquí si no viene y se propaga a todos los servicios. Con ese ID, un `grep` en los logs reconstruye el viaje entero de una petición.
- JWT para las rutas de administración y CORS por entorno.

¿Por qué el límite no está en Nginx (`limit_req`)? Porque su estado es por proceso: con dos réplicas, el atacante tiene el doble de cuota. En Redis el contador es compartido y sobrevive a que escale el gateway (ADR-0005).

**La concesión:** si Redis se cae, el gateway hace *fail-open*: deja pasar las peticiones y registra una advertencia. En un portafolio prefiero disponibilidad a protección. En un banco elegiría lo contrario, y como el límite está implementado como una estrategia intercambiable, invertir la decisión es cambiar una línea.

## 3. go-api: validar en el dominio, no en el handler

El servicio de lectura en Go recibe el mensaje y lo valida como un **objeto de valor del dominio**, no con anotaciones del framework HTTP:

```go
func (s ContactSubmission) Validate() *ValidationError {
    fields := map[string]string{}
    if n := utf8.RuneCountInString(s.Name); n < 2 || n > 120 {
        fields["name"] = "name must be between 2 and 120 characters"
    }
    // email, asunto (3–200) y mensaje (10–5000)...
}
```

Dos detalles que parecen menores y no lo son:

- Cuento **runas**, no bytes. "José" tiene 4 caracteres pero 5 bytes; con `len()` un nombre con tildes se rechazaría antes de tiempo.
- El email se valida con `mail.ParseAddress` **y además** se exige que la dirección parseada sea idéntica a la recibida. `ParseAddress` acepta `"Ana" <ana@x.com>`, y eso no es lo que el formulario debe guardar.

Si algo falla, la respuesta es un `422` (RFC 7807) que lista **todos** los campos inválidos a la vez, no solo el primero. El formulario muestra los errores juntos y el usuario corrige una sola vez.

## 4. El salto a Django: un solo escritor por tabla

Aquí está la decisión que más define el sistema (ADR-0003). Go **no escribe** en PostgreSQL. Las tablas tienen un único dueño, Django, que gestiona migraciones, constraints e índices. Go las lee con `pgx` para servir la API REST rápida, y la única escritura que le llega la **delega** a Django mediante la mutation GraphQL `submitContact`, autenticada con un token interno de servicio.

Es CQRS a nivel de sistema: Django es el *write side*, Go el *read side*. Me ahorra el peor problema de dos backends sobre la misma base: dos sistemas de migraciones peleándose por las mismas tablas.

**La concesión:** ahora Go depende de Django para escribir. Para que esa dependencia no se convierta en una cascada de fallos, la llamada tiene un **timeout duro de 5 segundos**:

- Si Django no responde a tiempo o no está disponible → `503`, con un mensaje claro de que se puede reintentar.
- Si Django rechaza el contenido → `502`.

*Fail fast*: prefiero un error honesto a un mensaje que quizá se guardó y quizá no.

## 5. Django persiste y no espera a nadie

Django valida de nuevo, incluido reCAPTCHA. No es redundancia: es el dueño de los datos y no confía en que todos sus clientes vayan a ser go-api. Después guarda el `ContactMessage` y **encola** la notificación:

```python
contact = ContactMessage.objects.create(...)
notify_contact_message.delay(str(contact.id))
```

La petición HTTP termina aquí. El visitante recibe un `202 Accepted`, no un `200`. La diferencia es deliberada: el mensaje está guardado, pero el trabajo todavía no ha terminado.

Hay una sutileza que vale la pena dejar escrita. Django trabaja en *autocommit*, así que cuando se llama a `delay()` la fila ya está confirmada en la base. Si algún día ese código se envuelve en `transaction.atomic()`, el worker podría buscar el mensaje antes del commit y no encontrarlo. Ese día la línea correcta será `transaction.on_commit(lambda: notify_contact_message.delay(...))`.

## 6. Celery: lo lento, fuera del camino

La tarea de notificación está configurada para fallar con elegancia:

```python
@shared_task(
    autoretry_for=(Exception,),
    retry_backoff=True,      # 1 s, 2 s, 4 s... exponencial
    retry_backoff_max=300,
    retry_jitter=True,
    max_retries=5,
    acks_late=True,
)
```

- **Backoff exponencial con jitter**: si el servicio de correo tiene un mal minuto, no lo remato con reintentos sincronizados.
- **`acks_late`**: el mensaje se confirma en la cola solo cuando la tarea termina. Si el worker muere a mitad, otro lo retoma.
- **Saber cuándo no reintentar**: si el mensaje ya no existe (por ejemplo, porque se borró), la tarea registra `not_found` y termina. Reintentar algo que nunca va a funcionar solo llena la cola de ruido.

El envío en sí está detrás de un puerto, `EmailNotifier`, con adaptadores intercambiables. La tarea no sabe si el aviso termina en un log estructurado o en un servidor SMTP.

## ¿Sobreingeniería?

Para un formulario aislado, sí. Pero cada pieza responde a un problema real que aparece en cuanto un sistema crece:

| Pieza | Problema que evita |
|---|---|
| Gateway + Redis | Abuso del formulario y límites que no escalan con réplicas |
| Validación en el dominio | Reglas duplicadas e inconsistentes entre capas |
| Un solo escritor | Migraciones en conflicto y datos con dos dueños |
| Timeout + 503 | Que la lentitud de un servicio tumbe a los demás |
| 202 + Celery | Que el usuario espere por un correo que no necesita esperar |

Y como todo esto está en producción, se puede comprobar. El pipeline de CI levanta los ocho contenedores y envía un mensaje real por este mismo camino; si no recibe el `202`, las imágenes no se publican. Después de cada despliegue, el mismo *smoke test* vuelve a correr contra producción. La arquitectura no se defiende con el diagrama, se defiende probándola en cada despliegue.
"""


class Command(BaseCommand):
    help = "Carga contenido demo (idempotente). --refresh restaura el contenido canónico."

    def add_arguments(self, parser):
        parser.add_argument("--refresh", action="store_true", help="Sobrescribe con el contenido demo")

    @transaction.atomic
    def handle(self, *args, **options):
        refresh: bool = options["refresh"]
        created_count = 0

        created_count += self._seed_profile(refresh)
        created_count += self._seed_skills(refresh)
        created_count += self._seed_projects(refresh)
        created_count += self._seed_experience(refresh)
        created_count += self._seed_certifications(refresh)
        created_count += self._seed_education(refresh)
        created_count += self._seed_posts(refresh)
        created_count += self._seed_architecture(refresh)

        logger.info("seed_demo.done", extra={"objects_created": created_count, "refresh": refresh})
        self.stdout.write(self.style.SUCCESS(f"seed_demo OK (objetos creados: {created_count})"))

    # ------------------------------------------------------------- profile --
    def _seed_profile(self, refresh: bool) -> int:
        if Profile.objects.exists() and not refresh:
            return 0
        defaults = dict(
            full_name="Elvis David Quinteros Siles",
            headline="Ingeniero de Software · IA aplicada y Backend",
            bio=(
                "Desarrollador con enfoque en backend e IA aplicada, responsable del inicio "
                "de sesión único (SSO) institucional de la UAGRM en producción. Especializado "
                "en Django y React/Next.js, con experiencia en seguridad de aplicaciones (2FA, "
                "tokens cifrados, control de sesiones), arquitecturas por eventos e integración "
                "de agentes de IA y modelos de lenguaje (RAG, LangChain). Despliegue con Docker; "
                "certificado en Scrum y Diplomado en DevSecOps."
            ),
            photo_url="/elvis-480.webp",  # estática del frontend (public/); sin ella, el Hero muestra iniciales
            cv_url="/cv.pdf",  # servido por el frontend (public/cv.pdf)
            github_url="https://github.com/10ElvisDqs",
            linkedin_url="https://www.linkedin.com/in/elvis-david-quinteros-siles-2939a6225",
            email="dquinteros630@gmail.com",
            location="Warnes, Santa Cruz, Bolivia",
            philosophy=(
                "Creo en la arquitectura como una disciplina de decisiones explícitas: "
                "cada dependencia, cada contrato y cada trade-off debe estar escrito y "
                "ser defendible. Primero el dominio, después el framework. Software "
                "simple por fuera, riguroso por dentro, y siempre observable en producción."
            ),
        )
        existing = Profile.all_objects.order_by("created_at").first()
        if existing is None:
            Profile.objects.create(**defaults)
            return 1
        if refresh:
            for field, value in defaults.items():
                setattr(existing, field, value)
            existing.deleted_at = None
            existing.save()
        return 0

    # -------------------------------------------------------------- skills --
    def _seed_skills(self, refresh: bool) -> int:
        created = 0
        data = {
            ("Backend", "backend", 1): [
                ("Django (DRF, GraphQL)", "simple-icons:django", 5, "3.0", "SSO institucional, APIs REST/GraphQL, Celery y librería core propia (SSO, permisos, auditoría)"),
                ("APIs REST", "lucide:network", 5, "4.0", "Integración entre módulos de ERP, sistemas institucionales y aplicaciones externas"),
                ("ASP.NET Core", "simple-icons:dotnet", 3, "2.0", "APIs RESTful en proyectos freelance"),
                ("Laravel", "simple-icons:laravel", 3, "2.0", "APIs RESTful en proyectos freelance"),
                ("Spring Boot", "simple-icons:springboot", 3, "2.0", "APIs RESTful; e-commerce con pagos PayPal verificados en el backend"),
                ("Nest.js", "simple-icons:nestjs", 3, "2.0", "APIs RESTful con TypeScript"),
            ],
            ("Frontend", "frontend", 2): [
                ("React", "simple-icons:react", 4, "3.0", "Interfaces de los sistemas del DTIC y proyectos propios"),
                ("Next.js", "simple-icons:nextdotjs", 4, "2.0", "Frontend del SSO institucional y del blog full stack"),
                ("TypeScript", "simple-icons:typescript", 4, "3.0", "Tipado estricto en frontend y Nest.js"),
                ("Angular", "simple-icons:angular", 3, "2.0", "Panel y tienda del e-commerce con Spring Boot"),
            ],
            ("Bases de datos", "databases", 3): [
                ("PostgreSQL", "simple-icons:postgresql", 5, "4.0", "Base principal de los sistemas del DTIC; modelado y optimización de consultas"),
                ("SQL Server", "simple-icons:microsoftsqlserver", 4, "4.0", "ERP Suite Venado y docencia en Base de Datos II"),
                ("MySQL", "simple-icons:mysql", 4, "3.0", "Proyectos freelance"),
                ("Redis", "simple-icons:redis", 4, "2.0", "Sesiones, cache y broker de tareas"),
                ("MongoDB", "simple-icons:mongodb", 3, "1.0", "Integraciones del ERP Suite Venado"),
                ("Informix", "lucide:database", 2, "1.0", "Consultas sobre bases de datos Informix"),
            ],
            ("DevOps / Infraestructura", "devops", 4): [
                ("Docker", "simple-icons:docker", 5, "3.0", "Despliegues con contenedores sin root, compose y multi-stage"),
                ("Nginx", "simple-icons:nginx", 4, "2.0", "Proxy inverso, TLS y publicación de servicios"),
                ("RabbitMQ", "simple-icons:rabbitmq", 4, "1.0", "Bus de eventos compartido entre los sistemas del DTIC"),
                ("MinIO / SeaweedFS", "lucide:harddrive", 4, "2.0", "Almacenamiento de objetos con URLs prefirmadas y credenciales por sistema"),
                ("Observabilidad", "simple-icons:grafana", 4, "1.0", "Prometheus, Grafana y Loki: métricas, logs y alertas"),
                ("CI/CD", "simple-icons:jenkins", 3, "1.5", "Jenkins, GitLab CI y GitHub Actions"),
                ("Kubernetes", "simple-icons:kubernetes", 3, "1.0", "k3s con GitOps (Argo CD) en proyectos propios"),
                ("Nube (Azure, AWS, GCP)", "lucide:cloud", 3, "1.0", "Diplomado en DevSecOps"),
            ],
            ("IA y productividad", "ia-automatizacion", 5): [
                ("Desarrollo asistido por agentes", "lucide:bot", 5, "1.5", "Claude Code en el día a día, de la especificación a las pruebas"),
                ("RAG", "lucide:brain", 4, "1.5", "Chatbot institucional de WhatsApp sobre documentos de la UAGRM"),
                ("LangChain / LangGraph", "lucide:workflow", 4, "1.5", "Agentes de IA para triage AML y recomendador con LLM"),
                ("LLMs locales (Ollama)", "simple-icons:ollama", 3, "1.5", "Modelos self-hosted y embeddings privados"),
            ],
            ("Seguridad / Metodologías", "seguridad-metodologias", 6): [
                ("SSO", "lucide:keyround", 5, "1.0", "Autenticación centralizada institucional para 5 sistemas"),
                ("2FA", "lucide:shieldcheck", 4, "1.0", "Autenticación de dos factores en producción"),
                ("JWT / JWE", "lucide:lock", 4, "2.0", "Emisión y validación de tokens en APIs"),
                ("DevSecOps (SAST, DAST, SCA)", "lucide:shieldcheck", 3, "1.5", "Diplomado en DevSecOps Essentials"),
                ("Scrum", "lucide:users", 4, "2.0", "Scrum Foundation Professional (SFPC)"),
            ],
        }
        for (cat_name, cat_slug, order), skills in data.items():
            category, was_created = _upsert(
                SkillCategory,
                {"slug": cat_slug},
                {"name": cat_name, "display_order": order},
                refresh,
            )
            created += int(was_created)
            for index, (name, icon, level, years, description) in enumerate(skills, start=1):
                _, was_created = _upsert(
                    Skill,
                    {"category": category, "name": name},
                    {
                        "icon": icon,
                        "level": level,
                        "years": years,
                        "description": description,
                        "display_order": index,
                    },
                    refresh,
                )
                created += int(was_created)
        return created

    # ------------------------------------------------------------ projects --
    def _seed_projects(self, refresh: bool) -> int:
        created = 0
        projects = [
            dict(
                slug="blog-drf-nextjs",
                title="Plataforma de blog full stack: Django REST + Next.js",
                summary=(
                    "Blog multiusuario en producción con autenticación JWT + OTP, editor "
                    "enriquecido, perfiles públicos, analíticas e imágenes en MinIO."
                ),
                description=(
                    "## Contexto\n\nPlataforma de publicación completa desplegada en "
                    "blog.edqs.online. La API está construida con Django REST Framework y "
                    "el frontend con Next.js 15 (pages router, Redux Toolkit, Tailwind y "
                    "editor TipTap).\n\n## Funcionalidades\n\n"
                    "- Registro con activación por correo, login con JWT, recuperación de "
                    "contraseña y segundo factor por OTP (djoser + SimpleJWT, django-axes "
                    "contra fuerza bruta).\n"
                    "- Posts con editor enriquecido, categorías, encabezados navegables, "
                    "likes y búsqueda.\n"
                    "- Analíticas de vistas e interacciones por post y por categoría.\n"
                    "- Perfiles públicos (`/@usuario`) con foto, banner, biografía y redes.\n"
                    "- Subida directa de imágenes a MinIO con URLs firmadas.\n"
                    "- Newsletter, contacto y tareas programadas con Celery Beat."
                ),
                problem=(
                    "Construir una plataforma de contenido real, no un CRUD de ejemplo: "
                    "cuentas seguras, contenido enriquecido con imágenes y métricas de uso, "
                    "conviviendo en un único VPS con otros proyectos que comparten base de "
                    "datos y almacenamiento."
                ),
                solution=(
                    "API REST en Django servida con Uvicorn, frontend Next.js con SSR y API "
                    "routes que actúan de BFF, Celery worker + beat sobre Redis para tareas "
                    "asíncronas y un Nginx propio que reparte frontend, API y bucket. Las "
                    "imágenes se suben desde el navegador directo a MinIO con URLs firmadas, "
                    "sin pasar por Django. PostgreSQL y MinIO son compartidos, pero el blog "
                    "solo ve su base y su bucket con usuarios dedicados."
                ),
                outcome=(
                    "En producción en blog.edqs.online y api.blog.edqs.online: seis "
                    "contenedores con límites de memoria y health checks, TLS terminado en el "
                    "Nginx del host y despliegue reproducible con un solo docker compose."
                ),
                stack=["Django REST", "Next.js", "Redux", "Tailwind", "Celery", "Redis", "PostgreSQL", "MinIO", "Docker"],
                image_url="/projects/blog-drf-nextjs.webp",
                architecture_diagram_url="",
                github_url="https://github.com/Elvis-David-Quinteros-Siles/drf-nextjs-blog",
                demo_url="https://blog.edqs.online",
                video_url="",
                featured=True,
                display_order=2,
            ),
            dict(
                slug="stocknova-inventario",
                title="Stocknova: inventario y ventas multiempresa (SaaS)",
                summary=(
                    "SaaS de inventario y ventas para negocios con varias sucursales: cada empresa "
                    "aislada con sus almacenes, planes y suscripción, y facturación electrónica SIAT "
                    "a través de un servicio propio."
                ),
                description=(
                    "## Contexto\n\nNació como sistema de inventario para una empresa y hoy es un SaaS "
                    "multiempresa en stocknova.edqs.online: una sola instalación, muchas empresas, cada "
                    "una con sus sucursales, almacenes y usuarios. API REST en Laravel 11 y panel en "
                    "Vue 3 + Vuetify.\n\n## Inventario y ventas\n\n"
                    "- Productos con precios por tipo de cliente, imágenes e importación desde Excel.\n"
                    "- Stock por almacén y sucursal, con umbrales y estado de existencias.\n"
                    "- Ventas, cotizaciones, pagos parciales, compras y devoluciones.\n"
                    "- Transferencias entre almacenes y conversión entre unidades de medida.\n"
                    "- Kardex por producto y reportes en Excel y PDF.\n"
                    "- Dashboard de KPIs y autenticación JWT con permisos granulares por módulo.\n\n"
                    "## SaaS\n\n"
                    "- Multiempresa: cada consulta se filtra por la empresa activa, y las pruebas "
                    "comprueban que ningún dato de una empresa aparece en las respuestas de otra.\n"
                    "- Planes y suscripciones con prueba gratuita, período de gracia y límites de "
                    "sucursales y usuarios, configurables en la base.\n"
                    "- Cobro por QR o transferencia con aprobación manual y recordatorios de vencimiento.\n"
                    "- Panel de plataforma para dar de alta empresas y configuración guiada (datos, "
                    "sucursal, usuarios y productos desde Excel).\n"
                    "- Auditoría de acciones sensibles.\n\n"
                    "## Facturación electrónica SIAT\n\n"
                    "Cada venta pide su factura al servicio propio siat-invoicing: emisión idempotente "
                    "en cola, avisos firmados con HMAC, PDF, anulación y conciliación periódica. La "
                    "integración está en staging, probada de punta a punta contra el SIN simulado del "
                    "servicio; para emitir facturas reales falta que el SIN habilite sus servicios V3."
                ),
                problem=(
                    "Negocios con varias sucursales que llevaban el stock en hojas de cálculo, sin "
                    "trazabilidad entre almacenes ni visibilidad de ventas y pagos pendientes. Además, "
                    "cada negocio nuevo necesitaba una instalación propia, y en Bolivia las ventas "
                    "deben facturarse ante el SIN."
                ),
                solution=(
                    "Laravel 11 con el aislamiento por empresa en los modelos (scope global y contexto "
                    "de empresa), worker de colas y planificador; SPA en Vue 3; PostgreSQL 16 e imágenes "
                    "y comprobantes en MinIO. La facturación se delega a un servicio propio por una red "
                    "interna, detrás de un puerto (arquitectura hexagonal) que en las pruebas se "
                    "reemplaza por un servicio falso. Staging en el mismo VPS y despliegues con respaldo "
                    "verificado y comparación del stock antes y después de migrar."
                ),
                outcome=(
                    "En producción en stocknova.edqs.online con una cuenta demo pública de solo "
                    "lectura. Más de 150 pruebas automatizadas contra PostgreSQL, entre ellas una línea "
                    "base del kardex que protege el cálculo de stock."
                ),
                stack=["Laravel", "Vue 3", "Vuetify", "PostgreSQL", "MinIO", "JWT", "Docker", "GitLab CI"],
                image_url="/projects/stocknova-saas.webp",
                architecture_diagram_url="",
                github_url="",
                demo_url="https://stocknova.edqs.online",
                video_url="",
                featured=False,
                display_order=7,
            ),
            dict(
                slug="siat-facturacion-electronica",
                title="SIAT Invoicing: facturación electrónica para Bolivia",
                summary=(
                    "Microservicio que factura ante el SIN de Bolivia con una API REST simple: los "
                    "sistemas que lo usan, como Stocknova, no conocen el SOAP del SIN ni dependen de "
                    "que esté disponible."
                ),
                description=(
                    "## Contexto\n\nEl SIAT del SIN exige CUIS, CUFD, CUF, XML validado contra su XSD, "
                    "firma digital en la modalidad electrónica y contingencias cuando el SIN cae. En vez "
                    "de repetir todo eso en cada sistema, un servicio aparte lo resuelve y expone una API "
                    "REST con contrato OpenAPI.\n\n## Qué hace\n\n"
                    "- Empresas y puntos de venta, con obtención y renovación de CUIS y CUFD por SOAP.\n"
                    "- Emisión con numeración, CUF con el algoritmo oficial y XML V3 «IVA Transparente» "
                    "validado contra el XSD oficial; firma XMLDSig en la modalidad electrónica.\n"
                    "- Contingencia: si el SIN cae se emite fuera de línea y, al volver, se registra el "
                    "evento significativo y se envían paquetes de hasta 500 facturas.\n"
                    "- Anulación y su reversión, PDF con el QR de verificación (carta o rollo de 80 mm), "
                    "envío por correo y libro de ventas del mes.\n"
                    "- Emisión masiva de hasta 1000 facturas por lote.\n"
                    "- Webhooks por empresa firmados con HMAC, API keys con rotación, límite de "
                    "peticiones y auditoría.\n"
                    "- Panel de operación en Next.js 16.\n\n## Arquitectura\n\n"
                    "- Hexagonal + Clean Architecture con un módulo Maven por capa: una dependencia hacia "
                    "afuera no compila.\n"
                    "- Spec-Driven Development: 21 features con spec, plan y tareas; el código REST y "
                    "SOAP se genera de los contratos OpenAPI y WSDL.\n"
                    "- Agregado Invoice con eventos de dominio, transactional outbox, sagas orquestadas "
                    "para la emisión y la contingencia, y CQRS en las lecturas.\n"
                    "- Observabilidad con OpenTelemetry, métricas de negocio, alertas en Alertmanager y "
                    "logs en Loki.\n\n## Estado\n\n"
                    "Emite de punta a punta contra un SIN simulado y ya factura las ventas de Stocknova "
                    "en staging. Contra el SIN real, el envío espera a que el SIN habilite sus servicios "
                    "V3, porque el XSD V2 ya no se publica; la decisión está documentada en un ADR."
                ),
                problem=(
                    "Todo sistema que vende en Bolivia debe facturar ante el SIN: un SOAP con muchas "
                    "reglas que no siempre está disponible. Repetir esa integración en cada sistema es "
                    "caro y frágil."
                ),
                solution=(
                    "Un servicio aparte, multiempresa, con una API REST idempotente. La emisión es "
                    "asíncrona: se registra la solicitud, una saga habla con el SIN y el resultado llega "
                    "por un webhook firmado. Si el SIN cae, se factura en contingencia y se regulariza "
                    "después."
                ),
                outcome=(
                    "En la prueba de carga con k6, la emisión pasó de 150 a más de 2600 facturas por "
                    "minuto con un SIN que tarda 300 ms, sin perder el orden de la numeración. Stocknova "
                    "lo usa en staging para facturar sus ventas."
                ),
                stack=[
                    "Java 21", "Spring Boot", "PostgreSQL", "Apache CXF", "OpenAPI",
                    "Testcontainers", "ArchUnit", "Next.js", "Docker", "Kubernetes",
                ],
                image_url="/projects/siat-facturacion-electronica.webp",
                architecture_diagram_url="",
                github_url="",
                demo_url="",
                video_url="",
                featured=False,
                display_order=7,
            ),
            dict(
                slug="atenea-asistente-ia",
                title="Atenea: asistente IA por WhatsApp con RAG",
                summary=(
                    "Asistente de WhatsApp para instituciones educativas que responde consultas "
                    "de estudiantes con búsqueda híbrida sobre sus propios documentos y un LLM."
                ),
                description=(
                    "## Contexto\n\nAtenea es un asistente para estudiantes, disponible por "
                    "WhatsApp, como widget web y desde un Playground en su panel de "
                    "administración.\n\n## Funcionalidades\n\n"
                    "- Mensajes de texto y notas de voz recibidos por la Cloud API de Meta.\n"
                    "- Menú, trámites, becas y horarios por carrera (con envío del PDF).\n"
                    "- Preguntas libres respondidas con RAG: búsqueda vectorial en Qdrant + "
                    "búsqueda por palabras en PostgreSQL fusionadas con RRF.\n"
                    "- Respuestas que citan el documento de origen.\n"
                    "- Panel en React + Django para cargar documentos, reindexar y depurar "
                    "qué fragmentos usó el bot.\n"
                    "- API GraphQL pública con clave de sitio para incrustar el chat en cualquier web."
                ),
                problem=(
                    "Las mismas consultas de estudiantes (trámites, horarios, becas) llegaban "
                    "una y otra vez a las oficinas, y la información estaba dispersa en PDFs "
                    "y documentos por facultad."
                ),
                solution=(
                    "n8n actúa solo como transporte con WhatsApp; la lógica vive en un panel "
                    "Django. Al indexar, los documentos se trocean y se vectorizan con Ollama "
                    "(nomic-embed-text) en Qdrant, etiquetados por facultad y carrera. El LLM "
                    "es intercambiable (Gemini, DeepSeek u Ollama local) y solo ve los "
                    "fragmentos recuperados. Archivos en MinIO con enlaces firmados."
                ),
                outcome=(
                    "Todos los canales comparten un mismo caso de uso, así que la misma "
                    "pregunta obtiene la misma respuesta por WhatsApp, web o panel. Demo en "
                    "chatbot.edqs.online."
                ),
                stack=["Django", "GraphQL", "React", "n8n", "Qdrant", "Ollama", "PostgreSQL", "Redis", "MinIO", "Docker"],
                image_url="/projects/atenea-asistente-ia.webp",
                architecture_diagram_url="",
                github_url="",
                demo_url="https://chatbot.edqs.online",
                video_url="",
                featured=False,
                display_order=8,
            ),
            dict(
                slug="ecommerce-spring-boot-angular",
                title="E-commerce: Spring Boot + Angular con PayPal",
                summary=(
                    "Tienda en línea con catálogo, carrito persistente, pagos con PayPal "
                    "verificados en el backend y panel de administración por roles."
                ),
                description=(
                    "## Contexto\n\nTienda online desplegada en tienda.edqs.online, con "
                    "backend en Spring Boot 3 (Java 17, arquitectura hexagonal) y frontend "
                    "en Angular 16.\n\n## Funcionalidades\n\n"
                    "- Catálogo con buscador, ordenamiento y detalle de producto.\n"
                    "- Carrito persistente e inicio de sesión con JWT.\n"
                    "- Pago con PayPal: el backend calcula el monto desde la orden y solo la "
                    "confirma tras verificar con PayPal el pago y su importe.\n"
                    "- Cada cliente solo ve sus propias órdenes; la gestión es exclusiva del rol ADMIN.\n"
                    "- CRUD de productos (con imagen) y categorías para administradores."
                ),
                problem=(
                    "Un e-commerce de ejemplo suele confiar en el monto que envía el "
                    "navegador y exponer las imágenes directamente: dos agujeros que en una "
                    "tienda real cuestan dinero."
                ),
                solution=(
                    "Dominio, casos de uso e infraestructura separados (puertos y adaptadores) "
                    "con Spring Data JPA, MapStruct y Spring Security + JJWT. Las imágenes van "
                    "a un bucket privado de MinIO y el backend las sirve; Nginx sirve la SPA y "
                    "hace de proxy hacia la API."
                ),
                outcome=(
                    "En producción en tienda.edqs.online con PayPal sandbox, desplegado con "
                    "Docker Compose y un único puerto publicado."
                ),
                stack=["Java", "Spring Boot", "Angular", "PostgreSQL", "MinIO", "PayPal", "JWT", "Docker"],
                image_url="/projects/ecommerce-spring-boot-angular.webp",
                architecture_diagram_url="",
                github_url="https://github.com/Elvis-David-Quinteros-Siles/ecommerce-spring-boot-angular",
                demo_url="https://tienda.edqs.online",
                video_url="",
                featured=False,
                display_order=9,
            ),
            dict(
                slug="anime-recommender-llmops",
                title="Anime Recommender: RAG con LLM en producción",
                summary=(
                    "Recomendador de anime en lenguaje natural: búsqueda semántica en "
                    "ChromaDB y un LLM que elige y justifica tres títulos."
                ),
                description=(
                    "## Contexto\n\nDemo en vivo en anime.edqs.online: describes qué te "
                    "apetece ver, en español o inglés, y recibes tres recomendaciones "
                    "explicadas.\n\n## Cómo funciona\n\n"
                    "- La consulta se convierte en embeddings con Sentence-Transformers.\n"
                    "- Se recuperan los animes más parecidos de ChromaDB.\n"
                    "- Sus sinopsis y géneros se pasan como contexto al LLM (Groq) vía LangChain.\n"
                    "- El modelo elige tres y explica por qué encajan, sin inventar títulos."
                ),
                problem=(
                    "Los LLM recomiendan con soltura pero inventan títulos o sinopsis; un "
                    "buscador clásico no entiende peticiones como «algo emotivo sobre música»."
                ),
                solution=(
                    "Pipeline RAG que limita al modelo al catálogo recuperado, empaquetado "
                    "en Docker con interfaz Streamlit y manifiestos de Kubernetes."
                ),
                outcome=(
                    "Disponible públicamente en anime.edqs.online detrás de Nginx, con el "
                    "código abierto en GitHub."
                ),
                stack=["Python", "LangChain", "Groq", "ChromaDB", "Sentence-Transformers", "Streamlit", "Docker", "Kubernetes"],
                image_url="/projects/anime-recommender-llmops.webp",
                architecture_diagram_url="",
                github_url="https://github.com/Elvis-David-Quinteros-Siles/anime-recommender-llmops",
                demo_url="https://anime.edqs.online",
                video_url="",
                featured=True,
                display_order=1,
            ),
            dict(
                slug="holo-tarjetas-ar",
                title="Holo: tarjetas de presentación en realidad aumentada",
                summary=(
                    "Tarjetas con QR que, al escanearlas, muestran a la persona en 3D sobre "
                    "la tarjeta y responden por voz con IA, sin instalar ninguna app."
                ),
                description=(
                    "## Contexto\n\nPlataforma WebAR en holo.edqs.online: cada persona tiene "
                    "su tarjeta y quien la escanea la ve en 3D, escucha su saludo y puede "
                    "conversar con ella.\n\n## Funcionalidades\n\n"
                    "- Visor AR en el navegador del teléfono (MindAR + Three.js) con fallback a visor 3D.\n"
                    "- Panel para crear personas, subir el diseño de la tarjeta (se le añade el QR) e imprimirla.\n"
                    "- Conversación por voz o texto con IA, usando información privada de cada persona.\n"
                    "- Captación de contactos: botones de agendar, catálogo o compra y exportación a CSV.\n"
                    "- Límites de uso por visitante y por día para controlar el gasto de la API."
                ),
                problem=(
                    "Una tarjeta de presentación en papel se olvida en un cajón: no muestra "
                    "a la persona, no responde preguntas y no deja rastro de quién se interesó."
                ),
                solution=(
                    "SPA React + TypeScript con un servidor Node que sirve la app y la API. La "
                    "tarjeta impresa es el marcador de imagen que reconoce la cámara; la IA "
                    "(Gemini por defecto) responde con voz y subtítulos, y los contactos pueden "
                    "notificarse al instante vía webhook de n8n."
                ),
                outcome=(
                    "Funcionando en holo.edqs.online: la demo de este portfolio se prueba "
                    "escaneando el QR y apuntando a la tarjeta en pantalla."
                ),
                stack=["React", "TypeScript", "Three.js", "MindAR", "WebXR", "Node.js", "Gemini", "Docker"],
                image_url="/projects/holo-tarjetas-ar.webp",
                architecture_diagram_url="",
                github_url="",
                demo_url="https://holo.edqs.online/c/elvis",
                video_url="",
                featured=True,
                display_order=3,
            ),
            dict(
                slug="infraestructura-core-observabilidad",
                title="Infraestructura core: bus de eventos y observabilidad",
                summary=(
                    "Servicios transversales para un ecosistema de sistemas: RabbitMQ, "
                    "Prometheus, Alertmanager, Loki, Alloy y Grafana con redes segmentadas."
                ),
                description=(
                    "## Contexto\n\nPlataforma de servicios compartidos para una "
                    "organización con muchos sistemas: lo que todos necesitan y ninguno "
                    "debe tener por su cuenta.\n\n## Componentes\n\n"
                    "- RabbitMQ como bus de eventos compartido.\n"
                    "- Prometheus + Alertmanager para métricas y alertas.\n"
                    "- Loki + Alloy para logs centralizados (Alloy sustituye a Promtail).\n"
                    "- Grafana como visualización unificada.\n"
                    "- Proxy de solo lectura para la API de Docker."
                ),
                problem=(
                    "El ecosistema tenía servicios duplicados y sin monitoreo unificado."
                ),
                solution=(
                    "Consolidación en un bus de eventos y una observabilidad compartidos, separados del almacenamiento por radio de impacto y con redes Docker segmentadas por propósito."
                ),
                outcome=(
                    "Un contrato estable para integrar cualquier sistema (redes por nombre, "
                    "no por carpeta) y visibilidad centralizada de métricas, logs y alertas."
                ),
                stack=["RabbitMQ", "Prometheus", "Alertmanager", "Grafana", "Loki", "Alloy", "Docker"],
                image_url="/projects/infraestructura-core-observabilidad.webp",
                architecture_diagram_url="",
                github_url="",
                demo_url="",
                video_url="",
                featured=False,
                display_order=11,
            ),
            dict(
                slug="servidor-correo-edqs",
                title="Servidor de correo propio para edqs.online",
                summary=(
                    "Correo self-hosted en producción: Postfix + Dovecot con docker-mailserver, "
                    "Rspamd, SPF/DKIM/DMARC, webmail Roundcube y SMTP para todas mis aplicaciones."
                ),
                description=(
                    "## Contexto\n\nServidor de correo completo para el dominio edqs.online, "
                    "en el mismo VPS que el resto de proyectos. Recibe el correo del dominio, "
                    "ofrece webmail y es el relay SMTP de las aplicaciones.\n\n## Componentes\n\n"
                    "- docker-mailserver (Postfix + Dovecot): SMTP 25, envío autenticado 465/587 "
                    "e IMAPS 993; sin POP3 ni IMAP en claro.\n"
                    "- Rspamd para antispam y firma DKIM (RSA 2048), Fail2ban contra fuerza bruta.\n"
                    "- Roundcube en https://mail.edqs.online detrás del Nginx del host, con "
                    "filtros Sieve.\n"
                    "- Certificado Let's Encrypt compartido con el certbot del edge, montado "
                    "en solo lectura.\n"
                    "- Reenvío con copia a Gmail vía Sieve, con SRS para que pase SPF."
                ),
                problem=(
                    "Blog, tienda, Stocknova y este portfolio necesitaban enviar correos "
                    "(contacto, recuperación de contraseña, pedidos) desde el dominio propio sin "
                    "caer en spam y sin depender de un proveedor SaaS de pago."
                ),
                solution=(
                    "Mail server en contenedores con autenticación completa del dominio: SPF "
                    "estricto (-all), DKIM, DMARC en quarantine y PTR configurado en el "
                    "proveedor del VPS. Cada aplicación tiene su propia cuenta "
                    "no-reply-<app>@edqs.online en 587, así una credencial filtrada se revoca "
                    "sin tocar las demás. ClamAV desactivado a propósito para caber en 8 GB de "
                    "RAM junto a ~40 contenedores."
                ),
                outcome=(
                    "Correo transaccional de cuatro aplicaciones saliendo desde el dominio "
                    "propio con SPF, DKIM y DMARC alineados, buzón contacto@ con webmail y copia "
                    "automática a Gmail, todo con coste adicional cero."
                ),
                stack=["docker-mailserver", "Postfix", "Dovecot", "Rspamd", "Roundcube", "Fail2ban", "Let's Encrypt", "Docker"],
                image_url="/projects/servidor-correo-edqs.webp",
                architecture_diagram_url="",
                github_url="",
                demo_url="https://mail.edqs.online",
                video_url="",
                featured=False,
                display_order=12,
            ),
            dict(
                slug="house-price-predictor-mlops",
                title="House Price Predictor: pipeline MLOps de punta a punta",
                summary=(
                    "Estimación del precio de venta de una casa en King County (Seattle) con "
                    "un Gradient Boosting entrenado sobre 21.000 ventas reales, servido por "
                    "FastAPI y una interfaz Streamlit bilingüe con mapa."
                ),
                description=(
                    "## Contexto\n\nProyecto del MLOps Bootcamp de School of Devops que llevé "
                    "hasta producción y rehice con datos reales: colocas la casa en un mapa de "
                    "King County (Washington), indicas superficie, terreno, dormitorios, baños, "
                    "año, estado, calidad de construcción, vista y frente al agua, y obtienes un "
                    "precio estimado con un rango calibrado. Interfaz en español e inglés.\n\n"
                    "## Pipeline\n\n"
                    "- Datos: 21.613 ventas reales de 2014-2015 (King County House Sales, CC0); "
                    "se quitan las ventas repetidas de la misma casa y las filas con valores "
                    "imposibles.\n"
                    "- Selección de modelo y de variables con validación cruzada de 5 folds: "
                    "gana un Gradient Boosting sobre log(precio) con coordenadas en lugar del "
                    "zipcode, entrenado con semilla fija y registrado en MLflow.\n"
                    "- API FastAPI con validación Pydantic, endpoint /model-info y métricas "
                    "Prometheus; rechaza ubicaciones a más de 0,5 km de cualquier venta "
                    "(lagos, fuera del condado). Streamlit la consume por la red interna de "
                    "Docker."
                ),
                problem=(
                    "El proyecto original usaba 85 casas de ejemplo y un modelo con fuga de "
                    "datos (price_per_sqft, derivado del propio precio) que mostraba un R² de "
                    "0,995 inservible en inferencia; la interfaz además enseñaba una "
                    "confianza, un rango y una latencia escritos a mano."
                ),
                solution=(
                    "Lo rehice con 21.418 ventas reales, eliminé la fuga y elegí modelo y "
                    "variables midiendo cada cambio con validación cruzada: la configuración "
                    "original rendía peor que una regresión lineal, y pasar del zipcode a "
                    "coordenadas en un mapa junto con la calidad de construcción subió el R² de "
                    "0,80 a 0,90. Cada dato inventado de la interfaz se sustituyó por uno "
                    "medido (intervalo empírico del 90%, latencia real, métricas servidas por "
                    "la API), y el entrenamiento corre en el Dockerfile multi-stage con "
                    "semilla fija, así que cada build produce el mismo modelo."
                ),
                outcome=(
                    "R² 0,89, MAE ≈ 67.000 $ y error típico del 12% en test (frente al 42% "
                    "del baseline), desplegado con Docker Compose detrás de Nginx; la API no "
                    "se expone a Internet, solo la interfaz."
                ),
                stack=["Python", "scikit-learn", "MLflow", "FastAPI", "Streamlit", "Prometheus", "Docker", "Kubernetes"],
                image_url="/projects/house-price-predictor-mlops.webp",
                architecture_diagram_url="",
                github_url="https://github.com/Elvis-David-Quinteros-Siles/house-price-predictor",
                demo_url="https://house.edqs.online",
                video_url="",
                featured=False,
                display_order=10,
            ),
            dict(
                slug="portfolio-microservices",
                title="Portfolio Microservices Platform",
                summary=(
                    "Este mismo sitio: plataforma de microservicios con Nginx, gateway propio, "
                    "API REST en Go, GraphQL en Django y pipeline asíncrono con Celery."
                ),
                description=(
                    "## Contexto\n\nPlataforma completa que sirve este portfolio. Un edge "
                    "Nginx enruta hacia una SPA React y un gateway que aplica rate limiting con "
                    "Redis, request-id y CORS antes de delegar en dos backends: Go (REST, "
                    "lectura) y Django (GraphQL, dueño del esquema). El contacto viaja Cliente → "
                    "Nginx → Gateway → Go → Django → PostgreSQL con notificación asíncrona vía Celery."
                ),
                problem=(
                    "Los portfolios estáticos no demuestran ingeniería real: sin contratos entre "
                    "servicios, sin observabilidad, sin decisiones de arquitectura que defender."
                ),
                solution=(
                    "Arquitectura de microservicios con contratos congelados (CONTRACTS.md), un "
                    "único dueño del esquema (ADR-0003), redes Docker segmentadas "
                    "(edge/internal/data), health checks en cada contenedor y logs JSON con "
                    "request-id propagado extremo a extremo."
                ),
                outcome=(
                    "Un sistema reproducible con `docker compose up`: 8 contenedores "
                    "orquestados, despliegue continuo con Jenkins y una demo tangible de Clean "
                    "Architecture aplicada a algo real."
                ),
                stack=["Go", "Django", "GraphQL", "PostgreSQL", "Redis", "Celery", "Nginx", "Docker"],
                image_url="/projects/portfolio-microservices.webp",
                architecture_diagram_url="",
                github_url="https://github.com/Elvis-David-Quinteros-Siles/developer-portfolio",
                demo_url="/",
                video_url="",
                featured=False,
                display_order=13,
            ),
            dict(
                slug="aml-multiagent-platform",
                title="Triage de alertas AML con agentes de IA y auditoría inmutable",
                summary=(
                    "Plataforma multiagente que hace el primer análisis de alertas de lavado de dinero: "
                    "riesgo explicable, borradores con citas a los datos, decisión humana y una auditoría"
                    " que ni el administrador puede alterar sin que se note."
                ),
                description=(
                    "## Contexto\n\nCumplimiento revisa a mano cientos de alertas al mes y la mayoría son "
                    "falsos positivos, pero omitir un caso real tiene un costo regulatorio enorme. Esta "
                    "plataforma hace el primer análisis: evalúa el riesgo, un agente redacta el borrador de"
                    " investigación y solo descarta sola lo claramente benigno. Todo lo dudoso lo decide un"
                    " analista.\n\n## Funcionalidades\n\n- Riesgo explicable: reglas deterministas y un grafo "
                    "de tipologías en Neo4j, con el peso de cada regla.\n- Agentes LangGraph que solo ven "
                    "una hoja de hechos y deben citarla; un guardrail determinista verifica citas, montos e"
                    " identificadores.\n- Human-in-the-loop: un reporte a la UIF nunca se decide sin un "
                    "analista y una justificación.\n- Saga de seis pasos con compensaciones, en coreografía "
                    "y en orquestación (por feature flag).\n- Auditoría en tres capas: hash-chain por "
                    "alerta, anclas en S3 Object Lock (modo COMPLIANCE) y sello de tiempo RFC 3161.\n- "
                    "Bandeja del analista en React 19 con shadcn/ui, tema oscuro y vista móvil.\n\n## MLOps y"
                    " LLMOps\n\nEl agente se gobierna como cualquier modelo de un banco ([ver la "
                    "evidencia](https://aml.edqs.online/mlops/)):\n\n- **Campeón vs retador en CI:** prompts,"
                    " reglas, guardrails, política y modelo se versionan juntos con una huella SHA-256. Un "
                    "PR que empeora cualquier KPI más de 0,02 falla aunque siga sobre el umbral absoluto.\n-"
                    " **MLflow:** cada corrida de evals queda registrada, y los prompts viven en el Prompt "
                    "Registry con alias `champion` y `challenger`.\n- **Muestra de auditoría ciega:** el 5 %"
                    " de los casos que el agente descartaría solo va igual a un analista, sin que lo sepa. "
                    "Es la única forma de medir la precisión real del auto-descarte y de detectar un falso "
                    "negativo en producción.\n- **Deriva y alertas:** PSI del comportamiento del agente, "
                    "evaluación con las decisiones de los analistas y alertas en Prometheus y Alertmanager,"
                    " con tests en CI y runbook.\n- **Model card** con uso previsto, limitaciones y ciclo de"
                    " vida.\n\n## Calidad\n\nEvals sobre 56 casos etiquetados como gate de CI, 27 jobs en "
                    "GitHub Actions (lint, mypy strict, fronteras hexagonales, testcontainers, trivy, E2E "
                    "de la saga en ambos modos) y 22 decisiones de arquitectura documentadas como ADR."
                ),
                problem=(
                    "Reducir la carga de revisión de alertas AML sin aumentar el riesgo: un falso "
                    "negativo vale mucho más que un falso positivo, cada decisión debe poder probarse "
                    "ante un auditor años después y el actor del que hay que proteger la evidencia es "
                    "justamente quien tiene acceso privilegiado."
                ),
                solution=(
                    "Siete microservicios hexagonales (FastAPI) coordinados por una saga con "
                    "Transactional Outbox, CQRS para la bandeja y agentes LangGraph detrás de un puerto "
                    "que permite cambiar de modelo. Toda falla técnica deriva el caso a investigación "
                    "manual, nunca a un descarte. La auditoría encadena cada evento con SHA-256 y sella "
                    "periódicamente la cabeza de todas las cadenas en almacenamiento WORM, con un sello "
                    "de tiempo de una autoridad externa contra anclas retrofechadas."
                ),
                outcome=(
                    "0 falsos negativos y 90,9 % de falsos positivos descartados con evidencia en 56 "
                    "casos etiquetados, 0 % de alucinaciones y 100 % de robustez frente a prompt "
                    "injection. 8/8 escenarios de falla en coreografía y orquestación, CI en verde y una "
                    "verificación contra el sistema real que encontró y corrigió bugs que ningún test "
                    "unitario veía."
                ),
                stack=["Python", "FastAPI", "LangGraph", "PostgreSQL", "MongoDB", "Elasticsearch", "Neo4j", "RabbitMQ", "React", "shadcn/ui", "Astro", "MLflow", "Prometheus", "Grafana", "Docker", "GitHub Actions"],
                image_url="/projects/aml-multiagent-platform.webp",
                architecture_diagram_url="",
                github_url="",
                demo_url="https://aml.edqs.online",
                video_url="",
                featured=True,
                display_order=0,
            ),
            dict(
                slug="sso-institucional-uagrm",
                title="SSO institucional de la UAGRM",
                summary="Inicio de sesión único en producción para los sistemas de la universidad: una sola cuenta con autenticación de dos factores para 5 sistemas y 3.705 usuarios registrados, respaldada por más de 900 pruebas automatizadas.",
                description="## Contexto\n\nSoy el único responsable del inicio de sesión único (SSO) institucional de la DTIC de la UAGRM: lo diseñé, lo desarrollé y lo mantengo en producción. Es la puerta de entrada común de los sistemas de la universidad, que delegan en él la autenticación de sus usuarios.\n\n## Puntos clave\n\n- Una sola cuenta por persona para todos los sistemas conectados.\n- Autenticación de dos factores (2FA).\n- Más de 900 pruebas automatizadas que protegen cada cambio.\n- Despliegue en contenedores Docker detrás de Nginx.",
                problem="Los sistemas de la universidad necesitaban una autenticación común: una sola cuenta por persona y los mismos controles de seguridad en todas las aplicaciones.",
                solution="Un servicio de autenticación centralizado (backend Django, frontend Next.js) al que se conectan los sistemas institucionales, con 2FA y una batería de más de 900 pruebas automatizadas.",
                outcome="3.705 usuarios registrados entre febrero y diciembre de 2026, con 5 sistemas institucionales conectados y 2FA; además capacité al equipo para integrar nuevos sistemas.",
                stack=["Django", "Next.js", "TypeScript", "PostgreSQL", "Redis", "RabbitMQ", "Docker", "Nginx"],
                image_url="/projects/sso-institucional-uagrm.webp",
                architecture_diagram_url="",
                github_url="",
                demo_url="",
                video_url="https://storage.edqs.online/portfolio-media/videos/sso-institucional.mp4",
                featured=False,
                display_order=4,
            ),
            dict(
                slug="sistema-auxiliares-docencia",
                title="Sistema de Auxiliares de Docencia",
                summary="Gestión de los auxiliares de docencia de la UAGRM: informes con aprobación en cadena y generación de planillas para unos 1.950 auxiliares de 18 facultades.",
                description="## Contexto\n\nSistema de la DTIC de la UAGRM para Recursos Humanos que gestiona a los auxiliares de docencia de las 18 facultades: sus informes de ayudantía, las aprobaciones y las planillas.\n\n## Arquitectura\n\n- Backend Django 5.2 con API GraphQL (Strawberry).\n- Avisos en vivo por WebSocket con Django Channels y Redis.\n- Tareas en segundo plano con Celery.\n- Frontend React 19 con React Router, Tailwind CSS 4 y Vite, servido por nginx sin privilegios.\n- PostgreSQL, MinIO para archivos y conexión con la base Informix institucional.\n- Despliegue con Docker Compose.",
                problem="Cada informe de ayudantía tiene que pasar por varias aprobaciones (docente, director de carrera, vicedecano y decano) antes de llegar a la planilla, y son cerca de 1.950 auxiliares en 18 facultades.",
                solution="Un flujo de informes con aprobación en cadena por roles, avisos en vivo por WebSocket y generación de planillas en segundo plano con Celery, sobre una API GraphQL en Django y una interfaz React.",
                outcome="18.355 informes digitales registrados y 14.653 aprobados (79,8 %) para unos 1.950 auxiliares de las 18 facultades: los informes impresos y las firmas presenciales quedaron atrás.",
                stack=["Python", "Django", "GraphQL", "Celery", "React", "TypeScript", "PostgreSQL", "Redis", "MinIO", "Informix", "Docker"],
                image_url="/projects/sistema-auxiliares-docencia.webp",
                architecture_diagram_url="",
                github_url="",
                demo_url="",
                video_url="https://storage.edqs.online/portfolio-media/videos/auxiliares-docencia.mp4",
                featured=False,
                display_order=5,
            ),
            dict(
                slug="mis-metas",
                title="Mis metas: app Android",
                summary="App Android para recordar y cumplir metas diarias en unos 10 segundos, con Sol, un personaje que despierta y celebra contigo. Funciona sin internet y sincroniza varios teléfonos con un servidor propio.",
                description="## Contexto\n\nUn proyecto personal de punta a punta: la app, el servidor, las pruebas y el despliegue. La especificación se escribió primero y cada función responde a un requisito.\n\n## Qué hace\n\n- Metas por día de la semana y momento del día, con foto opcional.\n- Sol, el personaje de la app: duerme al empezar el día, sube con cada meta y celebra al completarlas todas.\n- «Tu mes»: una rueda con un anillo por meta, vista por día o por meta, y los días en que se cumplió todo.\n- Rachas, calendario mes por mes y un color propio para cada meta.\n- Un botón «Mínimo» para los días difíciles: la versión corta también cuenta.\n- Un aviso por la mañana y otro por la noche, programados en el teléfono.\n- Ideas de metas con IA, opcionales: nada se guarda sin aceptarlo.\n- Tema claro y oscuro, lector de pantalla y texto al 200 %.\n\n## Diseño nuevo desde la versión 5\n\n- La bienvenida, el acceso y la pantalla Hoy se rediseñaron alrededor de Sol.\n- Al escribir el correo, Sol lo sigue con la mirada; con la contraseña se tapa los ojos, y espía si la muestras.\n- El cielo cambia con el avance del día, de la noche al sol pleno.\n- La versión 6 suma «Tu mes», inspirada en un calendario circular de papel, y una barra para pasar de una pantalla a otra.\n- La versión 7 lleva el diseño a todas las pantallas: el cielo cambia con el momento de cada meta y los avisos son pequeños paisajes.\n- La versión 8 estrena icono propio: Sol asomado en el horizonte de la pantalla de inicio.\n- La versión 9 permite recuperar la contraseña con un código de 6 cifras que llega por correo.\n- La versión 10 cuida los días difíciles: descansar o decir «Hoy no puedo» no rompe la racha. Cada meta tiene su calendario, su mejor racha y su porcentaje del mes.\n- La versión 11 hace crecer una planta con cada día cumplido, de semilla a gran árbol, y nunca se marchita. Suma logros a los 7, 30 y 100 días, premios que escribe cada persona y retos de 21 o 30 días.\n- La versión 12 cuenta cantidades, como 8 vasos de agua, y minutos, con un temporizador a pantalla completa, sonido de lluvia o mar y un aviso al terminar aunque la app esté cerrada. También permite destacar metas importantes y muestra una frase cada día.\n- La versión 13 deja conversar con Sol, que propone metas y cambios; resume tu semana y ordena tu día según el tiempo que tengas. Usa IA solo si la aceptas, y nada se guarda sin tu permiso. Sin internet, la app tiene sus propias alternativas.\n- La versión 14 ordena las metas por áreas, como Salud o Familia, con buscador y filtros. Una meta se puede pausar sin perder la racha.\n- La versión 15 admite otros ritmos: metas de varias veces por semana, hábitos para dejar y subir poco a poco, siempre con tu permiso.\n- La versión 16 divide algo grande en pasos, suma tareas sueltas y fechas especiales, y deja preparar qué va primero mañana.\n- La versión 17 permite cerrar el día con un ánimo y una nota, muestra a qué hora cumples más cada meta y ofrece una revisión del mes.\n- La versión 18 guarda recuerdos: cartas que no se abren hasta su fecha, lo que lograste y un resumen de tu año. Nada de esto, ni tus notas ni tus planes, se envía a la IA.\n- Está dibujado y animado con código, sin videos ni librerías extra. Descansa a los 30 segundos para cuidar la batería y respeta la opción de quitar animaciones.\n\n## Arquitectura\n\n- App Flutter con BLoC y base local Drift: todo se guarda primero en el teléfono.\n- Servidor Spring Boot hexagonal con GraphQL y PostgreSQL; las reglas de dependencias se prueban con ArchUnit.\n- Sincronización con operaciones idempotentes y resolución de conflictos.\n- Fotos privadas: se convierten y se guardan sin metadatos ni ubicación.\n- CI/CD con GitHub Actions, imagen en Docker Hub y despliegue detrás de Nginx.\n\n## Instalación\n\nDescarga el APK en un Android 8 o superior y permite instalar apps de esa fuente. Si ya tienes la versión 3 o una posterior, se actualiza encima y conserva tus metas. Si tenías la 1 o 2, desinstálala antes: cambió la firma. La app todavía no está en Google Play, por eso Android puede mostrar un aviso.\n\nPara usarla, toca «Continuar con Google»: la primera vez se crea tu cuenta. Por ahora no se pueden crear cuentas con correo y contraseña.\n\nSi solo quieres mirar, toca «Iniciar sesión» y entra con la cuenta de demostración:\n\n- Correo: `demo@edqs.online`\n- Contraseña: `mismetas-demo`\n\nLa comparten todos los visitantes: no escribas nada personal. No admite fotos y sus datos se restauran cada madrugada.\n\n[Política de privacidad](https://edqs.online/projects/mis-metas/privacidad)",
                problem="Las apps de hábitos piden demasiado: muchas pantallas, dependencia de internet y mensajes que castigan el día que se falla.",
                solution="Una pantalla principal donde se marca con un toque, que funciona sin conexión y propone una versión corta de la meta cuando un día costó.",
                outcome="App y servidor funcionando, con más de 1000 pruebas automáticas de la app y pruebas de sincronización entre dos teléfonos en cada cambio.",
                stack=["Flutter", "Dart", "Spring Boot", "Java", "GraphQL", "PostgreSQL", "Docker", "GitHub Actions"],
                image_url="/projects/mis-metas-portada-6.webp",
                architecture_diagram_url="",
                github_url="https://github.com/Elvis-David-Quinteros-Siles/mis-metas",
                demo_url="https://storage.edqs.online/portfolio-media/apps/mis-metas-0.3.4-18.apk",
                video_url="",
                featured=False,
                display_order=6,
                images=[
                    ("/projects/mis-metas-mes-6.webp", "Tu mes: un anillo por meta, por mes completo o día por día."),
                    ("/projects/mis-metas-hoy-6.webp", "Hoy: Sol despierta con la primera meta y celebra al completarlas todas."),
                    ("/projects/mis-metas-metas-10.webp", "El calendario de una meta y un día de descanso, con Sol dormido."),
                    ("/projects/mis-metas-planta-11.webp", "Tu planta crece con cada día cumplido, y un logro con su premio."),
                    ("/projects/mis-metas-tiempo-12.webp", "Metas con cantidad y el temporizador, con Sol acompañando."),
                    ("/projects/mis-metas-noche-6.webp", "Hoy y Tu mes en el tema oscuro."),
                    ("/projects/mis-metas-animos.webp", "Sol dormido, despierto, saludando, sin mirar, espiando y de fiesta."),
                    ("/projects/mis-metas-sol-13.webp", "Conversar con Sol y el orden propuesto para el día."),
                    ("/projects/mis-metas-areas-14.webp", "Las metas por área, con buscador, y las metas grandes con su avance."),
                    ("/projects/mis-metas-planes-16.webp", "Una meta grande paso a paso y lo primero de mañana."),
                    ("/projects/mis-metas-notas-17.webp", "Cerrar el día con un ánimo y una nota, y la revisión del mes."),
                    ("/projects/mis-metas-recuerdos-18.webp", "Cartas para abrir más adelante y el resumen del año."),
                ],
            ),
            dict(
                slug="native-hub",
                title="Native Hub: app Android",
                summary="App Android que muestra el teléfono por dentro: tocas una pieza y la ves trabajar. Reúne brújula, sensores de movimiento, mapa, huella, tareas en segundo plano y notas locales.",
                description="## Contexto\n\nNative Hub une tres proyectos de práctica con Flutter en una sola app, con una única base de datos y las versiones actuales de cada paquete.\n\n## Qué hace\n\n- El inicio es un teléfono abierto: tocas una pieza, se enciende y muestra su dato en vivo.\n- Brújula con rumbo fijo: indica cuántos grados girar y hacia qué lado.\n- Giro, empuje y campo magnético, con sus tres ejes y los últimos 10 segundos.\n- Mapa con tu recorrido, precisión y marcas.\n- Huella, rostro o PIN: el teléfono responde y la app solo recibe un sí o un no.\n- Descargas en segundo plano, aunque la app esté cerrada.\n- Notas locales con buscador que ignora tildes y opción de deshacer.\n- Un laboratorio con cuatro tipos de provider de Riverpod funcionando a la vez.\n\n## Diseño\n\n- Las ilustraciones, la brújula y las gráficas están dibujadas con código.\n- Los permisos se explican antes de pedirlos, y solo cuando hacen falta.\n- Tema claro y oscuro, y pantallas probadas con el texto al 200 %.\n\n## Arquitectura\n\n- Código separado por funciones, con Riverpod para el estado y go_router para la navegación.\n- Drift guarda las notas y la colección; la tarea en segundo plano escribe en la misma base.\n- Los enlaces de `edqs.online/pokemons` están preparados para abrirse en la app.\n\n## Instalación\n\nDescarga el APK desde tu teléfono con Android 7 o superior y permite instalar apps de esa fuente. La app no está en Google Play, por eso Android puede mostrar un aviso. No necesitas crear una cuenta.\n\nSi instalaste la versión 0.1.0-1, desinstálala antes: cambió la firma y tus notas de prueba no se conservan. Las próximas versiones se actualizan encima.",
                problem="Tres apps de práctica separadas, con paquetes antiguos y dos bases de datos distintas.",
                solution="Una sola app con módulos independientes, una base local y un inicio que explica cada función con la pieza del teléfono que la hace posible.",
                outcome="Los tres proyectos conviven en una app, con 60 pruebas automáticas que abren cada pantalla, también con letra grande.",
                stack=["Flutter", "Dart", "Riverpod", "Drift", "SQLite", "Android", "Google Maps"],
                image_url="/projects/native-hub-portada-5.webp",
                architecture_diagram_url="",
                github_url="https://github.com/Elvis-David-Quinteros-Siles/native-hub",
                demo_url="https://storage.edqs.online/portfolio-media/apps/native-hub-0.1.0-5.apk",
                video_url="",
                featured=False,
                display_order=7,
                images=[
                    ("/projects/native-hub-piezas-5.webp", "Explorar en claro y oscuro: la pieza elegida se enciende y muestra su dato."),
                    ("/projects/native-hub-mapa-5.webp", "El mapa dibuja tu recorrido y guarda tus marcas. La caminata de la captura es simulada."),
                    ("/projects/native-hub-sensores-5.webp", "La brújula con su dial y los tres ejes del giroscopio en vivo."),
                    ("/projects/native-hub-notas-5.webp", "Notas con buscador y la más importante destacada."),
                    ("/projects/native-hub-permisos-5.webp", "Cada permiso explica para qué sirve, en claro y en oscuro."),
                    ("/projects/native-hub-laboratorio-5.webp", "El lector de huella y el laboratorio de Riverpod."),
                ],
            ),
        ]
        for data in projects:
            slug = data.pop("slug")
            images = data.pop("images", [])
            project, was_created = _upsert(Project, {"slug": slug}, data, refresh)
            created += int(was_created)
            for order, (url, caption) in enumerate(images, start=1):
                _, was_created = _upsert(
                    ProjectImage,
                    {"project": project, "display_order": order},
                    {"url": url, "caption": caption},
                    refresh,
                )
                created += int(was_created)
        return created

    # ---------------------------------------------------------- experience --
    def _seed_experience(self, refresh: bool) -> int:
        created = 0
        experiences = [
            dict(
                company="DTIC, UAGRM",
                role="Desarrollador de Software",
                location="Santa Cruz, Bolivia",
                start_date=datetime.date(2026, 1, 1),
                end_date=None,
                description=(
                    "Único responsable del inicio de sesión único (SSO) institucional y desarrollador de varios sistemas que se apoyan en él."
                ),
                achievements=[
                    "SSO institucional: diseño, desarrollo y mantenimiento de la autenticación centralizada para 5 sistemas, con 2FA y más de 900 pruebas automatizadas.",
                    "Sistema de Auxiliares de Docencia: informes con aprobación en cadena y generación de planillas, para unos 1.950 auxiliares de 18 facultades.",
                    "Certificados Digitales: emisión masiva, envío automático por correo y validación pública con QR.",
                    "Asistente de WhatsApp con IA (RAG) para consultas de estudiantes.",
                    "Servicios compartidos: carga centralizada de archivos, monitoreo y alertas.",
                    "Plantilla base y librería core para acelerar nuevos sistemas.",
                ],
                tech=["Django", "Next.js", "PostgreSQL", "Redis", "RabbitMQ", "Docker", "Nginx"],
                display_order=1,
            ),
            dict(
                company="Grupo Venado · Área de Sistemas",
                role="Pasante",
                location="Santa Cruz, Bolivia",
                start_date=datetime.date(2025, 3, 1),
                end_date=datetime.date(2025, 9, 30),
                description="Desarrollo sobre el ERP corporativo Suite Venado.",
                achievements=[
                    "Desarrollo de nuevas funcionalidades del ERP Suite Venado, mejorando la usabilidad y automatización de procesos internos.",
                    "Implementación de APIs RESTful con Django entre módulos del ERP y aplicaciones externas, con optimización de bases de datos PostgreSQL, SQL Server y MongoDB.",
                ],
                tech=["Django", "PostgreSQL", "SQL Server", "MongoDB"],
                display_order=2,
            ),
            dict(
                company="Freelance",
                role="Desarrollador Full Stack",
                location="Santa Cruz, Bolivia",
                start_date=datetime.date(2023, 1, 1),
                end_date=None,
                description="Desarrollo de aplicaciones web y móviles, mejorando funcionalidad y experiencia de usuario.",
                achievements=[
                    "APIs RESTful con Laravel, ASP.NET Core, Spring Boot y Nest.js.",
                    "Bases de datos PostgreSQL, MySQL y SQL Server con optimización de consultas, y despliegue con Docker.",
                ],
                tech=["Laravel", "ASP.NET Core", "Spring Boot", "Nest.js", "PostgreSQL", "MySQL", "SQL Server", "Docker"],
                display_order=3,
            ),
            dict(
                company="Ingeniería en Sistemas, UAGRM",
                role="Auxiliar de Cátedra",
                location="Montero, Bolivia",
                start_date=datetime.date(2023, 1, 1),
                end_date=datetime.date(2025, 12, 31),
                description=(
                    "Apoyo docente en Programación I y II (C++), Estructuras de Datos (Java, C++) y "
                    "Base de Datos II (SQL Server, Python, Pandas)."
                ),
                achievements=[
                    "Diseño de ejercicios prácticos y mentoría en proyectos de estudiantes.",
                ],
                tech=["C++", "Java", "SQL Server", "Python", "Pandas"],
                display_order=4,
            ),
        ]
        for data in experiences:
            lookup = {
                "company": data.pop("company"),
                "role": data.pop("role"),
                "start_date": data.pop("start_date"),
            }
            _, was_created = _upsert(Experience, lookup, data, refresh)
            created += int(was_created)
        return created

    # ------------------------------------------------------ certifications --
    def _seed_certifications(self, refresh: bool) -> int:
        created = 0
        # Solo certificaciones reales. Las demo originales (CKA, AWS SAA, PSM I) eran inventadas.
        certifications: list[dict] = [
            dict(
                name="Científico de Datos en Python",
                issuer="DataCamp",
                issue_date=datetime.date(2025, 11, 1),
            ),
            dict(
                name="Ingeniero de Datos en Python",
                issuer="DataCamp",
                issue_date=datetime.date(2025, 5, 1),
            ),
            dict(
                name="Scrum Foundation Professional Certificate (SFPC)",
                issuer="Certiprof",
                issue_date=datetime.date(2024, 1, 1),
            ),
        ]
        for data in certifications:
            lookup = {"name": data.pop("name"), "issuer": data.pop("issuer")}
            _, was_created = _upsert(Certification, lookup, data, refresh)
            created += int(was_created)
        return created

    # ----------------------------------------------------------- education --
    def _seed_education(self, refresh: bool) -> int:
        created = 0
        education = [
            dict(
                institution="Universidad Autónoma Gabriel René Moreno (UAGRM)",
                degree="Licenciatura",
                field="Ingeniería en Sistemas",
                start_date=datetime.date(2020, 8, 1),
                end_date=datetime.date(2025, 1, 31),
                description="Auxiliar de cátedra de 2023 a 2025 en programación, estructuras de datos y bases de datos.",
            ),
            dict(
                institution="UAGRM School of Engineering (SOE)",
                degree="Diplomado",
                field="DevSecOps Essentials",
                start_date=datetime.date(2025, 4, 1),
                end_date=datetime.date(2025, 8, 31),
                description=(
                    "Nube (Azure, AWS, GCP), IaC (Terraform, Ansible), Docker y Kubernetes, "
                    "CI/CD (GitLab, Jenkins) y DevSecOps (SAST, DAST, SCA)."
                ),
            ),
            dict(
                institution="Código Facilito · Udemy",
                degree="Cursos",
                field="Formación complementaria",
                start_date=datetime.date(2024, 1, 1),
                end_date=datetime.date(2024, 12, 31),
                description="Python y Docker profesional (Código Facilito); Java y Angular (Udemy).",
            ),
        ]
        for data in education:
            lookup = {
                "institution": data.pop("institution"),
                "degree": data.pop("degree"),
            }
            _, was_created = _upsert(Education, lookup, data, refresh)
            created += int(was_created)
        return created

    # --------------------------------------------------------------- posts --
    def _seed_posts(self, refresh: bool) -> int:
        created = 0
        now = timezone.now()
        posts = [
            dict(
                slug="formulario-contacto-cinco-servicios",
                title="Un formulario de contacto con cinco servicios detrás (y por qué no es sobreingeniería)",
                excerpt=(
                    "El recorrido real de un mensaje por este portafolio: Nginx, gateway en Go, "
                    "go-api, Django y Celery. Qué decide cada pieza y qué concesión hace."
                ),
                content=CONTACT_FLOW_POST,
                cover_url="",
                tags=["arquitectura", "go", "django", "cqrs"],
                published=True,
                published_at=datetime.datetime(2026, 12, 11, 12, 0, tzinfo=datetime.timezone.utc),
                reading_minutes=6,
            ),
            dict(
                slug="idempotencia-apis-distribuidas",
                title="Idempotencia en APIs distribuidas: más allá del retry",
                excerpt=(
                    "Reintentar es fácil; reintentar sin duplicar efectos es diseño. "
                    "Claves de idempotencia, outbox y deduplicación en la práctica."
                ),
                content=(
                    "## El problema\n\n"
                    "En cuanto una llamada atraviesa la red, el cliente ya no puede saber si "
                    "el efecto ocurrió: un timeout es indistinguible de un éxito lento. La única "
                    "respuesta robusta es reintentar, y reintentar exige **idempotencia**.\n\n"
                    "## Claves de idempotencia\n\n"
                    "```http\n"
                    "POST /api/v1/payments\n"
                    "Idempotency-Key: 7f9c2ba4-e88f-11ed-a05b-0242ac120003\n"
                    "```\n\n"
                    "El servidor persiste la clave junto con el resultado de la primera ejecución "
                    "y responde el mismo resultado ante repeticiones. Tres detalles que suelen "
                    "olvidarse:\n\n"
                    "1. La clave debe guardarse **en la misma transacción** que el efecto.\n"
                    "2. Necesita TTL y estrategia de limpieza.\n"
                    "3. Una repetición con el mismo key pero distinto payload es un `409`.\n\n"
                    "## Outbox pattern\n\n"
                    "Para efectos que cruzan servicios (publicar un evento tras confirmar un pago), "
                    "el patrón outbox garantiza atomicidad: se escribe el evento en una tabla local "
                    "dentro de la transacción y un relay lo publica después. El consumidor, a su vez, "
                    "deduplica por `event_id`.\n\n"
                    "## Conclusión\n\n"
                    "La idempotencia no es una feature: es la condición de posibilidad de los "
                    "reintentos, y los reintentos son la condición de posibilidad de operar "
                    "sistemas distribuidos con calma."
                ),
                cover_url="",
                tags=["distributed-systems", "apis", "patterns"],
                published=False,  # contenido demo: oculto hasta tener artículos propios
                published_at=now - datetime.timedelta(days=12),
                reading_minutes=8,
            ),
            dict(
                slug="saga-pattern-transacciones-distribuidas",
                title="Sagas: transacciones distribuidas sin two-phase commit",
                excerpt=(
                    "Cómo coordinar consistencia entre servicios con sagas coreografiadas "
                    "y orquestadas, y cuándo conviene cada una."
                ),
                content=(
                    "## Por qué no 2PC\n\n"
                    "El two-phase commit acopla la disponibilidad de todos los participantes: "
                    "si uno se cae con locks tomados, el resto espera. En sistemas de alta "
                    "disponibilidad eso es inaceptable; las **sagas** cambian locks por "
                    "compensaciones.\n\n"
                    "## Anatomía de una saga\n\n"
                    "Una saga es una secuencia de transacciones locales. Si el paso *n* falla, "
                    "se ejecutan las compensaciones de los pasos *n-1..1*:\n\n"
                    "```text\n"
                    "reservar_stock → cobrar_pago → generar_envio\n"
                    "     ↓ (falla cobrar_pago)\n"
                    "liberar_stock ← [compensación]\n"
                    "```\n\n"
                    "## ¿Coreografía u orquestación?\n\n"
                    "- **Coreografía**: cada servicio reacciona a eventos. Menos acoplamiento, "
                    "pero el flujo global queda implícito y cuesta razonarlo.\n"
                    "- **Orquestación**: un coordinador dirige los pasos. El flujo es explícito y "
                    "testeable; el orquestador es un punto a operar con cuidado.\n\n"
                    "Mi regla práctica: coreografía para flujos de 2-3 pasos entre dominios "
                    "cercanos; orquestación cuando hay ramificaciones, timeouts de negocio o "
                    "compensaciones complejas.\n\n"
                    "## Lecciones de producción\n\n"
                    "Toda compensación debe ser idempotente, todo paso debe tener timeout de "
                    "negocio (no solo de red) y el estado de la saga debe ser consultable: "
                    "cuando algo quede a medias —y va a pasar— operaciones necesita verlo."
                ),
                cover_url="",
                tags=["distributed-systems", "patterns", "kafka"],
                published=False,  # contenido demo: oculto hasta tener artículos propios
                published_at=now - datetime.timedelta(days=45),
                reading_minutes=10,
            ),
            dict(
                slug="observabilidad-opentelemetry-django",
                title="Observabilidad real en Django con OpenTelemetry",
                excerpt=(
                    "Logs con request_id, métricas RED y trazas distribuidas: qué "
                    "instrumentar primero para reducir el MTTR de verdad."
                ),
                content=(
                    "## Tres señales, un contexto\n\n"
                    "Logs, métricas y trazas solo son útiles si comparten contexto. El pegamento "
                    "es la propagación: `X-Request-ID` (o `traceparent` en W3C Trace Context) debe "
                    "viajar del edge al worker.\n\n"
                    "## Logs estructurados con request_id\n\n"
                    "```python\n"
                    "logger.info(\n"
                    "    \"request.completed\",\n"
                    "    extra={\"request_id\": rid, \"status\": 200, \"latency_ms\": 42.3},\n"
                    ")\n"
                    "```\n\n"
                    "Un middleware toma el header, lo deja en un `ContextVar` y el formatter JSON "
                    "lo añade a cada línea. Con eso, `grep request_id` reconstruye el viaje "
                    "completo de una petición entre servicios.\n\n"
                    "## Métricas RED primero\n\n"
                    "Antes de dashboards exóticos: **R**ate, **E**rrors, **D**uration por endpoint. "
                    "Con esas tres series y alertas sobre error rate y p99 se cubre el 80% de los "
                    "incidentes.\n\n"
                    "## Trazas donde duele\n\n"
                    "Instrumentar todo desde el día uno es ruido. Empiezo por los bordes (HTTP, "
                    "colas, DB) y profundizo solo en los spans que aparecen en incidentes. En un "
                    "equipo real esto bajó el MTTR de horas a minutos: la traza señala el servicio "
                    "culpable antes de abrir un solo log.\n\n"
                    "## Cierre\n\n"
                    "La observabilidad no es una herramienta que se instala, es una propiedad que "
                    "se diseña: contexto propagado, señales correlacionadas y hábito de mirar los "
                    "datos antes de opinar."
                ),
                cover_url="",
                tags=["observability", "django", "opentelemetry"],
                published=False,  # contenido demo: oculto hasta tener artículos propios
                published_at=now - datetime.timedelta(days=90),
                reading_minutes=9,
            ),
        ]
        for data in posts:
            slug = data.pop("slug")
            _, was_created = _upsert(Post, {"slug": slug}, data, refresh)
            created += int(was_created)
        return created

    # -------------------------------------------------------- architecture --
    def _seed_architecture(self, refresh: bool) -> int:
        created = 0
        topics = [
            dict(
                slug="clean-architecture",
                title="Clean Architecture",
                category="patterns",
                description=(
                    "## Regla de dependencia\n\n"
                    "Las dependencias apuntan hacia adentro: el dominio no conoce frameworks, "
                    "bases de datos ni transporte. Entidades y casos de uso en el centro; "
                    "controladores, ORMs y UIs en los anillos externos.\n\n"
                    "**En este portfolio**: los resolvers GraphQL son adaptadores finos que "
                    "delegan en `portfolio/services/` (casos de uso); el dominio no importa "
                    "Strawberry ni conoce HTTP."
                ),
                diagram_url="",
                display_order=1,
            ),
            dict(
                slug="ddd",
                title="Domain-Driven Design",
                category="patterns",
                description=(
                    "## Diseño guiado por el dominio\n\n"
                    "Bounded contexts con lenguaje ubicuo propio, agregados que protegen "
                    "invariantes y context mapping explícito entre equipos.\n\n"
                    "**En este portfolio**: cada tabla sin FK es su propio aggregate root; "
                    "las únicas composiciones (categoría→skill, proyecto→imagen) reflejan "
                    "invariantes reales del dominio."
                ),
                diagram_url="",
                display_order=2,
            ),
            dict(
                slug="hexagonal",
                title="Arquitectura Hexagonal (Ports & Adapters)",
                category="patterns",
                description=(
                    "## Puertos y adaptadores\n\n"
                    "El núcleo expone puertos (interfaces); los adaptadores concretos —HTTP, "
                    "colas, persistencia— se conectan por fuera. El dominio es testeable sin "
                    "infraestructura.\n\n"
                    "**En este portfolio**: `EmailNotifier` es un puerto con dos adaptadores "
                    "(log estructurado y stub SMTP); cambiar de estrategia no toca la tarea "
                    "Celery ni el dominio."
                ),
                diagram_url="",
                display_order=3,
            ),
            dict(
                slug="cqrs",
                title="CQRS",
                category="patterns",
                description=(
                    "## Separar lecturas de escrituras\n\n"
                    "Modelos distintos para comandos y consultas permiten optimizar cada lado: "
                    "el write side protege invariantes; el read side sirve consultas rápidas.\n\n"
                    "**En este sistema**: CQRS a nivel de sistema (ADR-0003) — Django es el "
                    "write side y dueño del esquema; go-api es el read side de alto "
                    "rendimiento sobre las mismas tablas."
                ),
                diagram_url="",
                display_order=4,
            ),
            dict(
                slug="event-driven",
                title="Arquitectura orientada a eventos",
                category="patterns",
                description=(
                    "## Comunicación por eventos\n\n"
                    "Los servicios publican hechos inmutables y otros reaccionan: desacopla "
                    "temporalmente, habilita escalado independiente y deja un log auditable. "
                    "Exige idempotencia, ordering explícito y diseño de esquemas de eventos.\n\n"
                    "**En este sistema**: el contacto encola `notify_contact_message` en Redis; "
                    "el worker Celery procesa con retries exponenciales sin bloquear la request."
                ),
                diagram_url="",
                display_order=5,
            ),
            dict(
                slug="kubernetes-cicd",
                title="Kubernetes y CI/CD",
                category="infra",
                description=(
                    "## Entrega continua sobre Kubernetes\n\n"
                    "Pipelines que construyen imágenes inmutables, promueven por entornos con "
                    "GitOps y despliegan con rolling updates + health probes. Infraestructura "
                    "declarativa (Terraform) y observabilidad como gate de despliegue.\n\n"
                    "**En este sistema**: contenedores non-root con healthchecks, migraciones "
                    "como paso de arranque ordenado y dependencias expresadas en el compose "
                    "(go-api espera al health de graphql-api)."
                ),
                diagram_url="",
                display_order=6,
            ),
        ]
        for data in topics:
            slug = data.pop("slug")
            _, was_created = _upsert(ArchitectureTopic, {"slug": slug}, data, refresh)
            created += int(was_created)
        return created
