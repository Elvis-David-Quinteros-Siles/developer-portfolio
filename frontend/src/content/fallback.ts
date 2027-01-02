import type {
  ArchitectureTopic,
  Certification,
  Education,
  Experience,
  Post,
  Profile,
  Project,
  SkillCategory,
} from "@/types/api";

import type { PortfolioContent } from "@/content/types";

/**
 * Contenido estático local, espejo del seed de la base de datos.
 * Si la API no responde, la web renderiza este contenido: NUNCA se ve rota.
 */

export const fallbackProfile: Profile = {
  id: "fallback-profile",
  full_name: "Elvis David Quinteros Siles",
  headline: "Ingeniero de Software · IA aplicada y Backend",
  bio: "Desarrollador con enfoque en backend e IA aplicada, responsable del inicio de sesión único (SSO) institucional de la UAGRM en producción. Especializado en Django y React/Next.js, con experiencia en seguridad de aplicaciones (2FA, tokens cifrados, control de sesiones), arquitecturas por eventos e integración de agentes de IA y modelos de lenguaje (RAG, LangChain). Despliegue con Docker; certificado en Scrum y Diplomado en DevSecOps.",
  photo_url: "/elvis-480.webp",
  cv_url: "/cv.pdf",
  github_url: "https://github.com/10ElvisDqs",
  linkedin_url: "https://www.linkedin.com/in/elvis-david-quinteros-siles-2939a6225",
  email: "dquinteros630@gmail.com",
  location: "Warnes, Santa Cruz, Bolivia",
  philosophy:
    "Creo en la arquitectura como una disciplina de decisiones explícitas: cada dependencia, cada contrato y cada trade-off debe estar escrito y ser defendible. Primero el dominio, después el framework. Software simple por fuera, riguroso por dentro, y siempre observable en producción.",
};

export const fallbackSkillCategories: SkillCategory[] = [
  {
    id: "cat-backend",
    name: "Backend",
    slug: "backend",
    display_order: 1,
    skills: [
      {
        id: "sk-django-drf-graphql",
        name: "Django (DRF, GraphQL)",
        icon: "simple-icons:django",
        level: 5,
        years: 3,
        description:
          "SSO institucional, APIs REST/GraphQL, Celery y librería core propia (SSO, permisos, auditoría)",
        display_order: 1,
      },
      {
        id: "sk-apis-rest",
        name: "APIs REST",
        icon: "lucide:network",
        level: 5,
        years: 4,
        description:
          "Integración entre módulos de ERP, sistemas institucionales y aplicaciones externas",
        display_order: 2,
      },
      {
        id: "sk-asp-net-core",
        name: "ASP.NET Core",
        icon: "simple-icons:dotnet",
        level: 3,
        years: 2,
        description: "APIs RESTful en proyectos freelance",
        display_order: 3,
      },
      {
        id: "sk-laravel",
        name: "Laravel",
        icon: "simple-icons:laravel",
        level: 3,
        years: 2,
        description: "APIs RESTful en proyectos freelance",
        display_order: 4,
      },
      {
        id: "sk-spring-boot",
        name: "Spring Boot",
        icon: "simple-icons:springboot",
        level: 3,
        years: 2,
        description: "APIs RESTful; e-commerce con pagos PayPal verificados en el backend",
        display_order: 5,
      },
      {
        id: "sk-nest-js",
        name: "Nest.js",
        icon: "simple-icons:nestjs",
        level: 3,
        years: 2,
        description: "APIs RESTful con TypeScript",
        display_order: 6,
      },
    ],
  },
  {
    id: "cat-frontend",
    name: "Frontend",
    slug: "frontend",
    display_order: 2,
    skills: [
      {
        id: "sk-react",
        name: "React",
        icon: "simple-icons:react",
        level: 4,
        years: 3,
        description: "Interfaces de los sistemas del DTIC y proyectos propios",
        display_order: 1,
      },
      {
        id: "sk-next-js",
        name: "Next.js",
        icon: "simple-icons:nextdotjs",
        level: 4,
        years: 2,
        description: "Frontend del SSO institucional y del blog full stack",
        display_order: 2,
      },
      {
        id: "sk-typescript",
        name: "TypeScript",
        icon: "simple-icons:typescript",
        level: 4,
        years: 3,
        description: "Tipado estricto en frontend y Nest.js",
        display_order: 3,
      },
      {
        id: "sk-angular",
        name: "Angular",
        icon: "simple-icons:angular",
        level: 3,
        years: 2,
        description: "Panel y tienda del e-commerce con Spring Boot",
        display_order: 4,
      },
    ],
  },
  {
    id: "cat-databases",
    name: "Bases de datos",
    slug: "databases",
    display_order: 3,
    skills: [
      {
        id: "sk-postgresql",
        name: "PostgreSQL",
        icon: "simple-icons:postgresql",
        level: 5,
        years: 4,
        description:
          "Base principal de los sistemas del DTIC; modelado y optimización de consultas",
        display_order: 1,
      },
      {
        id: "sk-sql-server",
        name: "SQL Server",
        icon: "simple-icons:microsoftsqlserver",
        level: 4,
        years: 4,
        description: "ERP Suite Venado y docencia en Base de Datos II",
        display_order: 2,
      },
      {
        id: "sk-mysql",
        name: "MySQL",
        icon: "simple-icons:mysql",
        level: 4,
        years: 3,
        description: "Proyectos freelance",
        display_order: 3,
      },
      {
        id: "sk-redis",
        name: "Redis",
        icon: "simple-icons:redis",
        level: 4,
        years: 2,
        description: "Sesiones, cache y broker de tareas",
        display_order: 4,
      },
      {
        id: "sk-mongodb",
        name: "MongoDB",
        icon: "simple-icons:mongodb",
        level: 3,
        years: 1,
        description: "Integraciones del ERP Suite Venado",
        display_order: 5,
      },
      {
        id: "sk-informix",
        name: "Informix",
        icon: "lucide:database",
        level: 2,
        years: 1,
        description: "Consultas sobre bases de datos Informix",
        display_order: 6,
      },
    ],
  },
  {
    id: "cat-devops",
    name: "DevOps / Infraestructura",
    slug: "devops",
    display_order: 4,
    skills: [
      {
        id: "sk-docker",
        name: "Docker",
        icon: "simple-icons:docker",
        level: 5,
        years: 3,
        description: "Despliegues con contenedores sin root, compose y multi-stage",
        display_order: 1,
      },
      {
        id: "sk-nginx",
        name: "Nginx",
        icon: "simple-icons:nginx",
        level: 4,
        years: 2,
        description: "Proxy inverso, TLS y publicación de servicios",
        display_order: 2,
      },
      {
        id: "sk-rabbitmq",
        name: "RabbitMQ",
        icon: "simple-icons:rabbitmq",
        level: 4,
        years: 1,
        description: "Bus de eventos compartido entre los sistemas del DTIC",
        display_order: 3,
      },
      {
        id: "sk-minio-seaweedfs",
        name: "MinIO / SeaweedFS",
        icon: "lucide:harddrive",
        level: 4,
        years: 2,
        description: "Almacenamiento de objetos con URLs prefirmadas y credenciales por sistema",
        display_order: 4,
      },
      {
        id: "sk-observabilidad",
        name: "Observabilidad",
        icon: "simple-icons:grafana",
        level: 4,
        years: 1,
        description: "Prometheus, Grafana y Loki: métricas, logs y alertas",
        display_order: 5,
      },
      {
        id: "sk-ci-cd",
        name: "CI/CD",
        icon: "simple-icons:jenkins",
        level: 3,
        years: 1.5,
        description: "Jenkins, GitLab CI y GitHub Actions",
        display_order: 6,
      },
      {
        id: "sk-kubernetes",
        name: "Kubernetes",
        icon: "simple-icons:kubernetes",
        level: 3,
        years: 1,
        description: "k3s con GitOps (Argo CD) en proyectos propios",
        display_order: 7,
      },
      {
        id: "sk-nube-azure-aws-gcp",
        name: "Nube (Azure, AWS, GCP)",
        icon: "lucide:cloud",
        level: 3,
        years: 1,
        description: "Diplomado en DevSecOps",
        display_order: 8,
      },
    ],
  },
  {
    id: "cat-ia-automatizacion",
    name: "IA y productividad",
    slug: "ia-automatizacion",
    display_order: 5,
    skills: [
      {
        id: "sk-desarrollo-asistido-por-agentes",
        name: "Desarrollo asistido por agentes",
        icon: "lucide:bot",
        level: 5,
        years: 1.5,
        description: "Claude Code en el día a día, de la especificación a las pruebas",
        display_order: 1,
      },
      {
        id: "sk-rag",
        name: "RAG",
        icon: "lucide:brain",
        level: 4,
        years: 1.5,
        description: "Chatbot institucional de WhatsApp sobre documentos de la UAGRM",
        display_order: 2,
      },
      {
        id: "sk-langchain-langgraph",
        name: "LangChain / LangGraph",
        icon: "lucide:workflow",
        level: 4,
        years: 1.5,
        description: "Agentes de IA para triage AML y recomendador con LLM",
        display_order: 3,
      },
      {
        id: "sk-llms-locales-ollama",
        name: "LLMs locales (Ollama)",
        icon: "simple-icons:ollama",
        level: 3,
        years: 1.5,
        description: "Modelos self-hosted y embeddings privados",
        display_order: 4,
      },
    ],
  },
  {
    id: "cat-seguridad-metodologias",
    name: "Seguridad / Metodologías",
    slug: "seguridad-metodologias",
    display_order: 6,
    skills: [
      {
        id: "sk-sso",
        name: "SSO",
        icon: "lucide:keyround",
        level: 5,
        years: 1,
        description: "Autenticación centralizada institucional para 5 sistemas",
        display_order: 1,
      },
      {
        id: "sk-2fa",
        name: "2FA",
        icon: "lucide:shieldcheck",
        level: 4,
        years: 1,
        description: "Autenticación de dos factores en producción",
        display_order: 2,
      },
      {
        id: "sk-jwt-jwe",
        name: "JWT / JWE",
        icon: "lucide:lock",
        level: 4,
        years: 2,
        description: "Emisión y validación de tokens en APIs",
        display_order: 3,
      },
      {
        id: "sk-devsecops-sast-dast-sca",
        name: "DevSecOps (SAST, DAST, SCA)",
        icon: "lucide:shieldcheck",
        level: 3,
        years: 1.5,
        description: "Diplomado en DevSecOps Essentials",
        display_order: 4,
      },
      {
        id: "sk-scrum",
        name: "Scrum",
        icon: "lucide:users",
        level: 4,
        years: 2,
        description: "Scrum Foundation Professional (SFPC)",
        display_order: 5,
      },
    ],
  },
];

