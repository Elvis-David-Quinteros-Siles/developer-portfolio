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

/**
 * Contenido estático local, espejo del seed de la base de datos.
 * Si la API no responde, la web renderiza este contenido: NUNCA se ve rota.
 */

export const fallbackProfile: Profile = {
  id: "fallback-profile",
  full_name: "Elvis Quinteros",
  headline: "Backend Engineer · Software Architect · DevOps",
  bio: "Ingeniero de software enfocado en sistemas backend distribuidos, arquitectura limpia y plataformas cloud-native. Diseño y construyo servicios en Go y Python que escalan, se observan y se despliegan solos. Me obsesiona la calidad: contratos claros, tests que dan confianza y pipelines que no mienten.",
  photo_url: null,
  cv_url: "/cv.pdf",
  github_url: "https://github.com/10ElvisDqs",
  linkedin_url: "https://www.linkedin.com/in/elvis-david-quinteros-siles-2939a6225",
  email: "dquinteros630@gmail.com",
  location: "La Paz, Bolivia",
  philosophy:
    "El software bien diseñado es el que se puede cambiar con confianza. La arquitectura no es un diagrama: es la suma de decisiones que hacen que el próximo cambio sea barato. Automatiza lo repetitivo, mide lo importante y deja el código mejor de lo que lo encontraste.",
};

