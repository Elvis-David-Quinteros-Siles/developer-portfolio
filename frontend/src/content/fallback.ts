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
  full_name: "Elvis David Quinteros Siles",
  headline: "Ingeniero de Software · IA aplicada y Backend",
  bio: "Desarrollador con enfoque en backend e IA aplicada, responsable del inicio de sesión único (SSO) institucional de la UAGRM en producción. Especializado en Django y React/Next.js, con experiencia en seguridad de aplicaciones (2FA, tokens cifrados, control de sesiones), arquitecturas por eventos e integración de agentes de IA y modelos de lenguaje (RAG, LangChain). Despliegue con Docker; certificado en Scrum y Diplomado en DevSecOps.",
  photo_url: null,
  cv_url: "/cv.pdf",
  github_url: "https://github.com/10ElvisDqs",
  linkedin_url:
    "https://www.linkedin.com/in/elvis-david-quinteros-siles-2939a6225",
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
        description:
          "APIs RESTful; e-commerce con pagos PayPal verificados en el backend",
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
        description: "Frontend del SSO AdminCentral y del blog full stack",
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
        description:
          "Despliegues con contenedores sin root, compose y multi-stage",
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
        description:
          "Almacenamiento de objetos con URLs prefirmadas y credenciales por sistema",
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
        description:
          "Claude Code en el día a día, de la especificación a las pruebas",
        display_order: 1,
      },
      {
        id: "sk-rag",
        name: "RAG",
        icon: "lucide:brain",
        level: 4,
        years: 1.5,
        description:
          "Chatbot institucional de WhatsApp sobre documentos de la UAGRM",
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
        description:
          "AdminCentral: autenticación centralizada de los sistemas del DTIC",
        display_order: 1,
      },
      {
        id: "sk-2fa",
        name: "2FA",
        icon: "lucide:shieldcheck",
        level: 4,
        years: 1,
        description:
          "Segundo factor, sesión única con revocación y control de dispositivos",
        display_order: 2,
      },
      {
        id: "sk-jwt-jwe",
        name: "JWT / JWE",
        icon: "lucide:lock",
        level: 4,
        years: 2,
        description: "Tokens cifrados por sistema y atados al cliente",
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
    github_url:
      "https://github.com/Elvis-David-Quinteros-Siles/drf-nextjs-blog",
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
    stack: [
      "Laravel",
      "Vue 3",
      "Vuetify",
      "PostgreSQL",
      "MinIO",
      "JWT",
      "Docker",
      "GitLab CI",
    ],
    image_url: "/projects/stocknova-inventario.webp",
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
    stack: [
      "Java",
      "Spring Boot",
      "Angular",
      "PostgreSQL",
      "MinIO",
      "PayPal",
      "JWT",
      "Docker",
    ],
    image_url: "/projects/ecommerce-spring-boot-angular.webp",
    architecture_diagram_url: null,
    github_url:
      "https://github.com/Elvis-David-Quinteros-Siles/ecommerce-spring-boot-angular",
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
    github_url:
      "https://github.com/Elvis-David-Quinteros-Siles/anime-recommender-llmops",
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
    stack: [
      "React",
      "TypeScript",
      "Three.js",
      "MindAR",
      "WebXR",
      "Node.js",
      "Gemini",
      "Docker",
    ],
    image_url: "/projects/holo-tarjetas-ar.webp",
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
    stack: [
      "RabbitMQ",
      "Prometheus",
      "Alertmanager",
      "Grafana",
      "Loki",
      "Alloy",
      "Docker",
    ],
    image_url: "/projects/infraestructura-core-observabilidad.webp",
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
    github_url:
      "https://github.com/Elvis-David-Quinteros-Siles/house-price-predictor",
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
    stack: [
      "Go",
      "Django",
      "GraphQL",
      "PostgreSQL",
      "Redis",
      "Celery",
      "Nginx",
      "Docker",
    ],
    image_url: "/projects/portfolio-microservices.webp",
    architecture_diagram_url: null,
    github_url:
      "https://github.com/Elvis-David-Quinteros-Siles/developer-portfolio",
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
    company: "DTIC, UAGRM",
    role: "Desarrollador de Software",
    location: "Santa Cruz, Bolivia",
    start_date: "2026-01-01",
    end_date: null,
    description:
      "Único responsable de AdminCentral, el inicio de sesión único (SSO) institucional que da acceso a los sistemas del DTIC, y desarrollador de varios sistemas que se apoyan en él.",
    achievements: [
      "AdminCentral (SSO institucional): diseñé, desarrollé y mantengo la autenticación centralizada de los sistemas del DTIC (Django, Next.js, PostgreSQL, Redis, RabbitMQ). Conecté 5 sistemas —Certificaciones, Tribunal, Expociencia, Consanguinidad y Archivos— y capacité al equipo en su uso.",
      "Seguridad del SSO: tokens cifrados por sistema y atados al cliente, 2FA, sesión única con revocación en todos los sistemas, control de dispositivos, horarios de acceso y auditoría; respaldado por más de 900 pruebas automatizadas.",
      "Infraestructura compartida: unifiqué el almacenamiento y el bus de eventos (SeaweedFS, RabbitMQ) con métricas, logs y alertas (Prometheus, Grafana, Loki), reemplazando 4 instancias con credencial root compartida por un esquema con credenciales y respaldos verificados por sistema.",
      "Sistema de Auxiliares de Docencia (RR. HH.): flujo de informes de ayudantía con aprobación en cadena (docentes, directores de carrera, vicedecanos y decanos) y generación de planillas; atiende a ~1.950 auxiliares de las 18 facultades.",
      "Chatbot de WhatsApp con IA: asistente con RAG sobre documentos institucionales que atiende consultas de estudiantes; panel de administración y API para integrarlo en otras webs.",
      "Certificados Digitales: emisión masiva de certificados con plantillas, envío automático por correo y QR de validación pública, más una API para que otros sistemas (Portal Web, Tribunal de Justicia) emitan los suyos.",
      "Servicio de carga de archivos: servicio centralizado que el resto de sistemas consume guardando solo un identificador; subida directa con URLs prefirmadas, carga por partes, verificación del tipo real, escaneo antivirus y miniaturas.",
      "Base técnica y calidad: plantilla base y librería core (SSO, permisos y auditoría) para acelerar nuevos sistemas, con despliegue en Docker y Nginx sobre contenedores sin root.",
    ],
    tech: [
      "Django",
      "Next.js",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "SeaweedFS",
      "Prometheus",
      "Grafana",
      "Loki",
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
    achievements: [
      "Diseño de ejercicios prácticos y mentoría en proyectos de estudiantes.",
    ],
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
    title:
      "Un solo escritor por tabla: la regla que simplificó mi arquitectura",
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