export const fallbackProjects: Project[] = [
  {
    id: "prj-aml",
    slug: "aml-multiagent-platform",
    title: "Triage de alertas AML con agentes de IA y auditoría inmutable",
    summary:
      "Plataforma multiagente que hace el primer análisis de alertas de lavado de dinero: riesgo explicable, borradores con citas a los datos, decisión humana y una auditoría que ni el administrador puede alterar sin que se note.",
    description:
      "Plataforma multiagente para el primer análisis de alertas de lavado de dinero: riesgo explicable con reglas y un grafo Neo4j, agentes LangGraph que citan cada dato, decisión humana para todo lo dudoso, saga con compensaciones en coreografía y orquestación, y auditoría en tres capas (hash-chain, S3 Object Lock y sello RFC 3161). MLOps: gate campeón vs retador en CI, MLflow con Prompt Registry, muestra de auditoría ciega para medir el auto-descarte en producción, deriva (PSI) y alertas. Evidencia en aml.edqs.online/mlops.",
    problem:
      "Reducir la carga de revisión de alertas AML sin aumentar el riesgo: un falso negativo vale mucho más que un falso positivo, cada decisión debe poder probarse ante un auditor años después y el actor del que hay que proteger la evidencia es justamente quien tiene acceso privilegiado.",
    solution:
      "Siete microservicios hexagonales (FastAPI) coordinados por una saga con Transactional Outbox, CQRS para la bandeja y agentes LangGraph detrás de un puerto que permite cambiar de modelo. Toda falla técnica deriva el caso a investigación manual, nunca a un descarte. La auditoría encadena cada evento con SHA-256 y sella periódicamente la cabeza de todas las cadenas en almacenamiento WORM, con un sello de tiempo de una autoridad externa contra anclas retrofechadas.",
    outcome:
      "0 falsos negativos y 90,9 % de falsos positivos descartados con evidencia en 56 casos etiquetados, 0 % de alucinaciones y 100 % de robustez frente a prompt injection. 8/8 escenarios de falla en coreografía y orquestación, CI en verde y una verificación contra el sistema real que encontró y corrigió bugs que ningún test unitario veía.",
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "PostgreSQL",
      "MongoDB",
      "Elasticsearch",
      "Neo4j",
      "RabbitMQ",
      "React",
      "shadcn/ui",
      "Astro",
      "MLflow",
      "Prometheus",
      "Grafana",
      "Docker",
      "GitHub Actions",
    ],
    image_url: "/projects/aml-multiagent-platform.webp",
    architecture_diagram_url: null,
    github_url: null,
    demo_url: "https://aml.edqs.online",
    video_url: null,
    featured: true,
    display_order: 0,
    images: [],
  },
  {
    id: "prj-blog",
    slug: "blog-drf-nextjs",
    title: "Plataforma de blog full stack: Django REST + Next.js",
    summary:
      "Blog multiusuario en producción con autenticación JWT + OTP, editor enriquecido, perfiles públicos, analíticas e imágenes en MinIO.",
    description:
      "Plataforma de publicación completa desplegada en blog.edqs.online: API en Django REST Framework y frontend en Next.js 15 con Redux Toolkit, Tailwind y editor TipTap. Incluye registro con activación por correo, JWT + OTP, posts con categorías y likes, analíticas, perfiles públicos, newsletter y tareas con Celery Beat.",
    problem:
      "Construir una plataforma de contenido real, no un CRUD de ejemplo: cuentas seguras, contenido enriquecido con imágenes y métricas de uso, conviviendo en un único VPS con otros proyectos que comparten base de datos y almacenamiento.",
    solution:
      "API REST en Django servida con Uvicorn, frontend Next.js con SSR y API routes como BFF, Celery worker + beat sobre Redis y un Nginx propio que reparte frontend, API y bucket. Las imágenes se suben directo a MinIO con URLs firmadas; PostgreSQL y MinIO son compartidos con usuarios dedicados.",
    outcome:
      "En producción en blog.edqs.online y api.blog.edqs.online: seis contenedores con límites de memoria y health checks, TLS en el Nginx del host y despliegue reproducible con un solo docker compose.",
    stack: [
      "Django REST",
      "Next.js",
      "Redux",
      "Tailwind",
      "Celery",
      "Redis",
      "PostgreSQL",
      "MinIO",
      "Docker",
    ],
    image_url: "/projects/blog-drf-nextjs.webp",
    architecture_diagram_url: null,
    github_url: "https://github.com/Elvis-David-Quinteros-Siles/drf-nextjs-blog",
    demo_url: "https://blog.edqs.online",
    video_url: null,
    featured: true,
    display_order: 2,
    images: [],
  },
  {
    id: "prj-stocknova",
    slug: "stocknova-inventario",
    title: "Stocknova: inventario y ventas multiempresa (SaaS)",
    summary:
      "SaaS de inventario y ventas para negocios con varias sucursales: cada empresa aislada con sus almacenes, planes y suscripción, y facturación electrónica SIAT a través de un servicio propio.",
    description:
      "## Contexto\n\nNació como sistema de inventario para una empresa y hoy es un SaaS multiempresa en stocknova.edqs.online: una sola instalación, muchas empresas, cada una con sus sucursales, almacenes y usuarios. API REST en Laravel 11 y panel en Vue 3 + Vuetify.\n\n## Inventario y ventas\n\n- Productos con precios por tipo de cliente, imágenes e importación desde Excel.\n- Stock por almacén y sucursal, con umbrales y estado de existencias.\n- Ventas, cotizaciones, pagos parciales, compras y devoluciones.\n- Transferencias entre almacenes y conversión entre unidades de medida.\n- Kardex por producto y reportes en Excel y PDF.\n- Dashboard de KPIs y autenticación JWT con permisos granulares por módulo.\n\n## SaaS\n\n- Multiempresa: cada consulta se filtra por la empresa activa, y las pruebas comprueban que ningún dato de una empresa aparece en las respuestas de otra.\n- Planes y suscripciones con prueba gratuita, período de gracia y límites de sucursales y usuarios, configurables en la base.\n- Cobro por QR o transferencia con aprobación manual y recordatorios de vencimiento.\n- Panel de plataforma para dar de alta empresas y configuración guiada (datos, sucursal, usuarios y productos desde Excel).\n- Auditoría de acciones sensibles.\n\n## Facturación electrónica SIAT\n\nCada venta pide su factura al servicio propio siat-invoicing: emisión idempotente en cola, avisos firmados con HMAC, PDF, anulación y conciliación periódica. La integración está en staging, probada de punta a punta contra el SIN simulado del servicio; para emitir facturas reales falta que el SIN habilite sus servicios V3.",
    problem:
      "Negocios con varias sucursales que llevaban el stock en hojas de cálculo, sin trazabilidad entre almacenes ni visibilidad de ventas y pagos pendientes. Además, cada negocio nuevo necesitaba una instalación propia, y en Bolivia las ventas deben facturarse ante el SIN.",
    solution:
      "Laravel 11 con el aislamiento por empresa en los modelos (scope global y contexto de empresa), worker de colas y planificador; SPA en Vue 3; PostgreSQL 16 e imágenes y comprobantes en MinIO. La facturación se delega a un servicio propio por una red interna, detrás de un puerto (arquitectura hexagonal) que en las pruebas se reemplaza por un servicio falso. Staging en el mismo VPS y despliegues con respaldo verificado y comparación del stock antes y después de migrar.",
    outcome:
      "En producción en stocknova.edqs.online con una cuenta demo pública de solo lectura. Más de 150 pruebas automatizadas contra PostgreSQL, entre ellas una línea base del kardex que protege el cálculo de stock.",
    stack: ["Laravel", "Vue 3", "Vuetify", "PostgreSQL", "MinIO", "JWT", "Docker", "GitLab CI"],
    image_url: "/projects/stocknova-saas.webp",
    architecture_diagram_url: null,
    github_url: null,
    demo_url: "https://stocknova.edqs.online",
    video_url: null,
    featured: false,
    display_order: 7,
    images: [],
  },
  {
    id: "prj-siat",
    slug: "siat-facturacion-electronica",
    title: "SIAT Invoicing: facturación electrónica para Bolivia",
    summary:
      "Microservicio que factura ante el SIN de Bolivia con una API REST simple: los sistemas que lo usan, como Stocknova, no conocen el SOAP del SIN ni dependen de que esté disponible.",
    description:
      "## Contexto\n\nEl SIAT del SIN exige CUIS, CUFD, CUF, XML validado contra su XSD, firma digital en la modalidad electrónica y contingencias cuando el SIN cae. En vez de repetir todo eso en cada sistema, un servicio aparte lo resuelve y expone una API REST con contrato OpenAPI.\n\n## Qué hace\n\n- Empresas y puntos de venta, con obtención y renovación de CUIS y CUFD por SOAP.\n- Emisión con numeración, CUF con el algoritmo oficial y XML V3 «IVA Transparente» validado contra el XSD oficial; firma XMLDSig en la modalidad electrónica.\n- Contingencia: si el SIN cae se emite fuera de línea y, al volver, se registra el evento significativo y se envían paquetes de hasta 500 facturas.\n- Anulación y su reversión, PDF con el QR de verificación (carta o rollo de 80 mm), envío por correo y libro de ventas del mes.\n- Emisión masiva de hasta 1000 facturas por lote.\n- Webhooks por empresa firmados con HMAC, API keys con rotación, límite de peticiones y auditoría.\n- Panel de operación en Next.js 16.\n\n## Arquitectura\n\n- Hexagonal + Clean Architecture con un módulo Maven por capa: una dependencia hacia afuera no compila.\n- Spec-Driven Development: 21 features con spec, plan y tareas; el código REST y SOAP se genera de los contratos OpenAPI y WSDL.\n- Agregado Invoice con eventos de dominio, transactional outbox, sagas orquestadas para la emisión y la contingencia, y CQRS en las lecturas.\n- Observabilidad con OpenTelemetry, métricas de negocio, alertas en Alertmanager y logs en Loki.\n\n## Estado\n\nEmite de punta a punta contra un SIN simulado y ya factura las ventas de Stocknova en staging. Contra el SIN real, el envío espera a que el SIN habilite sus servicios V3, porque el XSD V2 ya no se publica; la decisión está documentada en un ADR.",
    problem:
      "Todo sistema que vende en Bolivia debe facturar ante el SIN: un SOAP con muchas reglas que no siempre está disponible. Repetir esa integración en cada sistema es caro y frágil.",
    solution:
      "Un servicio aparte, multiempresa, con una API REST idempotente. La emisión es asíncrona: se registra la solicitud, una saga habla con el SIN y el resultado llega por un webhook firmado. Si el SIN cae, se factura en contingencia y se regulariza después.",
    outcome:
      "En la prueba de carga con k6, la emisión pasó de 150 a más de 2600 facturas por minuto con un SIN que tarda 300 ms, sin perder el orden de la numeración. Stocknova lo usa en staging para facturar sus ventas.",
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Apache CXF", "OpenAPI", "Testcontainers", "ArchUnit", "Next.js", "Docker", "Kubernetes"],
    image_url: "/projects/siat-facturacion-electronica.webp",
    architecture_diagram_url: null,
    github_url: null,
    demo_url: null,
    video_url: null,
    featured: false,
    display_order: 7,
    images: [],
  },
  {
    id: "prj-chatbot",
    slug: "atenea-asistente-ia",
    title: "Atenea: asistente IA por WhatsApp con RAG",
    summary:
      "Asistente de WhatsApp para instituciones educativas que responde consultas de estudiantes con búsqueda híbrida sobre sus propios documentos y un LLM.",
    description:
      "Atenea es un asistente para estudiantes, disponible por WhatsApp, como widget web y desde un Playground en su panel de administración.",
    problem:
      "Las mismas consultas de estudiantes (trámites, horarios, becas) llegaban una y otra vez a las oficinas, y la información estaba dispersa en PDFs y documentos por facultad.",
    solution:
      "n8n actúa solo como transporte con WhatsApp; la lógica vive en un panel Django. Al indexar, los documentos se trocean y se vectorizan con Ollama (nomic-embed-text) en Qdrant, etiquetados por facultad y carrera. El LLM es intercambiable (Gemini, DeepSeek u Ollama local) y solo ve los fragmentos recuperados. Archivos en MinIO con enlaces firmados.",
    outcome:
      "Todos los canales comparten un mismo caso de uso, así que la misma pregunta obtiene la misma respuesta por WhatsApp, web o panel. Demo en chatbot.edqs.online.",
    stack: [
      "Django",
      "GraphQL",
      "React",
      "n8n",
      "Qdrant",
      "Ollama",
      "PostgreSQL",
      "Redis",
      "MinIO",
      "Docker",
    ],
    image_url: "/projects/atenea-asistente-ia.webp",
    architecture_diagram_url: null,
    github_url: null,
    demo_url: "https://chatbot.edqs.online",
    video_url: null,
    featured: false,
    display_order: 8,
    images: [],
  },
  {
    id: "prj-ecommerce",
    slug: "ecommerce-spring-boot-angular",
    title: "E-commerce: Spring Boot + Angular con PayPal",
    summary:
      "Tienda en línea con catálogo, carrito persistente, pagos con PayPal verificados en el backend y panel de administración por roles.",
    description:
      "Tienda online desplegada en tienda.edqs.online, con backend en Spring Boot 3 (Java 17, arquitectura hexagonal) y frontend en Angular 16.",
    problem:
      "Un e-commerce de ejemplo suele confiar en el monto que envía el navegador y exponer las imágenes directamente: dos agujeros que en una tienda real cuestan dinero.",
    solution:
      "Dominio, casos de uso e infraestructura separados (puertos y adaptadores) con Spring Data JPA, MapStruct y Spring Security + JJWT. Las imágenes van a un bucket privado de MinIO y el backend las sirve; Nginx sirve la SPA y hace de proxy hacia la API.",
    outcome:
      "En producción en tienda.edqs.online con PayPal sandbox, desplegado con Docker Compose y un único puerto publicado.",
    stack: ["Java", "Spring Boot", "Angular", "PostgreSQL", "MinIO", "PayPal", "JWT", "Docker"],
    image_url: "/projects/ecommerce-spring-boot-angular.webp",
    architecture_diagram_url: null,
    github_url: "https://github.com/Elvis-David-Quinteros-Siles/ecommerce-spring-boot-angular",
    demo_url: "https://tienda.edqs.online",
    video_url: null,
    featured: false,
    display_order: 9,
    images: [],
  },
  {
    id: "prj-anime",
    slug: "anime-recommender-llmops",
    title: "Anime Recommender: RAG con LLM en producción",
    summary:
      "Recomendador de anime en lenguaje natural: búsqueda semántica en ChromaDB y un LLM que elige y justifica tres títulos.",
    description:
      "Demo en vivo en anime.edqs.online: describes qué te apetece ver, en español o inglés, y recibes tres recomendaciones explicadas.",
    problem:
      "Los LLM recomiendan con soltura pero inventan títulos o sinopsis; un buscador clásico no entiende peticiones como «algo emotivo sobre música».",
    solution:
      "Pipeline RAG que limita al modelo al catálogo recuperado, empaquetado en Docker con interfaz Streamlit y manifiestos de Kubernetes.",
    outcome:
      "Disponible públicamente en anime.edqs.online detrás de Nginx, con el código abierto en GitHub.",
    stack: [
      "Python",
      "LangChain",
      "Groq",
      "ChromaDB",
      "Sentence-Transformers",
      "Streamlit",
      "Docker",
      "Kubernetes",
    ],
    image_url: "/projects/anime-recommender-llmops.webp",
    architecture_diagram_url: null,
    github_url: "https://github.com/Elvis-David-Quinteros-Siles/anime-recommender-llmops",
    demo_url: "https://anime.edqs.online",
    video_url: null,
    featured: true,
    display_order: 1,
    images: [],
  },
  {
    id: "prj-holo",
    slug: "holo-tarjetas-ar",
    title: "Holo: tarjetas de presentación en realidad aumentada",
    summary:
      "Tarjetas con QR que, al escanearlas, muestran a la persona en 3D sobre la tarjeta y responden por voz con IA, sin instalar ninguna app.",
    description:
      "Plataforma WebAR en holo.edqs.online: cada persona tiene su tarjeta y quien la escanea la ve en 3D, escucha su saludo y puede conversar con ella.",
    problem:
      "Una tarjeta de presentación en papel se olvida en un cajón: no muestra a la persona, no responde preguntas y no deja rastro de quién se interesó.",
    solution:
      "SPA React + TypeScript con un servidor Node que sirve la app y la API. La tarjeta impresa es el marcador de imagen que reconoce la cámara; la IA (Gemini por defecto) responde con voz y subtítulos, y los contactos pueden notificarse al instante vía webhook de n8n.",
    outcome:
      "Funcionando en holo.edqs.online: la demo de este portfolio se prueba escaneando el QR y apuntando a la tarjeta en pantalla.",
    stack: ["React", "TypeScript", "Three.js", "MindAR", "WebXR", "Node.js", "Gemini", "Docker"],
    image_url: "/projects/holo-tarjetas-ar.webp",
    architecture_diagram_url: null,
    github_url: null,
    demo_url: "https://holo.edqs.online/c/elvis",
    video_url: null,
    featured: true,
    display_order: 3,
    images: [],
  },
  {
    id: "prj-infra-core",
    slug: "infraestructura-core-observabilidad",
    title: "Infraestructura core: bus de eventos y observabilidad",
    summary:
      "Servicios transversales para un ecosistema de sistemas: RabbitMQ, Prometheus, Alertmanager, Loki, Alloy y Grafana con redes segmentadas.",
    description:
      "Plataforma de servicios compartidos para una organización con muchos sistemas: lo que todos necesitan y ninguno debe tener por su cuenta.",
    problem:
      "El ecosistema tenía servicios duplicados y sin monitoreo unificado.",
    solution:
      "Consolidación en un bus de eventos y una observabilidad compartidos, separados del almacenamiento por radio de impacto y con redes Docker segmentadas por propósito.",
    outcome:
      "Un contrato estable para integrar cualquier sistema (redes por nombre, no por carpeta) y visibilidad centralizada de métricas, logs y alertas.",
    stack: ["RabbitMQ", "Prometheus", "Alertmanager", "Grafana", "Loki", "Alloy", "Docker"],
    image_url: "/projects/infraestructura-core-observabilidad.webp",
    architecture_diagram_url: null,
    github_url: null,
    demo_url: null,
    video_url: null,
    featured: false,
    display_order: 11,
    images: [],
  },
  {
    id: "prj-mail",
    slug: "servidor-correo-edqs",
    title: "Servidor de correo propio para edqs.online",
    summary:
      "Correo self-hosted en producción: Postfix + Dovecot con docker-mailserver, Rspamd, SPF/DKIM/DMARC, webmail Roundcube y SMTP para todas mis aplicaciones.",
    description:
      "Servidor de correo completo para el dominio edqs.online, en el mismo VPS que el resto de proyectos. Recibe el correo del dominio, ofrece webmail y es el relay SMTP de las aplicaciones.",
    problem:
      "Blog, tienda, Stocknova y este portfolio necesitaban enviar correos (contacto, recuperación de contraseña, pedidos) desde el dominio propio sin caer en spam y sin depender de un proveedor SaaS de pago.",
    solution:
      "Mail server en contenedores con autenticación completa del dominio: SPF estricto (-all), DKIM, DMARC en quarantine y PTR configurado en el proveedor del VPS. Cada aplicación tiene su propia cuenta no-reply-<app>@edqs.online en 587, así una credencial filtrada se revoca sin tocar las demás. ClamAV desactivado a propósito para caber en 8 GB de RAM junto a ~40 contenedores.",
    outcome:
      "Correo transaccional de cuatro aplicaciones saliendo desde el dominio propio con SPF, DKIM y DMARC alineados, buzón contacto@ con webmail y copia automática a Gmail, todo con coste adicional cero.",
    stack: [
      "docker-mailserver",
      "Postfix",
      "Dovecot",
      "Rspamd",
      "Roundcube",
      "Fail2ban",
      "Let's Encrypt",
      "Docker",
    ],
    image_url: "/projects/servidor-correo-edqs.webp",
    architecture_diagram_url: null,
    github_url: null,
    demo_url: "https://mail.edqs.online",
    video_url: null,
    featured: false,
    display_order: 12,
    images: [],
  },
  {
    id: "prj-house",
    slug: "house-price-predictor-mlops",
    title: "House Price Predictor: pipeline MLOps de punta a punta",
    summary:
      "Estimación del precio de venta de una casa en King County (Seattle) con un Gradient Boosting entrenado sobre 21.000 ventas reales, servido por FastAPI y una interfaz Streamlit bilingüe con mapa.",
    description:
      "Proyecto del MLOps Bootcamp de School of Devops que llevé hasta producción y rehice con datos reales: colocas la casa en un mapa de King County (Washington), indicas superficie, terreno, dormitorios, baños, año, estado, calidad de construcción, vista y frente al agua, y obtienes un precio estimado con un rango calibrado. Interfaz en español e inglés.",
    problem:
      "El proyecto original usaba 85 casas de ejemplo y un modelo con fuga de datos (price_per_sqft, derivado del propio precio) que mostraba un R² de 0,995 inservible en inferencia; la interfaz además enseñaba una confianza, un rango y una latencia escritos a mano.",
    solution:
      "Lo rehice con 21.418 ventas reales, eliminé la fuga y elegí modelo y variables midiendo cada cambio con validación cruzada: la configuración original rendía peor que una regresión lineal, y pasar del zipcode a coordenadas en un mapa junto con la calidad de construcción subió el R² de 0,80 a 0,90. Cada dato inventado de la interfaz se sustituyó por uno medido (intervalo empírico del 90%, latencia real, métricas servidas por la API), y el entrenamiento corre en el Dockerfile multi-stage con semilla fija, así que cada build produce el mismo modelo.",
    outcome:
      "R² 0,89, MAE ≈ 67.000 $ y error típico del 12% en test (frente al 42% del baseline), desplegado con Docker Compose detrás de Nginx; la API no se expone a Internet, solo la interfaz.",
    stack: [
      "Python",
      "scikit-learn",
      "MLflow",
      "FastAPI",
      "Streamlit",
      "Prometheus",
      "Docker",
      "Kubernetes",
    ],
    image_url: "/projects/house-price-predictor-mlops.webp",
    architecture_diagram_url: null,
    github_url: "https://github.com/Elvis-David-Quinteros-Siles/house-price-predictor",
    demo_url: "https://house.edqs.online",
    video_url: null,
    featured: false,
    display_order: 10,
    images: [],
  },
  {
    id: "prj-1",
    slug: "portfolio-microservices",
    title: "Portfolio Microservices Platform",
    summary:
      "Este mismo sitio: plataforma de microservicios con Nginx, gateway propio, API REST en Go, GraphQL en Django y pipeline asíncrono con Celery.",
    description:
      "Plataforma completa que sirve este portfolio. Un edge Nginx enruta hacia una SPA React y un gateway que aplica rate limiting con Redis, request-id y CORS antes de delegar en dos backends: Go (REST, lectura) y Django (GraphQL, dueño del esquema). El contacto viaja Cliente → Nginx → Gateway → Go → Django → PostgreSQL con notificación asíncrona vía Celery.",
    problem:
      "Los portfolios estáticos no demuestran ingeniería real: sin contratos entre servicios, sin observabilidad, sin decisiones de arquitectura que defender.",
    solution:
      "Arquitectura de microservicios con contratos congelados (CONTRACTS.md), un único dueño del esquema (ADR-0003), redes Docker segmentadas (edge/internal/data), health checks en cada contenedor y logs JSON con request-id propagado extremo a extremo.",
    outcome:
      "Un sistema reproducible con `docker compose up`: 8 contenedores orquestados, seguridad por segmentación de red y una demo tangible de Clean Architecture aplicada a algo real.",
    stack: ["Go", "Django", "GraphQL", "PostgreSQL", "Redis", "Celery", "Nginx", "Docker"],
    image_url: "/projects/portfolio-microservices.webp",
    architecture_diagram_url: null,
    github_url: "https://github.com/Elvis-David-Quinteros-Siles/developer-portfolio",
    demo_url: "/",
    video_url: null,
    featured: false,
    display_order: 13,
    images: [],
  },
  {
    id: "prj-sso",
    slug: "sso-institucional-uagrm",
    title: "SSO institucional de la UAGRM",
    summary:
      "Inicio de sesión único en producción para los sistemas de la universidad: una sola cuenta con autenticación de dos factores para 5 sistemas y 3.705 usuarios registrados, respaldada por más de 900 pruebas automatizadas.",
    description:
      "## Contexto\n\nSoy el único responsable del inicio de sesión único (SSO) institucional de la DTIC de la UAGRM: lo diseñé, lo desarrollé y lo mantengo en producción. Es la puerta de entrada común de los sistemas de la universidad, que delegan en él la autenticación de sus usuarios.\n\n## Puntos clave\n\n- Una sola cuenta por persona para todos los sistemas conectados.\n- Autenticación de dos factores (2FA).\n- Más de 900 pruebas automatizadas que protegen cada cambio.\n- Despliegue en contenedores Docker detrás de Nginx.",
    problem:
      "Los sistemas de la universidad necesitaban una autenticación común: una sola cuenta por persona y los mismos controles de seguridad en todas las aplicaciones.",
    solution:
      "Un servicio de autenticación centralizado (backend Django, frontend Next.js) al que se conectan los sistemas institucionales, con 2FA y una batería de más de 900 pruebas automatizadas.",
    outcome:
      "3.705 usuarios registrados entre febrero y diciembre de 2026, con 5 sistemas institucionales conectados y 2FA; además capacité al equipo para integrar nuevos sistemas.",
    stack: ["Django", "Next.js", "TypeScript", "PostgreSQL", "Redis", "RabbitMQ", "Docker", "Nginx"],
    image_url: "/projects/sso-institucional-uagrm.webp",
    architecture_diagram_url: null,
    github_url: null,
    demo_url: null,
    video_url: "https://storage.edqs.online/portfolio-media/videos/sso-institucional.mp4",
    featured: false,
    display_order: 4,
    images: [],
  },
  {
    id: "prj-aux",
    slug: "sistema-auxiliares-docencia",
    title: "Sistema de Auxiliares de Docencia",
    summary:
      "Gestión de los auxiliares de docencia de la UAGRM: informes con aprobación en cadena y generación de planillas para unos 1.950 auxiliares de 18 facultades.",
    description:
      "## Contexto\n\nSistema de la DTIC de la UAGRM para Recursos Humanos que gestiona a los auxiliares de docencia de las 18 facultades: sus informes de ayudantía, las aprobaciones y las planillas.\n\n## Arquitectura\n\n- Backend Django 5.2 con API GraphQL (Strawberry).\n- Avisos en vivo por WebSocket con Django Channels y Redis.\n- Tareas en segundo plano con Celery.\n- Frontend React 19 con React Router, Tailwind CSS 4 y Vite, servido por nginx sin privilegios.\n- PostgreSQL, MinIO para archivos y conexión con la base Informix institucional.\n- Despliegue con Docker Compose.",
    problem:
      "Cada informe de ayudantía tiene que pasar por varias aprobaciones (docente, director de carrera, vicedecano y decano) antes de llegar a la planilla, y son cerca de 1.950 auxiliares en 18 facultades.",
    solution:
      "Un flujo de informes con aprobación en cadena por roles, avisos en vivo por WebSocket y generación de planillas en segundo plano con Celery, sobre una API GraphQL en Django y una interfaz React.",
    outcome:
      "18.355 informes digitales registrados y 14.653 aprobados (79,8 %) para unos 1.950 auxiliares de las 18 facultades: los informes impresos y las firmas presenciales quedaron atrás.",
    stack: ["Python", "Django", "GraphQL", "Celery", "React", "TypeScript", "PostgreSQL", "Redis", "MinIO", "Informix", "Docker"],
    image_url: "/projects/sistema-auxiliares-docencia.webp",
    architecture_diagram_url: null,
    github_url: null,
    demo_url: null,
    video_url: "https://storage.edqs.online/portfolio-media/videos/auxiliares-docencia.mp4",
    featured: false,
    display_order: 5,
    images: [],
  },
  {
    id: "prj-mis-metas",
    slug: "mis-metas",
    title: "Mis metas: app Android",
    summary:
      "App Android para recordar y cumplir metas diarias en unos 10 segundos, con Sol, un personaje que despierta y celebra contigo. Funciona sin internet y sincroniza varios teléfonos con un servidor propio.",
    description:
      "## Contexto\n\nUn proyecto personal de punta a punta: la app, el servidor, las pruebas y el despliegue. La especificación se escribió primero y cada función responde a un requisito.\n\n## Qué hace\n\n- Metas por día de la semana y momento del día, con foto opcional.\n- Sol, el personaje de la app: duerme al empezar el día, sube con cada meta y celebra al completarlas todas.\n- «Tu mes»: una rueda con un anillo por meta, vista por día o por meta, y los días en que se cumplió todo.\n- Rachas, calendario mes por mes y un color propio para cada meta.\n- Un botón «Mínimo» para los días difíciles: la versión corta también cuenta.\n- Un aviso por la mañana y otro por la noche, programados en el teléfono.\n- Ideas de metas con IA, opcionales: nada se guarda sin aceptarlo.\n- Tema claro y oscuro, lector de pantalla y texto al 200 %.\n\n## Diseño nuevo desde la versión 5\n\n- La bienvenida, el acceso y la pantalla Hoy se rediseñaron alrededor de Sol.\n- Al escribir el correo, Sol lo sigue con la mirada; con la contraseña se tapa los ojos, y espía si la muestras.\n- El cielo cambia con el avance del día, de la noche al sol pleno.\n- La versión 6 suma «Tu mes», inspirada en un calendario circular de papel, y una barra para pasar de una pantalla a otra.\n- La versión 7 lleva el diseño a todas las pantallas: el cielo cambia con el momento de cada meta y los avisos son pequeños paisajes.\n- La versión 8 estrena icono propio: Sol asomado en el horizonte de la pantalla de inicio.\n- La versión 9 permite recuperar la contraseña con un código de 6 cifras que llega por correo.\n- La versión 10 cuida los días difíciles: descansar o decir «Hoy no puedo» no rompe la racha. Cada meta tiene su calendario, su mejor racha y su porcentaje del mes.\n- La versión 11 hace crecer una planta con cada día cumplido, de semilla a gran árbol, y nunca se marchita. Suma logros a los 7, 30 y 100 días, premios que escribe cada persona y retos de 21 o 30 días.\n- La versión 12 cuenta cantidades, como 8 vasos de agua, y minutos, con un temporizador a pantalla completa, sonido de lluvia o mar y un aviso al terminar aunque la app esté cerrada. También permite destacar metas importantes y muestra una frase cada día.\n- La versión 13 deja conversar con Sol, que propone metas y cambios; resume tu semana y ordena tu día según el tiempo que tengas. Usa IA solo si la aceptas, y nada se guarda sin tu permiso. Sin internet, la app tiene sus propias alternativas.\n- La versión 14 ordena las metas por áreas, como Salud o Familia, con buscador y filtros. Una meta se puede pausar sin perder la racha.\n- La versión 15 admite otros ritmos: metas de varias veces por semana, hábitos para dejar y subir poco a poco, siempre con tu permiso.\n- La versión 16 divide algo grande en pasos, suma tareas sueltas y fechas especiales, y deja preparar qué va primero mañana.\n- La versión 17 permite cerrar el día con un ánimo y una nota, muestra a qué hora cumples más cada meta y ofrece una revisión del mes.\n- La versión 18 guarda recuerdos: cartas que no se abren hasta su fecha, lo que lograste y un resumen de tu año. Nada de esto, ni tus notas ni tus planes, se envía a la IA.\n- Está dibujado y animado con código, sin videos ni librerías extra. Descansa a los 30 segundos para cuidar la batería y respeta la opción de quitar animaciones.\n\n## Arquitectura\n\n- App Flutter con BLoC y base local Drift: todo se guarda primero en el teléfono.\n- Servidor Spring Boot hexagonal con GraphQL y PostgreSQL; las reglas de dependencias se prueban con ArchUnit.\n- Sincronización con operaciones idempotentes y resolución de conflictos.\n- Fotos privadas: se convierten y se guardan sin metadatos ni ubicación.\n- CI/CD con GitHub Actions, imagen en Docker Hub y despliegue detrás de Nginx.\n\n## Instalación\n\nDescarga el APK en un Android 8 o superior y permite instalar apps de esa fuente. Si ya tienes la versión 3 o una posterior, se actualiza encima y conserva tus metas. Si tenías la 1 o 2, desinstálala antes: cambió la firma. La app todavía no está en Google Play, por eso Android puede mostrar un aviso.\n\nPara usarla, toca «Continuar con Google»: la primera vez se crea tu cuenta. Por ahora no se pueden crear cuentas con correo y contraseña.\n\nSi solo quieres mirar, toca «Iniciar sesión» y entra con la cuenta de demostración:\n\n- Correo: `demo@edqs.online`\n- Contraseña: `mismetas-demo`\n\nLa comparten todos los visitantes: no escribas nada personal. No admite fotos y sus datos se restauran cada madrugada.\n\n[Política de privacidad](https://edqs.online/projects/mis-metas/privacidad)",
    problem:
      "Las apps de hábitos piden demasiado: muchas pantallas, dependencia de internet y mensajes que castigan el día que se falla.",
    solution:
      "Una pantalla principal donde se marca con un toque, que funciona sin conexión y propone una versión corta de la meta cuando un día costó.",
    outcome:
      "App y servidor funcionando, con más de 1000 pruebas automáticas de la app y pruebas de sincronización entre dos teléfonos en cada cambio.",
    stack: ["Flutter", "Dart", "Spring Boot", "Java", "GraphQL", "PostgreSQL", "Docker", "GitHub Actions"],
    image_url: "/projects/mis-metas-portada-6.webp",
    architecture_diagram_url: null,
    github_url: "https://github.com/Elvis-David-Quinteros-Siles/mis-metas",
    demo_url: "https://storage.edqs.online/portfolio-media/apps/mis-metas-0.3.4-18.apk",
    video_url: null,
    featured: false,
    display_order: 6,
    images: [
      {
        id: "img-mis-metas-mes-6",
        url: "/projects/mis-metas-mes-6.webp",
        caption: "Tu mes: un anillo por meta, por mes completo o día por día.",
        display_order: 1,
      },
      {
        id: "img-mis-metas-hoy-6",
        url: "/projects/mis-metas-hoy-6.webp",
        caption: "Hoy: Sol despierta con la primera meta y celebra al completarlas todas.",
        display_order: 2,
      },
      {
        id: "img-mis-metas-metas-10",
        url: "/projects/mis-metas-metas-10.webp",
        caption: "El calendario de una meta y un día de descanso, con Sol dormido.",
        display_order: 3,
      },
      {
        id: "img-mis-metas-planta-11",
        url: "/projects/mis-metas-planta-11.webp",
        caption: "Tu planta crece con cada día cumplido, y un logro con su premio.",
        display_order: 4,
      },
      {
        id: "img-mis-metas-tiempo-12",
        url: "/projects/mis-metas-tiempo-12.webp",
        caption: "Metas con cantidad y el temporizador, con Sol acompañando.",
        display_order: 5,
      },
      {
        id: "img-mis-metas-noche-6",
        url: "/projects/mis-metas-noche-6.webp",
        caption: "Hoy y Tu mes en el tema oscuro.",
        display_order: 6,
      },
      {
        id: "img-mis-metas-animos",
        url: "/projects/mis-metas-animos.webp",
        caption: "Sol dormido, despierto, saludando, sin mirar, espiando y de fiesta.",
        display_order: 7,
      },
      {
        id: "img-mis-metas-sol-13",
        url: "/projects/mis-metas-sol-13.webp",
        caption: "Conversar con Sol y el orden propuesto para el día.",
        display_order: 8,
      },
      {
        id: "img-mis-metas-areas-14",
        url: "/projects/mis-metas-areas-14.webp",
        caption: "Las metas por área, con buscador, y las metas grandes con su avance.",
        display_order: 9,
      },
      {
        id: "img-mis-metas-planes-16",
        url: "/projects/mis-metas-planes-16.webp",
        caption: "Una meta grande paso a paso y lo primero de mañana.",
        display_order: 10,
      },
      {
        id: "img-mis-metas-notas-17",
        url: "/projects/mis-metas-notas-17.webp",
        caption: "Cerrar el día con un ánimo y una nota, y la revisión del mes.",
        display_order: 11,
      },
      {
        id: "img-mis-metas-recuerdos-18",
        url: "/projects/mis-metas-recuerdos-18.webp",
        caption: "Cartas para abrir más adelante y el resumen del año.",
        display_order: 12,
      },
    ],
  },
  {
    id: "prj-native-hub",
    slug: "native-hub",
    title: "Native Hub: app Android",
    summary:
      "App Android que muestra el teléfono por dentro: tocas una pieza y la ves trabajar. Reúne brújula, sensores de movimiento, mapa, huella, tareas en segundo plano y notas locales.",
    description:
      "## Contexto\n\nNative Hub une tres proyectos de práctica con Flutter en una sola app, con una única base de datos y las versiones actuales de cada paquete.\n\n## Qué hace\n\n- El inicio es un teléfono abierto: tocas una pieza, se enciende y muestra su dato en vivo.\n- Brújula con rumbo fijo: indica cuántos grados girar y hacia qué lado.\n- Giro, empuje y campo magnético, con sus tres ejes y los últimos 10 segundos.\n- Mapa con tu recorrido, precisión y marcas.\n- Huella, rostro o PIN: el teléfono responde y la app solo recibe un sí o un no.\n- Descargas en segundo plano, aunque la app esté cerrada.\n- Notas locales con buscador que ignora tildes y opción de deshacer.\n- Un laboratorio con cuatro tipos de provider de Riverpod funcionando a la vez.\n\n## Diseño\n\n- Las ilustraciones, la brújula y las gráficas están dibujadas con código.\n- Los permisos se explican antes de pedirlos, y solo cuando hacen falta.\n- Tema claro y oscuro, y pantallas probadas con el texto al 200 %.\n\n## Arquitectura\n\n- Código separado por funciones, con Riverpod para el estado y go_router para la navegación.\n- Drift guarda las notas y la colección; la tarea en segundo plano escribe en la misma base.\n- Los enlaces de `edqs.online/pokemons` están preparados para abrirse en la app.\n\n## Instalación\n\nDescarga el APK desde tu teléfono con Android 7 o superior y permite instalar apps de esa fuente. La app no está en Google Play, por eso Android puede mostrar un aviso. No necesitas crear una cuenta.\n\nSi instalaste la versión 0.1.0-1, desinstálala antes: cambió la firma y tus notas de prueba no se conservan. Las próximas versiones se actualizan encima.",
    problem:
      "Tres apps de práctica separadas, con paquetes antiguos y dos bases de datos distintas.",
    solution:
      "Una sola app con módulos independientes, una base local y un inicio que explica cada función con la pieza del teléfono que la hace posible.",
    outcome:
      "Los tres proyectos conviven en una app, con 60 pruebas automáticas que abren cada pantalla, también con letra grande.",
    stack: ["Flutter", "Dart", "Riverpod", "Drift", "SQLite", "Android", "Google Maps"],
    image_url: "/projects/native-hub-portada-5.webp",
    architecture_diagram_url: null,
    github_url: "https://github.com/Elvis-David-Quinteros-Siles/native-hub",
    demo_url: "https://storage.edqs.online/portfolio-media/apps/native-hub-0.1.0-5.apk",
    video_url: null,
    featured: false,
    display_order: 7,
    images: [
      {
        id: "img-native-hub-piezas",
        url: "/projects/native-hub-piezas-5.webp",
        caption: "Explorar en claro y oscuro: la pieza elegida se enciende y muestra su dato.",
        display_order: 1,
      },
      {
        id: "img-native-hub-mapa",
        url: "/projects/native-hub-mapa-5.webp",
        caption: "El mapa dibuja tu recorrido y guarda tus marcas. La caminata de la captura es simulada.",
        display_order: 2,
      },
      {
        id: "img-native-hub-sensores",
        url: "/projects/native-hub-sensores-5.webp",
        caption: "La brújula con su dial y los tres ejes del giroscopio en vivo.",
        display_order: 3,
      },
      {
        id: "img-native-hub-notas",
        url: "/projects/native-hub-notas-5.webp",
        caption: "Notas con buscador y la más importante destacada.",
        display_order: 4,
      },
      {
        id: "img-native-hub-permisos",
        url: "/projects/native-hub-permisos-5.webp",
        caption: "Cada permiso explica para qué sirve, en claro y en oscuro.",
        display_order: 5,
      },
      {
        id: "img-native-hub-laboratorio",
        url: "/projects/native-hub-laboratorio-5.webp",
        caption: "El lector de huella y el laboratorio de Riverpod.",
        display_order: 6,
      },
    ],
  },
];