export const fallbackSkillCategories: SkillCategory[] = [
  {
    id: "cat-backend",
    name: "Backend",
    slug: "backend",
    display_order: 1,
    skills: [
      {
        id: "sk-go",
        name: "Go",
        icon: "simple-icons:go",
        level: 5,
        years: 5,
        description: "APIs REST de alto rendimiento, concurrencia con goroutines, gRPC y workers.",
        display_order: 1,
      },
      {
        id: "sk-python",
        name: "Python / Django",
        icon: "simple-icons:django",
        level: 5,
        years: 7,
        description: "Django + DRF/Graphene, Celery, tareas asíncronas y modelado de dominio.",
        display_order: 2,
      },
      {
        id: "sk-node",
        name: "Node.js",
        icon: "simple-icons:nodedotjs",
        level: 4,
        years: 5,
        description: "Servicios HTTP y tooling; TypeScript end-to-end.",
        display_order: 3,
      },
      {
        id: "sk-graphql",
        name: "GraphQL",
        icon: "simple-icons:graphql",
        level: 4,
        years: 4,
        description: "Esquemas, DataLoader, paginación cursor y federación básica.",
        display_order: 4,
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
        years: 5,
        description: "SPAs con React 19, TanStack Query, estados globales ligeros.",
        display_order: 1,
      },
      {
        id: "sk-ts",
        name: "TypeScript",
        icon: "simple-icons:typescript",
        level: 4,
        years: 5,
        description: "Tipado estricto, genéricos y contratos compartidos con el backend.",
        display_order: 2,
      },
      {
        id: "sk-tailwind",
        name: "TailwindCSS",
        icon: "simple-icons:tailwindcss",
        level: 4,
        years: 3,
        description: "Design systems utilitarios con tokens CSS.",
        display_order: 3,
      },
    ],
  },
  {
    id: "cat-db",
    name: "Bases de datos",
    slug: "databases",
    display_order: 3,
    skills: [
      {
        id: "sk-postgres",
        name: "PostgreSQL",
        icon: "simple-icons:postgresql",
        level: 5,
        years: 7,
        description: "Modelado, índices parciales, particionado, tuning de queries y CDC.",
        display_order: 1,
      },
      {
        id: "sk-redis",
        name: "Redis",
        icon: "simple-icons:redis",
        level: 4,
        years: 5,
        description: "Cache, rate limiting, colas y pub/sub.",
        display_order: 2,
      },
      {
        id: "sk-mongo",
        name: "MongoDB",
        icon: "simple-icons:mongodb",
        level: 3,
        years: 3,
        description: "Documentos, agregaciones y réplicas.",
        display_order: 3,
      },
    ],
  },
  {
    id: "cat-cloud",
    name: "Cloud",
    slug: "cloud",
    display_order: 4,
    skills: [
      {
        id: "sk-aws",
        name: "AWS",
        icon: "simple-icons:amazonwebservices",
        level: 4,
        years: 4,
        description: "ECS/EKS, RDS, S3, CloudFront, IAM y redes VPC.",
        display_order: 1,
      },
      {
        id: "sk-gcp",
        name: "Google Cloud",
        icon: "simple-icons:googlecloud",
        level: 3,
        years: 2,
        description: "Cloud Run, GKE y Pub/Sub.",
        display_order: 2,
      },
      {
        id: "sk-terraform",
        name: "Terraform",
        icon: "simple-icons:terraform",
        level: 4,
        years: 3,
        description: "Infraestructura como código, módulos reutilizables y workspaces.",
        display_order: 3,
      },
    ],
  },
  {
    id: "cat-devops",
    name: "DevOps",
    slug: "devops",
    display_order: 5,
    skills: [
      {
        id: "sk-docker",
        name: "Docker",
        icon: "simple-icons:docker",
        level: 5,
        years: 6,
        description: "Imágenes multi-stage mínimas, compose multi-red y hardening.",
        display_order: 1,
      },
      {
        id: "sk-k8s",
        name: "Kubernetes",
        icon: "simple-icons:kubernetes",
        level: 4,
        years: 4,
        description: "Deployments, HPA, operators, Helm y GitOps con ArgoCD.",
        display_order: 2,
      },
      {
        id: "sk-cicd",
        name: "CI/CD",
        icon: "simple-icons:githubactions",
        level: 5,
        years: 5,
        description: "GitHub Actions, pipelines con quality gates y despliegue continuo.",
        display_order: 3,
      },
      {
        id: "sk-observability",
        name: "Observabilidad",
        icon: "simple-icons:grafana",
        level: 4,
        years: 4,
        description: "Prometheus, Grafana, Loki y OpenTelemetry (trazas distribuidas).",
        display_order: 4,
      },
    ],
  },
  {
    id: "cat-arch",
    name: "Arquitectura",
    slug: "architecture",
    display_order: 6,
    skills: [
      {
        id: "sk-clean",
        name: "Clean Architecture",
        icon: "lucide:layers",
        level: 5,
        years: 5,
        description: "Dominios aislados de frameworks; dependencias apuntando hacia adentro.",
        display_order: 1,
      },
      {
        id: "sk-ddd",
        name: "DDD",
        icon: "lucide:shapes",
        level: 4,
        years: 4,
        description: "Bounded contexts, agregados y lenguaje ubicuo.",
        display_order: 2,
      },
      {
        id: "sk-events",
        name: "Event-Driven",
        icon: "lucide:radio",
        level: 4,
        years: 4,
        description: "Colas, outbox pattern, idempotencia y consistencia eventual.",
        display_order: 3,
      },
      {
        id: "sk-micro",
        name: "Microservicios",
        icon: "lucide:boxes",
        level: 4,
        years: 4,
        description: "Contratos entre servicios, API gateways y resiliencia.",
        display_order: 4,
      },
    ],
  },
  {
    id: "cat-ia",
    name: "IA & Automatización",
    slug: "ia-automatizacion",
    display_order: 7,
    skills: [
      {
        id: "sk-ia",
        name: "IA Generativa / LLMs",
        icon: "lucide:brain",
        level: 4,
        years: 2,
        description: "Integración de LLMs (Claude, GPT), prompt engineering y RAG.",
        display_order: 1,
      },
      {
        id: "sk-automation",
        name: "Automatización",
        icon: "lucide:workflow",
        level: 4,
        years: 4,
        description: "Automatización de procesos y flujos de trabajo end-to-end.",
        display_order: 2,
      },
      {
        id: "sk-n8n",
        name: "n8n",
        icon: "simple-icons:n8n",
        level: 4,
        years: 2,
        description: "Workflows automatizados, integraciones API y agentes IA.",
        display_order: 3,
      },
      {
        id: "sk-ollama",
        name: "Ollama",
        icon: "simple-icons:ollama",
        level: 3,
        years: 1,
        description: "LLMs locales self-hosted, embeddings y despliegues privados.",
        display_order: 4,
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
    stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "MongoDB", "Elasticsearch", "Neo4j", "RabbitMQ", "React", "shadcn/ui", "Astro", "MLflow", "Prometheus", "Grafana", "Docker", "GitHub Actions"],
    image_url: null,
    architecture_diagram_url: null,
    github_url: null,
    demo_url: "https://aml.edqs.online",
    video_url: null,
    featured: true,
    display_order: -1,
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
    stack: ["Django REST", "Next.js", "Redux", "Tailwind", "Celery", "Redis", "PostgreSQL", "MinIO", "Docker"],
    image_url: null,
    architecture_diagram_url: null,
    github_url: "https://github.com/Elvis-David-Quinteros-Siles/drf-nextjs-blog",
    demo_url: "https://blog.edqs.online",
    video_url: null,
    featured: true,
    display_order: 0,
    images: [],
  },
  {
    id: "prj-stocknova",
    slug: "stocknova-inventario",
    title: "Stocknova: inventario y ventas multi-almacén",
    summary:
      "Sistema de inventario en producción para negocios con varias sucursales: stock por almacén, ventas, compras, transferencias y kardex.",
    description:
      "Sistema de gestión de inventario y ventas desplegado en stocknova.edqs.online, con una API REST en Laravel 11 y un panel en Vue 3 + Vuetify.",
    problem:
      "Negocios con varias sucursales que llevaban el stock en hojas de cálculo: sin trazabilidad de movimientos entre almacenes ni visibilidad de ventas y pagos pendientes.",
    solution:
      "API REST en Laravel 11 (php-fpm) con worker de colas, SPA en Vue 3, PostgreSQL 16 en red dedicada e imágenes en MinIO compatible con S3. Nginx reparte SPA, API y almacenamiento; CI en GitLab.",
    outcome:
      "En producción en stocknova.edqs.online con una cuenta demo pública de solo lectura: la API bloquea cualquier escritura de ese rol.",
    stack: ["Laravel", "Vue 3", "Vuetify", "PostgreSQL", "MinIO", "JWT", "Docker", "GitLab CI"],
    image_url: null,
    architecture_diagram_url: null,
    github_url: null,
    demo_url: "https://stocknova.edqs.online",
    video_url: null,
    featured: true,
    display_order: 1,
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
    stack: ["Django", "GraphQL", "React", "n8n", "Qdrant", "Ollama", "PostgreSQL", "Redis", "MinIO", "Docker"],
    image_url: null,
    architecture_diagram_url: null,
    github_url: null,
    demo_url: "https://chatbot.edqs.online",
    video_url: null,
    featured: true,
    display_order: 2,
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
    image_url: null,
    architecture_diagram_url: null,
    github_url: "https://github.com/Elvis-David-Quinteros-Siles/ecommerce-spring-boot-angular",
    demo_url: "https://tienda.edqs.online",
    video_url: null,
    featured: true,
    display_order: 3,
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
    stack: ["Python", "LangChain", "Groq", "ChromaDB", "Sentence-Transformers", "Streamlit", "Docker", "Kubernetes"],
    image_url: null,
    architecture_diagram_url: null,
    github_url: "https://github.com/Elvis-David-Quinteros-Siles/anime-recommender-llmops",
    demo_url: "https://anime.edqs.online",
    video_url: null,
    featured: false,
    display_order: 4,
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
    image_url: null,
    architecture_diagram_url: null,
    github_url: null,
    demo_url: "https://holo.edqs.online/c/elvis",
    video_url: null,
    featured: false,
    display_order: 5,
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
      "El ecosistema tenía dos brokers RabbitMQ y cuatro MinIO independientes: cada duplicado sumaba credenciales, respaldos sin definir y puntos de falla sin monitoreo.",
    solution:
      "Consolidación en un bus y una observabilidad compartidos, separados del almacenamiento por radio de impacto. Seis redes Docker con nombre explícito y propósito de seguridad concreto: los datasources quedan en redes internas y solo Grafana y Alertmanager tienen salida a internet.",
    outcome:
      "Un contrato estable para integrar cualquier sistema (redes por nombre, no por carpeta) y visibilidad centralizada de métricas, logs y alertas.",
    stack: ["RabbitMQ", "Prometheus", "Alertmanager", "Grafana", "Loki", "Alloy", "Docker"],
    image_url: null,
    architecture_diagram_url: null,
    github_url: null,
    demo_url: null,
    video_url: null,
    featured: false,
    display_order: 6,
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
    stack: ["docker-mailserver", "Postfix", "Dovecot", "Rspamd", "Roundcube", "Fail2ban", "Let's Encrypt", "Docker"],
    image_url: null,
    architecture_diagram_url: null,
    github_url: null,
    demo_url: "https://mail.edqs.online",
    video_url: null,
    featured: false,
    display_order: 7,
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
    stack: ["Python", "scikit-learn", "MLflow", "FastAPI", "Streamlit", "Prometheus", "Docker", "Kubernetes"],
    image_url: null,
    architecture_diagram_url: null,
    github_url: "https://github.com/Elvis-David-Quinteros-Siles/house-price-predictor",
    demo_url: "https://house.edqs.online",
    video_url: null,
    featured: false,
    display_order: 8,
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
    image_url: null,
    architecture_diagram_url: null,
    github_url: "https://github.com/Elvis-David-Quinteros-Siles/developer-portfolio",
    demo_url: "/",
    video_url: null,
    featured: true,
    display_order: 9,
    images: [],
  },
];

export const fallbackExperience: Experience[] = [
  {
    id: "exp-1",
    company: "TechCorp Global",
    role: "Senior Backend Engineer / Architect",
    location: "Remoto",
    start_date: "2022-03-01",
    end_date: null,
    description:
      "Diseño de la plataforma de servicios core: definición de contratos, revisión de arquitectura y mentoring técnico del equipo backend.",
    achievements: [
      "Lideré la migración de un monolito Django a servicios Go/Django con contratos versionados; despliegues de semanales a diarios.",
      "Diseñé el API gateway interno (rate limiting distribuido con Redis) que hoy atiende 40M requests/día.",
      "Implanté trazabilidad OpenTelemetry extremo a extremo: MTTR de incidentes -70%.",
    ],
    tech: ["Go", "Django", "PostgreSQL", "Redis", "Kubernetes", "OpenTelemetry"],
    display_order: 1,
  },
  {
    id: "exp-2",
    company: "DataFlow Solutions",
    role: "Backend Engineer",
    location: "La Paz, Bolivia",
    start_date: "2019-06-01",
    end_date: "2022-02-28",
    description:
      "Desarrollo de pipelines de datos y APIs para clientes fintech, con foco en fiabilidad y auditoría.",
    achievements: [
      "Construí un motor de conciliación bancaria event-driven que procesa 2M transacciones/noche.",
      "Reduje el p95 de la API principal de 800ms a 120ms (índices parciales + cache Redis).",
      "Introduje CI/CD con quality gates: cobertura mínima, análisis estático y despliegue azul/verde.",
    ],
    tech: ["Python", "Celery", "RabbitMQ", "PostgreSQL", "Docker", "AWS"],
    display_order: 2,
  },
  {
    id: "exp-3",
    company: "StartupLab",
    role: "Full-Stack Developer",
    location: "La Paz, Bolivia",
    start_date: "2017-01-01",
    end_date: "2019-05-31",
    description:
      "Primer empleo formal: desarrollo de productos web para startups del programa de aceleración.",
    achievements: [
      "Entregué 6 MVPs en producción con Django y React.",
      "Automaticé el aprovisionamiento de entornos con Docker Compose, reduciendo el onboarding de días a horas.",
    ],
    tech: ["Django", "React", "PostgreSQL", "Docker"],
    display_order: 3,
  },
];

export const fallbackCertifications: Certification[] = [
  {
    id: "cert-1",
    name: "Certified Kubernetes Administrator (CKA)",
    issuer: "Cloud Native Computing Foundation",
    issue_date: "2024-05-10",
    expires_at: "2027-05-10",
    credential_id: "CKA-2024-018342",
    credential_url: "https://training.linuxfoundation.org/certification/verify",
    badge_url: null,
  },
  {
    id: "cert-2",
    name: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    issue_date: "2023-09-22",
    expires_at: "2026-09-22",
    credential_id: "AWS-SAA-C03-77291",
    credential_url: "https://aws.amazon.com/verification",
    badge_url: null,
  },
  {
    id: "cert-3",
    name: "HashiCorp Certified: Terraform Associate",
    issuer: "HashiCorp",
    issue_date: "2023-03-15",
    expires_at: "2025-03-15",
    credential_id: "HC-TA-003-55810",
    credential_url: "https://www.credly.com",
    badge_url: null,
  },
  {
    id: "cert-4",
    name: "Professional Scrum Master I (PSM I)",
    issuer: "Scrum.org",
    issue_date: "2021-11-02",
    expires_at: null,
    credential_id: "PSM-I-482913",
    credential_url: "https://www.scrum.org/certificates",
    badge_url: null,
  },
];

export const fallbackEducation: Education[] = [
  {
    id: "edu-1",
    institution: "Universidad Mayor de San Andrés",
    degree: "Licenciatura",
    field: "Ingeniería de Sistemas",
    start_date: "2012-02-01",
    end_date: "2017-11-30",
    description:
      "Énfasis en ingeniería de software y sistemas distribuidos. Proyecto de grado: plataforma de telemetría IoT con arquitectura orientada a eventos.",
  },
  {
    id: "edu-2",
    institution: "Universidad Católica Boliviana",
    degree: "Diplomado",
    field: "Arquitectura de Software y Cloud Computing",
    start_date: "2020-03-01",
    end_date: "2020-12-15",
    description:
      "Patrones de arquitectura distribuida, diseño dirigido por el dominio y despliegue en plataformas cloud.",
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

export const fallbackPosts: Post[] = [
  {
    id: "post-1",
    slug: "un-solo-escritor-por-tabla",
    title: "Un solo escritor por tabla: la regla que simplificó mi arquitectura",
    excerpt:
      "Go lee, Django escribe. Por qué darle la propiedad del esquema a un único servicio eliminó una clase entera de bugs de consistencia.",
    coverUrl: null,
    tags: ["arquitectura", "postgresql", "microservicios"],
    publishedAt: "2025-06-14T09:00:00Z",
    readingMinutes: 7,
    content: `## El problema

Cuando dos servicios escriben en la misma tabla, cada migración es una negociación
y cada bug de consistencia es una investigación forense. En este portfolio decidí
aplicar una regla radical: **cada tabla tiene exactamente un escritor**.

## La regla en la práctica

- **Django** es el dueño del esquema: migraciones, escrituras, validación de dominio.
- **Go** consume las tablas como sistema externo: repositorios de *solo lectura*.
- El formulario de contacto lo recibe Go... pero **delega la escritura a Django**
  vía una mutation GraphQL interna con \`X-Internal-Token\`.

\`\`\`text
Cliente → Nginx → Gateway → Go (valida) → Django (persiste) → PostgreSQL
\`\`\`

## Qué gané

1. Las migraciones tienen un único origen (Django ORM): cero drift de esquema.
2. Los invariantes de dominio viven en un solo lugar.
3. Razonar sobre consistencia es trivial: si la fila existe, la escribió Django.

## Qué perdí

Latencia: el hop Go→Django añade ~5ms y un modo de fallo (timeout de 5s → 503).
Lo acepto con gusto: es un modo de fallo *explícito* en lugar de una corrupción silenciosa.

> La consistencia no se debuggea. Se diseña.`,
  },
  {
    id: "post-2",
    slug: "rate-limiting-distribuido-redis",
    title: "Rate limiting distribuido con Redis: del algoritmo al gateway",
    excerpt:
      "Sliding window con Redis para proteger un formulario de contacto (y todo lo demás): implementación, trampas y cómo responder un 429 decente.",
    coverUrl: null,
    tags: ["go", "redis", "gateway"],
    publishedAt: "2025-04-02T09:00:00Z",
    readingMinutes: 9,
    content: `## Por qué en el gateway

El rate limiting pertenece al borde: cuando la request llega al servicio de negocio
ya pagaste el costo. En esta plataforma, el gateway consulta Redis **antes** de
enrutar a Go o Django.

## Sliding window en Redis

\`\`\`go
// pseudocódigo del middleware
key := "rl:" + clientIP + ":" + route
count, _ := redis.Incr(ctx, key)
if count == 1 {
    redis.Expire(ctx, key, window)
}
if count > limit {
    w.WriteHeader(429)
    w.Header().Set("Retry-After", strconv.Itoa(retryAfter))
    return
}
\`\`\`

Trampas reales:

- **INCR + EXPIRE no es atómico**: usa un script Lua o \`SET ... EX NX\`.
- El límite por IP muere detrás de un NAT corporativo: combina IP + ruta y sé generoso.
- Devuelve \`Retry-After\`: el frontend puede mostrar "intenta en 30s" en lugar de un error críptico.

## El 429 también es UX

El frontend de este sitio trata el 429 como estado de primera clase: mensaje claro,
sin perder lo que el usuario escribió. Un rate limit sin UX es solo un bug intermitente.`,
  },
  {
    id: "post-3",
    slug: "healthchecks-que-no-mienten",
    title: "Healthchecks que no mienten",
    excerpt:
      "Liveness no es readiness, y devolver 200 sin comprobar nada es peor que no tener healthcheck. Cómo están cableados los 8 contenedores de este sitio.",
    coverUrl: null,
    tags: ["docker", "devops", "observabilidad"],
    publishedAt: "2025-02-18T09:00:00Z",
    readingMinutes: 6,
    content: `## Liveness ≠ Readiness

- **Liveness** (\`/healthz\`): ¿el proceso está vivo? Si falla, reinicia.
- **Readiness** (\`/readyz\`): ¿puedo atender tráfico? Comprueba dependencias (DB, Redis).

Confundirlos produce reinicios en cascada: si liveness comprueba la base de datos,
una caída de Postgres reinicia *toda* la flota sin arreglar nada.

## En docker-compose

Cada servicio de esta plataforma declara su healthcheck, y \`depends_on\` usa
\`condition: service_healthy\`:

\`\`\`yaml
go-api:
  depends_on:
    graphql-api:
      condition: service_healthy  # garantiza esquema migrado
\`\`\`

Esto codifica el orden real de arranque: Go no arranca hasta que Django migró el
esquema, porque *Django es el dueño del esquema*.

## Regla de oro

Un healthcheck debe poder fallar. Si nunca has visto el tuyo en rojo,
probablemente no comprueba nada.`,
  },
];

/** Búsqueda local de un proyecto por slug (fallback del detalle). */
export function findFallbackProject(slug: string): Project | undefined {
  return fallbackProjects.find((p) => p.slug === slug);
}

/** Búsqueda local de un post por slug (fallback del blog). */
export function findFallbackPost(slug: string): Post | undefined {
  return fallbackPosts.find((p) => p.slug === slug);
}