export const fallbackExperience: Experience[] = [
  {
    id: "exp-1",
    company: "DTIC, UAGRM",
    role: "Desarrollador de Software",
    location: "Santa Cruz, Bolivia",
    start_date: "2026-01-01",
    end_date: null,
    description:
      "Único responsable del inicio de sesión único (SSO) institucional y desarrollador de varios sistemas que se apoyan en él.",
    achievements: [
      "SSO institucional: diseño, desarrollo y mantenimiento de la autenticación centralizada para 5 sistemas, con 2FA y más de 900 pruebas automatizadas.",
      "Sistema de Auxiliares de Docencia: informes con aprobación en cadena y generación de planillas, para unos 1.950 auxiliares de 18 facultades.",
      "Certificados Digitales: emisión masiva, envío automático por correo y validación pública con QR.",
      "Asistente de WhatsApp con IA (RAG) para consultas de estudiantes.",
      "Servicios compartidos: carga centralizada de archivos, monitoreo y alertas.",
      "Plantilla base y librería core para acelerar nuevos sistemas.",
    ],
    tech: [
      "Django",
      "Next.js",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "Docker",
      "Nginx",
    ],
    display_order: 1,
  },
  {
    id: "exp-2",
    company: "Freelance",
    role: "Desarrollador Full Stack",
    location: "Santa Cruz, Bolivia",
    start_date: "2023-01-01",
    end_date: null,
    description:
      "Desarrollo de aplicaciones web y móviles, mejorando funcionalidad y experiencia de usuario.",
    achievements: [
      "APIs RESTful con Laravel, ASP.NET Core, Spring Boot y Nest.js.",
      "Bases de datos PostgreSQL, MySQL y SQL Server con optimización de consultas, y despliegue con Docker.",
    ],
    tech: [
      "Laravel",
      "ASP.NET Core",
      "Spring Boot",
      "Nest.js",
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "Docker",
    ],
    display_order: 3,
  },
  {
    id: "exp-3",
    company: "Grupo Venado · Área de Sistemas",
    role: "Pasante",
    location: "Santa Cruz, Bolivia",
    start_date: "2025-03-01",
    end_date: "2025-09-30",
    description: "Desarrollo sobre el ERP corporativo Suite Venado.",
    achievements: [
      "Desarrollo de nuevas funcionalidades del ERP Suite Venado, mejorando la usabilidad y automatización de procesos internos.",
      "Implementación de APIs RESTful con Django entre módulos del ERP y aplicaciones externas, con optimización de bases de datos PostgreSQL, SQL Server y MongoDB.",
    ],
    tech: ["Django", "PostgreSQL", "SQL Server", "MongoDB"],
    display_order: 2,
  },
  {
    id: "exp-4",
    company: "Ingeniería en Sistemas, UAGRM",
    role: "Auxiliar de Cátedra",
    location: "Montero, Bolivia",
    start_date: "2023-01-01",
    end_date: "2025-12-31",
    description:
      "Apoyo docente en Programación I y II (C++), Estructuras de Datos (Java, C++) y Base de Datos II (SQL Server, Python, Pandas).",
    achievements: ["Diseño de ejercicios prácticos y mentoría en proyectos de estudiantes."],
    tech: ["C++", "Java", "SQL Server", "Python", "Pandas"],
    display_order: 4,
  },
];

// Solo certificaciones reales (las del contenido demo eran inventadas). Vacío = sección oculta.
export const fallbackCertifications: Certification[] = [
  {
    id: "cert-1",
    name: "Científico de Datos en Python",
    issuer: "DataCamp",
    issue_date: "2025-11-01",
    expires_at: null,
    credential_id: "",
    credential_url: null,
    badge_url: null,
  },
  {
    id: "cert-2",
    name: "Ingeniero de Datos en Python",
    issuer: "DataCamp",
    issue_date: "2025-05-01",
    expires_at: null,
    credential_id: "",
    credential_url: null,
    badge_url: null,
  },
  {
    id: "cert-3",
    name: "Scrum Foundation Professional Certificate (SFPC)",
    issuer: "Certiprof",
    issue_date: "2024-01-01",
    expires_at: null,
    credential_id: "",
    credential_url: null,
    badge_url: null,
  },
];

export const fallbackEducation: Education[] = [
  {
    id: "edu-1",
    institution: "UAGRM School of Engineering (SOE)",
    degree: "Diplomado",
    field: "DevSecOps Essentials",
    start_date: "2025-04-01",
    end_date: "2025-08-31",
    description:
      "Nube (Azure, AWS, GCP), IaC (Terraform, Ansible), Docker y Kubernetes, CI/CD (GitLab, Jenkins) y DevSecOps (SAST, DAST, SCA).",
  },
  {
    id: "edu-2",
    institution: "Universidad Autónoma Gabriel René Moreno (UAGRM)",
    degree: "Licenciatura",
    field: "Ingeniería en Sistemas",
    start_date: "2020-08-01",
    end_date: "2025-01-31",
    description:
      "Auxiliar de cátedra de 2023 a 2025 en programación, estructuras de datos y bases de datos.",
  },
  {
    id: "edu-3",
    institution: "Código Facilito · Udemy",
    degree: "Cursos",
    field: "Formación complementaria",
    start_date: "2024-01-01",
    end_date: "2024-12-31",
    description: "Python y Docker profesional (Código Facilito); Java y Angular (Udemy).",
  },
];

export const fallbackArchitectureTopics: ArchitectureTopic[] = [
  {
    id: "arch-1",
    slug: "clean-architecture",
    title: "Clean Architecture",
    category: "patterns",
    description:
      "Dependencias apuntando hacia el dominio: el negocio no conoce frameworks, bases de datos ni transporte. Cambiar Postgres o HTTP es un detalle, no una crisis.",
    diagram_url: null,
    display_order: 1,
  },
  {
    id: "arch-2",
    slug: "ddd",
    title: "Domain-Driven Design",
    category: "patterns",
    description:
      "Bounded contexts con lenguaje ubicuo, agregados que protegen invariantes y un único escritor por tabla (ADR-0003) para que la consistencia sea razonable.",
    diagram_url: null,
    display_order: 2,
  },
  {
    id: "arch-3",
    slug: "hexagonal",
    title: "Hexagonal (Ports & Adapters)",
    category: "patterns",
    description:
      "El dominio expone puertos; HTTP, Postgres o Redis son adaptadores intercambiables. Testear el core no requiere levantar infraestructura.",
    diagram_url: null,
    display_order: 3,
  },
  {
    id: "arch-4",
    slug: "cqrs",
    title: "CQRS",
    category: "patterns",
    description:
      "Lecturas y escrituras con modelos separados: Go sirve queries optimizadas de solo lectura; Django es el único que muta el esquema. Este portfolio lo aplica literalmente.",
    diagram_url: null,
    display_order: 4,
  },
  {
    id: "arch-5",
    slug: "event-driven",
    title: "Event-Driven",
    category: "patterns",
    description:
      "Comunicación asíncrona con outbox pattern, consumidores idempotentes y colas (Redis/RabbitMQ). El contacto de este sitio encola su notificación en Celery.",
    diagram_url: null,
    display_order: 5,
  },
  {
    id: "arch-6",
    slug: "microservices",
    title: "Microservicios",
    category: "patterns",
    description:
      "Servicios pequeños con contratos congelados (CONTRACTS.md), gateway con rate limiting y redes segmentadas: edge, internal y data.",
    diagram_url: null,
    display_order: 6,
  },
  {
    id: "arch-7",
    slug: "docker",
    title: "Docker",
    category: "infra",
    description:
      "Imágenes multi-stage mínimas (distroless/alpine), usuarios sin privilegios, healthchecks y compose multi-red como entorno reproducible.",
    diagram_url: null,
    display_order: 7,
  },
  {
    id: "arch-8",
    slug: "kubernetes",
    title: "Kubernetes",
    category: "infra",
    description:
      "Deployments declarativos, probes de liveness/readiness, HPA y GitOps con ArgoCD: el cluster converge al estado declarado en Git.",
    diagram_url: null,
    display_order: 8,
  },
  {
    id: "arch-9",
    slug: "cicd",
    title: "CI/CD",
    category: "infra",
    description:
      "Pipelines con quality gates: lint, tests, análisis estático, build de imagen y despliegue continuo. Si el pipeline no pasa, no existe.",
    diagram_url: null,
    display_order: 9,
  },
  {
    id: "arch-10",
    slug: "observability",
    title: "Observabilidad",
    category: "observability",
    description:
      "Logs JSON estructurados, métricas RED y request-id propagado de Nginx a Postgres. No se opera lo que no se puede observar.",
    diagram_url: null,
    display_order: 10,
  },
];

// Los artículos demo se ocultaron: vuelven a esta lista cuando haya artículos propios.
export const fallbackPosts: Post[] = [];

/** Todo el contenido en español, agrupado (lo consume content/index.ts). */
export const fallbackContent: PortfolioContent = {
  profile: fallbackProfile,
  projects: fallbackProjects,
  skills: fallbackSkillCategories,
  experience: fallbackExperience,
  architecture: fallbackArchitectureTopics,
  certifications: fallbackCertifications,
  education: fallbackEducation,
  posts: fallbackPosts,
};
