// GENERADO por scripts/generate-fallback.py desde la API (?lang=en). No editar a mano.
import type { PortfolioContent } from "@/content/types";
import type {
  ArchitectureTopic,
  Certification,
  Education,
  Experience,
  Profile,
  Project,
  SkillCategory,
} from "@/types/api";

/** Contenido en «en» para cuando la API no responde (ver content/index.ts). */
export const fallbackContent: PortfolioContent = {
  profile: {
    "id": "08ce7a93-6ef0-4c59-bccb-de5ec068fc2e",
    "full_name": "Elvis David Quinteros Siles",
    "headline": "Software Engineer · Applied AI & Backend",
    "bio": "Developer focused on backend and applied AI, responsible for UAGRM's institutional single sign-on (SSO) in production. Specialized in Django and React/Next.js, with experience in application security (2FA, encrypted tokens, session control), event-driven architectures and the integration of AI agents and language models (RAG, LangChain). Deployment with Docker; Scrum certified and holder of a postgraduate diploma in DevSecOps.",
    "photo_url": "/elvis-480.webp",
    "cv_url": "/cv.pdf",
    "github_url": "https://github.com/10ElvisDqs",
    "linkedin_url": "https://www.linkedin.com/in/elvis-david-quinteros-siles-2939a6225",
    "email": "dquinteros630@gmail.com",
    "location": "Warnes, Santa Cruz, Bolivia",
    "philosophy": "I see architecture as a discipline of explicit decisions: every dependency, every contract and every trade-off should be written down and defensible. Domain first, framework second. Software that is simple on the outside, rigorous on the inside, and always observable in production."
  } satisfies Profile,
  projects: [
    {
      "id": "08a05c63-9d14-418f-9660-5f9a6e6364de",
      "slug": "aml-multiagent-platform",
      "title": "AML alert triage with AI agents and immutable auditing",
      "summary": "Multi-agent platform that performs the first analysis of money-laundering alerts: explainable risk, drafts that cite the data, a human decision and an audit trail that not even the administrator can alter without it being noticed.",
      "description": "## Context\n\nCompliance manually reviews hundreds of alerts a month and most of them are false positives, but missing a real case carries an enormous regulatory cost. This platform does the first pass: it assesses the risk, an agent drafts the investigation report and it only dismisses on its own what is clearly benign. Anything doubtful is decided by an analyst.\n\n## Features\n\n- Explainable risk: deterministic rules and a typology graph in Neo4j, with the weight of each rule.\n- LangGraph agents that only see a fact sheet and must cite it; a deterministic guardrail verifies citations, amounts and identifiers.\n- Human-in-the-loop: a report to the FIU is never decided without an analyst and a justification.\n- Six-step saga with compensations, in both choreography and orchestration (behind a feature flag).\n- Three-layer auditing: per-alert hash chain, anchors in S3 Object Lock (COMPLIANCE mode) and an RFC 3161 timestamp.\n- Analyst inbox in React 19 with shadcn/ui, dark theme and mobile view.\n\n## MLOps and LLMOps\n\nThe agent is governed like any model at a bank ([see the evidence](https://aml.edqs.online/mlops/)):\n\n- **Champion vs challenger in CI:** prompts, rules, guardrails, policy and model are versioned together with a SHA-256 fingerprint. A PR that worsens any KPI by more than 0.02 fails even if it stays above the absolute threshold.\n- **MLflow:** every eval run is logged, and prompts live in the Prompt Registry with `champion` and `challenger` aliases.\n- **Blind audit sample:** 5% of the cases the agent would dismiss on its own still go to an analyst, without them knowing. It is the only way to measure the real precision of auto-dismissal and to catch a false negative in production.\n- **Drift and alerts:** PSI on the agent's behavior, evaluation against the analysts' decisions and alerts in Prometheus and Alertmanager, with tests in CI and a runbook.\n- **Model card** with intended use, limitations and lifecycle.\n\n## Quality\n\nEvals over 56 labeled cases as a CI gate, 27 jobs in GitHub Actions (lint, mypy strict, hexagonal boundaries, testcontainers, trivy, saga E2E in both modes) and 22 architecture decisions documented as ADRs.",
      "problem": "Reduce the AML alert review workload without increasing risk: a false negative costs far more than a false positive, every decision must be provable to an auditor years later, and the actor the evidence must be protected from is precisely the one with privileged access.",
      "solution": "Seven hexagonal microservices (FastAPI) coordinated by a saga with a Transactional Outbox, CQRS for the inbox and LangGraph agents behind a port that allows swapping the model. Any technical failure routes the case to manual investigation, never to a dismissal. The audit trail chains every event with SHA-256 and periodically seals the head of all chains in WORM storage, with a timestamp from an external authority against backdated anchors.",
      "outcome": "0 false negatives and 90.9% of false positives dismissed with evidence across 56 labeled cases, 0% hallucinations and 100% robustness against prompt injection. 8/8 failure scenarios in choreography and orchestration, green CI and a verification against the real system that found and fixed bugs no unit test could see.",
      "stack": [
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
        "GitHub Actions"
      ],
      "image_url": "/projects/aml-multiagent-platform.webp",
      "architecture_diagram_url": "",
      "github_url": "",
      "demo_url": "https://aml.edqs.online",
      "video_url": "",
      "featured": true,
      "display_order": 0
    },
    {
      "id": "f88aa619-fc05-494d-af86-99f80d1ab714",
      "slug": "anime-recommender-llmops",
      "title": "Anime Recommender: LLM-powered RAG in production",
      "summary": "Natural-language anime recommender: semantic search in ChromaDB and an LLM that picks three titles and explains why.",
      "description": "## Context\n\nLive demo at anime.edqs.online: describe what you feel like watching, in Spanish or English, and get three explained recommendations.\n\n## How it works\n\n- The query is turned into embeddings with Sentence-Transformers.\n- The most similar anime are retrieved from ChromaDB.\n- Their synopses and genres are passed as context to the LLM (Groq) via LangChain.\n- The model picks three and explains why they fit, without making up titles.",
      "problem": "LLMs recommend fluently but make up titles or synopses; a classic search engine doesn't understand requests like “something emotional about music”.",
      "solution": "A RAG pipeline that restricts the model to the retrieved catalog, packaged in Docker with a Streamlit interface and Kubernetes manifests.",
      "outcome": "Publicly available at anime.edqs.online behind Nginx, with open-source code on GitHub.",
      "stack": [
        "Python",
        "LangChain",
        "Groq",
        "ChromaDB",
        "Sentence-Transformers",
        "Streamlit",
        "Docker",
        "Kubernetes"
      ],
      "image_url": "/projects/anime-recommender-llmops.webp",
      "architecture_diagram_url": "",
      "github_url": "https://github.com/Elvis-David-Quinteros-Siles/anime-recommender-llmops",
      "demo_url": "https://anime.edqs.online",
      "video_url": "",
      "featured": true,
      "display_order": 1
    },
    {
      "id": "23bb312f-1896-460f-b5ef-aa33ec441a72",
      "slug": "blog-drf-nextjs",
      "title": "Full stack blog platform: Django REST + Next.js",
      "summary": "Multi-user blog in production with JWT + OTP authentication, rich-text editor, public profiles, analytics and images in MinIO.",
      "description": "## Context\n\nA complete publishing platform deployed at blog.edqs.online. The API is built with Django REST Framework and the frontend with Next.js 15 (pages router, Redux Toolkit, Tailwind and the TipTap editor).\n\n## Features\n\n- Sign-up with email activation, JWT login, password recovery and OTP second factor (djoser + SimpleJWT, django-axes against brute force).\n- Posts with a rich-text editor, categories, navigable headings, likes and search.\n- View and interaction analytics per post and per category.\n- Public profiles (`/@username`) with photo, banner, bio and social links.\n- Direct image uploads to MinIO with signed URLs.\n- Newsletter, contact form and scheduled tasks with Celery Beat.",
      "problem": "Build a real content platform, not a sample CRUD: secure accounts, rich content with images and usage metrics, living on a single VPS alongside other projects that share the database and storage.",
      "solution": "A Django REST API served with Uvicorn, a Next.js frontend with SSR and API routes acting as a BFF, a Celery worker + beat on Redis for async tasks and a dedicated Nginx that routes frontend, API and bucket. Images are uploaded from the browser straight to MinIO with signed URLs, bypassing Django. PostgreSQL and MinIO are shared, but the blog only sees its own database and bucket through dedicated users.",
      "outcome": "In production at blog.edqs.online and api.blog.edqs.online: six containers with memory limits and health checks, TLS terminated at the host's Nginx and reproducible deployment with a single docker compose.",
      "stack": [
        "Django REST",
        "Next.js",
        "Redux",
        "Tailwind",
        "Celery",
        "Redis",
        "PostgreSQL",
        "MinIO",
        "Docker"
      ],
      "image_url": "/projects/blog-drf-nextjs.webp",
      "architecture_diagram_url": "",
      "github_url": "https://github.com/Elvis-David-Quinteros-Siles/drf-nextjs-blog",
      "demo_url": "https://blog.edqs.online",
      "video_url": "",
      "featured": true,
      "display_order": 2
    },
    {
      "id": "c1b32007-afff-4753-ad0f-c8b6afb41cdc",
      "slug": "holo-tarjetas-ar",
      "title": "Holo: augmented reality business cards",
      "summary": "QR cards that, when scanned, show the person in 3D on top of the card and answer by voice with AI, without installing any app.",
      "description": "## Context\n\nA WebAR platform at holo.edqs.online: each person has their own card, and whoever scans it sees them in 3D, hears their greeting and can talk to them.\n\n## Features\n\n- AR viewer in the phone's browser (MindAR + Three.js) with a fallback 3D viewer.\n- Dashboard to create people, upload the card design (the QR is added to it) and print it.\n- Voice or text conversation with AI, using each person's private information.\n- Lead capture: booking, catalog or purchase buttons and CSV export.\n- Per-visitor and per-day usage limits to keep API costs under control.",
      "problem": "A paper business card ends up forgotten in a drawer: it doesn't show the person, doesn't answer questions and leaves no trace of who was interested.",
      "solution": "A React + TypeScript SPA with a Node server that serves the app and the API. The printed card is the image marker the camera recognizes; the AI (Gemini by default) answers with voice and subtitles, and contacts can trigger instant notifications via an n8n webhook.",
      "outcome": "Live at holo.edqs.online: this portfolio's demo can be tried by scanning the QR code and pointing at the card on screen.",
      "stack": [
        "React",
        "TypeScript",
        "Three.js",
        "MindAR",
        "WebXR",
        "Node.js",
        "Gemini",
        "Docker"
      ],
      "image_url": "/projects/holo-tarjetas-ar.webp",
      "architecture_diagram_url": "",
      "github_url": "",
      "demo_url": "https://holo.edqs.online/c/elvis",
      "video_url": "",
      "featured": true,
      "display_order": 3
    },
    {
      "id": "2771c51b-c8da-4313-9330-1227891823e1",
      "slug": "sso-institucional-uagrm",
      "title": "UAGRM institutional SSO",
      "summary": "Single sign-on in production for the university's systems: one account with two-factor authentication for 5 systems and 3,705 registered users, backed by more than 900 automated tests.",
      "description": "## Context\n\nI am the sole owner of the institutional single sign-on (SSO) at UAGRM's DTIC: I designed it, built it and maintain it in production. It is the shared entry point for the university's systems, which delegate user authentication to it.\n\n## Key points\n\n- One account per person for every connected system.\n- Two-factor authentication (2FA).\n- More than 900 automated tests guarding every change.\n- Deployed in Docker containers behind Nginx.",
      "problem": "The university's systems needed shared authentication: one account per person and the same security controls in every application.",
      "solution": "A centralized authentication service (Django backend, Next.js frontend) that the institutional systems connect to, with 2FA and a suite of more than 900 automated tests.",
      "outcome": "3,705 registered users between February and December 2026, with 5 institutional systems connected and 2FA; I also trained the team to integrate new systems.",
      "stack": [
        "Django",
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "RabbitMQ",
        "Docker",
        "Nginx"
      ],
      "image_url": "/projects/sso-institucional-uagrm.webp",
      "architecture_diagram_url": "",
      "github_url": "",
      "demo_url": "",
      "video_url": "https://storage.edqs.online/portfolio-media/videos/sso-institucional.mp4",
      "featured": false,
      "display_order": 4
    },
    {
      "id": "52f9646a-7508-4932-acbc-5f8aa735da7e",
      "slug": "sistema-auxiliares-docencia",
      "title": "Teaching Assistants System",
      "summary": "Management of UAGRM's teaching assistants: reports with chained approval and payroll generation for about 1,950 teaching assistants across 18 faculties.",
      "description": "## Context\n\nA system built at UAGRM's DTIC for Human Resources that manages the teaching assistants of all 18 faculties: their assistantship reports, approvals and payroll.\n\n## Architecture\n\n- Django 5.2 backend with a GraphQL API (Strawberry).\n- Live notifications over WebSocket with Django Channels and Redis.\n- Background tasks with Celery.\n- React 19 frontend with React Router, Tailwind CSS 4 and Vite, served by unprivileged nginx.\n- PostgreSQL, MinIO for files and a connection to the institutional Informix database.\n- Deployed with Docker Compose.",
      "problem": "Every assistantship report has to go through several approvals (lecturer, program director, vice dean and dean) before it reaches payroll, for about 1,950 teaching assistants in 18 faculties.",
      "solution": "A report workflow with role-based chained approval, live notifications over WebSocket and payroll generation in the background with Celery, on a Django GraphQL API and a React interface.",
      "outcome": "18,355 digital reports submitted and 14,653 approved (79.8%) for about 1,950 teaching assistants across the 18 faculties: printed reports and in-person signatures are a thing of the past.",
      "stack": [
        "Python",
        "Django",
        "GraphQL",
        "Celery",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "MinIO",
        "Informix",
        "Docker"
      ],
      "image_url": "/projects/sistema-auxiliares-docencia.webp",
      "architecture_diagram_url": "",
      "github_url": "",
      "demo_url": "",
      "video_url": "https://storage.edqs.online/portfolio-media/videos/auxiliares-docencia.mp4",
      "featured": false,
      "display_order": 5
    },
    {
      "id": "fc7fbca3-9d36-4182-8aeb-5bdb5740489c",
      "slug": "mis-metas",
      "title": "Mis metas: Android app",
      "summary": "Android app to remember and complete daily goals in about 10 seconds, with Sol, a character that wakes up and celebrates with you. It works offline and syncs several phones with its own server.",
      "description": "## Context\n\nAn end-to-end personal project: app, server, tests and deployment. The specification came first and every feature traces back to a requirement.\n\n## What it does\n\n- Goals by weekday and time of day, with an optional photo.\n- Sol, the app's character: asleep when the day starts, rising with every goal and celebrating when they are all done.\n- “Tu mes” (your month): a wheel with one ring per goal, viewed by day or by goal, plus the days when everything was done.\n- Streaks, a month-by-month calendar and a color for each goal.\n- A “Mínimo” (minimum) button for hard days: the short version counts too.\n- One reminder in the morning and one at night, scheduled on the phone.\n- Optional goal ideas from AI: nothing is saved until you accept it.\n- Light and dark themes, screen reader support and 200% text.\n\n## New design since version 5\n\n- The welcome, sign-in and Today screens were redesigned around Sol.\n- Sol follows your email as you type, covers its eyes for the password and peeks if you show it.\n- The sky changes as the day progresses, from night to full sun.\n- Version 6 adds “Tu mes”, inspired by a circular paper calendar, and a bar to move between screens.\n- Version 7 brings the design to every screen: the sky changes with each goal's time of day and reminders are small landscapes.\n- Version 8 brings its own icon: Sol peeking over the horizon on the home screen.\n- Version 9 lets you recover your password with a 6-digit code sent by email.\n- Version 10 takes care of hard days: resting or saying “Hoy no puedo” (not today) keeps your streak. Each goal has its own calendar, best streak and monthly percentage.\n- Version 11 grows a plant with every day you complete, from seed to great tree, and it never withers. It adds achievements at 7, 30 and 100 days, rewards you write yourself and 21- or 30-day challenges.\n- Version 12 counts amounts, such as 8 glasses of water, and minutes, with a full-screen timer, rain or sea sounds and an alert at the end even when the app is closed. You can also highlight important goals and get a phrase every day.\n- Version 13 lets you chat with Sol, who suggests goals and changes, sums up your week and plans your day around the time you have. It uses AI only if you accept it, and nothing is saved without your permission. Offline, the app has its own alternatives.\n- Version 14 sorts goals by area, such as Health or Family, with search and filters. You can pause a goal without losing your streak.\n- Version 15 supports other rhythms: goals for several times a week, habits to quit and raising the bar little by little, always with your permission.\n- Version 16 splits something big into steps, adds one-off tasks and special dates, and lets you choose what comes first tomorrow.\n- Version 17 lets you close the day with a mood and a note, shows the time you usually complete each goal and offers a monthly review.\n- Version 18 keeps memories: letters that stay closed until their date, what you achieved and a summary of your year. None of this, nor your notes or plans, is sent to the AI.\n- It is drawn and animated in code, with no videos or extra libraries. It rests after 30 seconds to save battery and respects the setting that removes animations.\n\n## Architecture\n\n- Flutter app with BLoC and a local Drift database: everything is saved on the phone first.\n- Hexagonal Spring Boot server with GraphQL and PostgreSQL; dependency rules are tested with ArchUnit.\n- Sync with idempotent operations and conflict resolution.\n- Private photos, converted and stored without metadata or location.\n- CI/CD with GitHub Actions, an image on Docker Hub and deployment behind Nginx.\n\n## Installation\n\nDownload the APK on Android 8 or later and allow installs from that source. If you have version 3 or later, it updates in place and keeps your goals. If you had version 1 or 2, uninstall it first: the signature changed. The app is not on Google Play yet, so Android may show a warning. The interface is in Spanish.\n\nTo use it, tap “Continuar con Google” (Continue with Google): your account is created the first time. Accounts with email and password can't be created for now.\n\nIf you just want a look, tap “Iniciar sesión” and sign in with the demo account:\n\n- Email: `demo@edqs.online`\n- Password: `mismetas-demo`\n\nEvery visitor shares it, so don't write anything personal. It doesn't accept photos and its data is restored every night.\n\n[Privacy policy](https://edqs.online/en/projects/mis-metas/privacidad)",
      "problem": "Habit apps ask for too much: many screens, a constant connection and messages that punish the day you miss.",
      "solution": "One main screen where a tap marks a goal, which works offline and suggests a shorter version of the goal after a hard day.",
      "outcome": "App and server up and running, with more than 1,000 automated app tests and two-phone sync tests on every change.",
      "stack": [
        "Flutter",
        "Dart",
        "Spring Boot",
        "Java",
        "GraphQL",
        "PostgreSQL",
        "Docker",
        "GitHub Actions"
      ],
      "image_url": "/projects/mis-metas-portada-6.webp",
      "architecture_diagram_url": "",
      "github_url": "https://github.com/Elvis-David-Quinteros-Siles/mis-metas",
      "demo_url": "https://storage.edqs.online/portfolio-media/apps/mis-metas-0.3.4-18.apk",
      "video_url": "",
      "featured": false,
      "display_order": 6,
      "images": [
        {
          "id": "img-mis-metas-mes-6",
          "url": "/projects/mis-metas-mes-6.webp",
          "caption": "Your month: one ring per goal, for the whole month or day by day.",
          "display_order": 1
        },
        {
          "id": "img-mis-metas-hoy-6",
          "url": "/projects/mis-metas-hoy-6.webp",
          "caption": "Today: Sol wakes up with the first goal and celebrates when they are all done.",
          "display_order": 2
        },
        {
          "id": "img-mis-metas-metas-10",
          "url": "/projects/mis-metas-metas-10.webp",
          "caption": "A goal's calendar and a rest day, with Sol asleep.",
          "display_order": 3
        },
        {
          "id": "img-mis-metas-planta-11",
          "url": "/projects/mis-metas-planta-11.webp",
          "caption": "Your plant grows with every day you complete, and an achievement with its reward.",
          "display_order": 4
        },
        {
          "id": "img-mis-metas-tiempo-12",
          "url": "/projects/mis-metas-tiempo-12.webp",
          "caption": "Goals with amounts and the timer, with Sol by your side.",
          "display_order": 5
        },
        {
          "id": "img-mis-metas-noche-6",
          "url": "/projects/mis-metas-noche-6.webp",
          "caption": "Today and your month in the dark theme.",
          "display_order": 6
        },
        {
          "id": "img-mis-metas-animos",
          "url": "/projects/mis-metas-animos.webp",
          "caption": "Sol asleep, awake, waving, not looking, peeking and celebrating.",
          "display_order": 7
        },
        {
          "id": "img-mis-metas-sol-13",
          "url": "/projects/mis-metas-sol-13.webp",
          "caption": "Chatting with Sol and the order it suggests for the day.",
          "display_order": 8
        },
        {
          "id": "img-mis-metas-areas-14",
          "url": "/projects/mis-metas-areas-14.webp",
          "caption": "Goals by area, with search, and big goals with their progress.",
          "display_order": 9
        },
        {
          "id": "img-mis-metas-planes-16",
          "url": "/projects/mis-metas-planes-16.webp",
          "caption": "A big goal step by step and what comes first tomorrow.",
          "display_order": 10
        },
        {
          "id": "img-mis-metas-notas-17",
          "url": "/projects/mis-metas-notas-17.webp",
          "caption": "Closing the day with a mood and a note, and the monthly review.",
          "display_order": 11
        },
        {
          "id": "img-mis-metas-recuerdos-18",
          "url": "/projects/mis-metas-recuerdos-18.webp",
          "caption": "Letters to open later and the summary of the year.",
          "display_order": 12
        }
      ]
    },
    {
      "id": "prj-native-hub",
      "slug": "native-hub",
      "title": "Native Hub: Android app",
      "summary": "Android app that shows a phone from the inside: tap a part and watch it work. It brings together a compass, motion sensors, map, fingerprint, background tasks and local notes.",
      "description": "## Context\n\nNative Hub merges three Flutter practice projects into a single app, with one database and the current version of every package.\n\n## What it does\n\n- The home screen is an open phone: tap a part and it lights up and shows its live reading.\n- Compass with a locked course: it tells you how many degrees to turn, and which way.\n- Rotation, push and magnetic field, with their three axes and the last 10 seconds.\n- Map with your route, accuracy and markers.\n- Fingerprint, face or PIN: the phone answers and the app only gets a yes or a no.\n- Background downloads, even when the app is closed.\n- Local notes with accent-insensitive search and undo.\n- A lab with four kinds of Riverpod provider running at once.\n\n## Design\n\n- The illustrations, compass and charts are drawn in code.\n- Permissions are explained before they are requested, and only when needed.\n- Light and dark themes, and screens tested with text at 200%.\n\n## Architecture\n\n- Code split by feature, with Riverpod for state and go_router for navigation.\n- Drift stores the notes and the collection; the background task writes to the same database.\n- Links under `edqs.online/pokemons` are ready to open in the app.\n\n## Installation\n\nDownload the APK on a phone with Android 7 or later and allow installs from that source. The app is not on Google Play, so Android may show a warning. No account is needed. The interface is in Spanish.\n\nIf you installed version 0.1.0-1, uninstall it first: the signing key changed and your test notes are not kept. Later versions update in place.",
      "problem": "Three separate practice apps, with outdated packages and two different databases.",
      "solution": "A single app with independent modules, one local database and a home screen that explains each feature through the phone part behind it.",
      "outcome": "The three projects live in one app, with 60 automated tests that open every screen, including with large text.",
      "stack": [
        "Flutter",
        "Dart",
        "Riverpod",
        "Drift",
        "SQLite",
        "Android",
        "Google Maps"
      ],
      "image_url": "/projects/native-hub-portada-5.webp",
      "architecture_diagram_url": "",
      "github_url": "https://github.com/Elvis-David-Quinteros-Siles/native-hub",
      "demo_url": "https://storage.edqs.online/portfolio-media/apps/native-hub-0.1.0-5.apk",
      "video_url": "",
      "featured": false,
      "display_order": 7,
      "images": [
        {
          "id": "img-native-hub-piezas",
          "url": "/projects/native-hub-piezas-5.webp",
          "caption": "Home in light and dark: the selected part lights up and shows its reading.",
          "display_order": 1
        },
        {
          "id": "img-native-hub-mapa",
          "url": "/projects/native-hub-mapa-5.webp",
          "caption": "The map draws your route and keeps your markers. The walk in this screenshot is simulated.",
          "display_order": 2
        },
        {
          "id": "img-native-hub-sensores",
          "url": "/projects/native-hub-sensores-5.webp",
          "caption": "The compass dial and the gyroscope's three axes, live.",
          "display_order": 3
        },
        {
          "id": "img-native-hub-notas",
          "url": "/projects/native-hub-notas-5.webp",
          "caption": "Notes with search and the most important one on top.",
          "display_order": 4
        },
        {
          "id": "img-native-hub-permisos",
          "url": "/projects/native-hub-permisos-5.webp",
          "caption": "Every permission explains what it is for, in light and dark.",
          "display_order": 5
        },
        {
          "id": "img-native-hub-laboratorio",
          "url": "/projects/native-hub-laboratorio-5.webp",
          "caption": "The fingerprint reader and the Riverpod lab.",
          "display_order": 6
        }
      ]
    },
    {
      "id": "453082f0-412e-4e46-9379-7db802d05313",
      "slug": "stocknova-inventario",
      "title": "Stocknova: multi-company inventory and sales (SaaS)",
      "summary": "Inventory and sales SaaS for businesses with several branches: each company isolated with its own warehouses, plans and subscription, plus SIAT e-invoicing through an in-house service.",
      "description": "## Context\n\nIt started as an inventory system for a single company and is now a multi-company SaaS at stocknova.edqs.online: one installation, many companies, each with its own branches, warehouses and users. REST API in Laravel 11 and a Vue 3 + Vuetify dashboard.\n\n## Inventory and sales\n\n- Products with prices per customer type, images and Excel import.\n- Stock per warehouse and branch, with thresholds and stock status.\n- Sales, quotes, partial payments, purchases and returns.\n- Transfers between warehouses and conversion between units of measure.\n- Per-product stock ledger (kardex) and Excel and PDF reports.\n- KPI dashboard and JWT authentication with granular per-module permissions.\n\n## SaaS\n\n- Multi-company: every query is filtered by the active company, and the tests check that no data from one company shows up in another company's responses.\n- Plans and subscriptions with a free trial, a grace period and limits on branches and users, configurable in the database.\n- Payment by QR code or bank transfer with manual approval, plus renewal reminders.\n- Platform panel to onboard companies, and guided setup (details, branch, users and products from Excel).\n- Audit log of sensitive actions.\n\n## SIAT e-invoicing (Bolivia)\n\nEvery sale requests its invoice from the in-house siat-invoicing service: idempotent queued issuing, HMAC-signed notifications, PDF, annulment and periodic reconciliation. The integration is in staging, tested end to end against the service's simulated tax authority (SIN); issuing real invoices is waiting for the SIN to enable its V3 services.",
      "problem": "Businesses with several branches tracking stock in spreadsheets, with no traceability between warehouses and no visibility into sales and pending payments. On top of that, every new business needed its own installation, and in Bolivia sales must be invoiced with the tax authority (SIN).",
      "solution": "Laravel 11 with company isolation in the models (global scope and a company context), a queue worker and a scheduler; a Vue 3 SPA; PostgreSQL 16, with images and payment receipts in MinIO. Invoicing is delegated to an in-house service over an internal network, behind a port (hexagonal architecture) that the tests replace with a fake service. Staging on the same VPS, and deployments with a verified backup and a stock comparison before and after migrating.",
      "outcome": "In production at stocknova.edqs.online with a public read-only demo account. Over 150 automated tests against PostgreSQL, including a kardex baseline that protects the stock calculation.",
      "stack": [
        "Laravel",
        "Vue 3",
        "Vuetify",
        "PostgreSQL",
        "MinIO",
        "JWT",
        "Docker",
        "GitLab CI"
      ],
      "image_url": "/projects/stocknova-saas.webp",
      "architecture_diagram_url": "",
      "github_url": "",
      "demo_url": "https://stocknova.edqs.online",
      "video_url": "",
      "featured": false,
      "display_order": 7
    },
    {
      "id": "4053419a-8f56-4214-bac1-dc54ea875727",
      "slug": "siat-facturacion-electronica",
      "title": "SIAT Invoicing: e-invoicing for Bolivia",
      "summary": "Microservice that issues invoices with Bolivia's tax authority (SIN) through a simple REST API: the systems that use it, such as Stocknova, don't deal with the SIN's SOAP services or depend on them being up.",
      "description": "## Context\n\nThe SIN's SIAT requires CUIS and CUFD codes, a CUF, XML validated against its XSD, a digital signature in the electronic modality and contingency handling when the SIN goes down. Instead of repeating all of that in every system, a separate service handles it and exposes a REST API with an OpenAPI contract.\n\n## What it does\n\n- Companies and points of sale, obtaining and renewing CUIS and CUFD over SOAP.\n- Issuing with numbering, the official CUF algorithm and V3 \"IVA Transparente\" XML validated against the official XSD; XMLDSig signature in the electronic modality.\n- Contingency: if the SIN goes down, invoices are issued offline and, once it is back, the significant event is registered and packages of up to 500 invoices are sent.\n- Annulment and its reversal, PDF with the verification QR code (letter size or 80 mm roll), email delivery and the monthly sales book.\n- Bulk issuing of up to 1000 invoices per batch.\n- HMAC-signed webhooks per company, API keys with rotation, rate limiting and an audit log.\n- Operator panel in Next.js 16.\n\n## Architecture\n\n- Hexagonal + Clean Architecture with one Maven module per layer: an outward dependency doesn't compile.\n- Spec-Driven Development: 21 features with spec, plan and tasks; the REST and SOAP code is generated from the OpenAPI and WSDL contracts.\n- Invoice aggregate with domain events, transactional outbox, orchestrated sagas for issuing and contingency, and CQRS for reads.\n- Observability with OpenTelemetry, business metrics, Alertmanager alerts and logs in Loki.\n\n## Status\n\nIt issues invoices end to end against a simulated SIN and already invoices Stocknova's sales in staging. Against the real SIN, submission is waiting for the SIN to enable its V3 services, since the V2 XSD is no longer published; the decision is documented in an ADR.",
      "problem": "Every system that sells in Bolivia must invoice with the SIN: a SOAP interface with many rules that isn't always available. Repeating that integration in every system is expensive and fragile.",
      "solution": "A separate, multi-company service with an idempotent REST API. Issuing is asynchronous: the request is recorded, a saga talks to the SIN and the result arrives through a signed webhook. If the SIN goes down, invoices are issued in contingency and regularized later.",
      "outcome": "In the k6 load test, issuing went from 150 to over 2600 invoices per minute against a SIN that takes 300 ms, without breaking the numbering order. Stocknova uses it in staging to invoice its sales.",
      "stack": [
        "Java 21",
        "Spring Boot",
        "PostgreSQL",
        "Apache CXF",
        "OpenAPI",
        "Testcontainers",
        "ArchUnit",
        "Next.js",
        "Docker",
        "Kubernetes"
      ],
      "image_url": "/projects/siat-facturacion-electronica.webp",
      "architecture_diagram_url": "",
      "github_url": "",
      "demo_url": "",
      "video_url": "",
      "featured": false,
      "display_order": 7
    },
    {
      "id": "ab539413-7569-4b0c-a68f-a436421afc06",
      "slug": "atenea-asistente-ia",
      "title": "Atenea: AI assistant on WhatsApp with RAG",
      "summary": "WhatsApp assistant for educational institutions that answers student questions with hybrid search over their own documents and an LLM.",
      "description": "## Context\n\nAtenea is an assistant for students, available on WhatsApp, as a web widget and from a Playground in its admin panel.\n\n## Features\n\n- Text messages and voice notes received through Meta's Cloud API.\n- Menu, administrative procedures, scholarships and schedules per degree program (with the PDF sent along).\n- Open questions answered with RAG: vector search in Qdrant + keyword search in PostgreSQL, merged with RRF.\n- Answers that cite the source document.\n- React + Django panel to upload documents, reindex and debug which chunks the bot used.\n- Public GraphQL API with a site key to embed the chat in any website.",
      "problem": "The same student questions (procedures, schedules, scholarships) kept reaching the offices over and over, and the information was scattered across PDFs and documents per faculty.",
      "solution": "n8n acts only as the transport layer with WhatsApp; the logic lives in a Django panel. On indexing, documents are chunked and vectorized with Ollama (nomic-embed-text) into Qdrant, tagged by faculty and degree program. The LLM is swappable (Gemini, DeepSeek or local Ollama) and only sees the retrieved chunks. Files in MinIO with signed links.",
      "outcome": "All channels share a single use case, so the same question gets the same answer on WhatsApp, web or panel. Demo at chatbot.edqs.online.",
      "stack": [
        "Django",
        "GraphQL",
        "React",
        "n8n",
        "Qdrant",
        "Ollama",
        "PostgreSQL",
        "Redis",
        "MinIO",
        "Docker"
      ],
      "image_url": "/projects/atenea-asistente-ia.webp",
      "architecture_diagram_url": "",
      "github_url": "",
      "demo_url": "https://chatbot.edqs.online",
      "video_url": "",
      "featured": false,
      "display_order": 8
    },
    {
      "id": "ed16a368-719b-4918-a69e-062043675b6e",
      "slug": "ecommerce-spring-boot-angular",
      "title": "E-commerce: Spring Boot + Angular with PayPal",
      "summary": "Online store with a catalog, persistent cart, PayPal payments verified on the backend and a role-based admin panel.",
      "description": "## Context\n\nAn online store deployed at tienda.edqs.online, with a Spring Boot 3 backend (Java 17, hexagonal architecture) and an Angular 16 frontend.\n\n## Features\n\n- Catalog with search, sorting and product detail.\n- Persistent cart and JWT login.\n- PayPal checkout: the backend computes the amount from the order and only confirms it after verifying the payment and its amount with PayPal.\n- Each customer only sees their own orders; management is restricted to the ADMIN role.\n- Product (with image) and category CRUD for administrators.",
      "problem": "A sample e-commerce usually trusts the amount sent by the browser and exposes images directly: two holes that cost money in a real store.",
      "solution": "Domain, use cases and infrastructure kept separate (ports and adapters) with Spring Data JPA, MapStruct and Spring Security + JJWT. Images go to a private MinIO bucket and the backend serves them; Nginx serves the SPA and proxies to the API.",
      "outcome": "In production at tienda.edqs.online with PayPal sandbox, deployed with Docker Compose and a single published port.",
      "stack": [
        "Java",
        "Spring Boot",
        "Angular",
        "PostgreSQL",
        "MinIO",
        "PayPal",
        "JWT",
        "Docker"
      ],
      "image_url": "/projects/ecommerce-spring-boot-angular.webp",
      "architecture_diagram_url": "",
      "github_url": "https://github.com/Elvis-David-Quinteros-Siles/ecommerce-spring-boot-angular",
      "demo_url": "https://tienda.edqs.online",
      "video_url": "",
      "featured": false,
      "display_order": 9
    },
    {
      "id": "32d4f70a-f441-4230-b777-913d5a588501",
      "slug": "house-price-predictor-mlops",
      "title": "House Price Predictor: end-to-end MLOps pipeline",
      "summary": "Sale price estimation for a house in King County (Seattle) with a Gradient Boosting model trained on 21,000 real sales, served by FastAPI and a bilingual Streamlit interface with a map.",
      "description": "## Context\n\nA project from School of Devops' MLOps Bootcamp that I took to production and rebuilt with real data: you place the house on a map of King County (Washington), enter living area, lot size, bedrooms, bathrooms, year, condition, construction grade, view and waterfront, and get an estimated price with a calibrated range. Interface in Spanish and English.\n\n## Pipeline\n\n- Data: 21,613 real sales from 2014-2015 (King County House Sales, CC0); repeated sales of the same house and rows with impossible values are removed.\n- Model and feature selection with 5-fold cross-validation: the winner is a Gradient Boosting on log(price) with coordinates instead of the zipcode, trained with a fixed seed and registered in MLflow.\n- FastAPI API with Pydantic validation, a /model-info endpoint and Prometheus metrics; it rejects locations more than 0.5 km from any sale (lakes, outside the county). Streamlit consumes it over Docker's internal network.",
      "problem": "The original project used 85 sample houses and a model with data leakage (price_per_sqft, derived from the price itself) that showed an R² of 0.995, useless at inference time; the interface also displayed a hard-coded confidence, range and latency.",
      "solution": "I rebuilt it with 21,418 real sales, removed the leakage and chose the model and features by measuring every change with cross-validation: the original configuration performed worse than a linear regression, and moving from the zipcode to map coordinates together with construction grade raised R² from 0.80 to 0.90. Every made-up number in the interface was replaced by a measured one (empirical 90% interval, real latency, metrics served by the API), and training runs inside the multi-stage Dockerfile with a fixed seed, so every build produces the same model.",
      "outcome": "R² 0.89, MAE ≈ $67,000 and a typical error of 12% on the test set (vs. 42% for the baseline), deployed with Docker Compose behind Nginx; the API is not exposed to the Internet, only the interface.",
      "stack": [
        "Python",
        "scikit-learn",
        "MLflow",
        "FastAPI",
        "Streamlit",
        "Prometheus",
        "Docker",
        "Kubernetes"
      ],
      "image_url": "/projects/house-price-predictor-mlops.webp",
      "architecture_diagram_url": "",
      "github_url": "https://github.com/Elvis-David-Quinteros-Siles/house-price-predictor",
      "demo_url": "https://house.edqs.online",
      "video_url": "",
      "featured": false,
      "display_order": 10
    },
    {
      "id": "0d4f59b8-7791-43df-bac2-2a284a641f48",
      "slug": "infraestructura-core-observabilidad",
      "title": "Core infrastructure: event bus and observability",
      "summary": "Cross-cutting services for an ecosystem of systems: RabbitMQ, Prometheus, Alertmanager, Loki, Alloy and Grafana with segmented networks.",
      "description": "## Context\n\nA shared services platform for an organization with many systems: what they all need and none of them should run on its own.\n\n## Components\n\n- RabbitMQ as the shared event bus.\n- Prometheus + Alertmanager for metrics and alerts.\n- Loki + Alloy for centralized logs (Alloy replaces Promtail).\n- Grafana as the unified visualization layer.\n- Read-only proxy for the Docker API.",
      "problem": "The ecosystem had duplicated services without unified monitoring.",
      "solution": "Consolidation into a shared event bus and shared observability, kept apart from storage by blast radius, with Docker networks segmented by purpose.",
      "outcome": "A stable contract for integrating any system (networks by name, not by folder) and centralized visibility into metrics, logs and alerts.",
      "stack": [
        "RabbitMQ",
        "Prometheus",
        "Alertmanager",
        "Grafana",
        "Loki",
        "Alloy",
        "Docker"
      ],
      "image_url": "/projects/infraestructura-core-observabilidad.webp",
      "architecture_diagram_url": "",
      "github_url": "",
      "demo_url": "",
      "video_url": "",
      "featured": false,
      "display_order": 11
    },
    {
      "id": "e112e9f5-a334-4c38-81cc-387179292a8a",
      "slug": "servidor-correo-edqs",
      "title": "Self-hosted mail server for edqs.online",
      "summary": "Self-hosted email in production: Postfix + Dovecot with docker-mailserver, Rspamd, SPF/DKIM/DMARC, Roundcube webmail and SMTP for all my applications.",
      "description": "## Context\n\nA complete mail server for the edqs.online domain, on the same VPS as the rest of the projects. It receives the domain's mail, provides webmail and is the SMTP relay for the applications.\n\n## Components\n\n- docker-mailserver (Postfix + Dovecot): SMTP 25, authenticated submission on 465/587 and IMAPS 993; no POP3 or plaintext IMAP.\n- Rspamd for antispam and DKIM signing (RSA 2048), Fail2ban against brute force.\n- Roundcube at https://mail.edqs.online behind the host's Nginx, with Sieve filters.\n- Let's Encrypt certificate shared with the edge's certbot, mounted read-only.\n- Forwarding with a copy to Gmail via Sieve, with SRS so it passes SPF.",
      "problem": "Blog, store, Stocknova and this portfolio needed to send email (contact, password recovery, orders) from their own domain without landing in spam and without depending on a paid SaaS provider.",
      "solution": "A containerized mail server with full domain authentication: strict SPF (-all), DKIM, DMARC set to quarantine and PTR configured at the VPS provider. Each application has its own no-reply-<app>@edqs.online account on 587, so a leaked credential can be revoked without touching the others. ClamAV deliberately disabled to fit in 8 GB of RAM alongside ~40 containers.",
      "outcome": "Transactional email from four applications sent from the own domain with SPF, DKIM and DMARC aligned, a contacto@ mailbox with webmail and an automatic copy to Gmail, all at zero additional cost.",
      "stack": [
        "docker-mailserver",
        "Postfix",
        "Dovecot",
        "Rspamd",
        "Roundcube",
        "Fail2ban",
        "Let's Encrypt",
        "Docker"
      ],
      "image_url": "/projects/servidor-correo-edqs.webp",
      "architecture_diagram_url": "",
      "github_url": "",
      "demo_url": "https://mail.edqs.online",
      "video_url": "",
      "featured": false,
      "display_order": 12
    },
    {
      "id": "23443c6d-1337-48a0-a37b-0964ece2a87b",
      "slug": "portfolio-microservices",
      "title": "Portfolio Microservices Platform",
      "summary": "This very site: a microservices platform with Nginx, a custom gateway, a REST API in Go, GraphQL in Django and an async pipeline with Celery.",
      "description": "## Context\n\nThe complete platform that serves this portfolio. An Nginx edge routes to a React SPA and a gateway that applies rate limiting with Redis, request-id and CORS before delegating to two backends: Go (REST, reads) and Django (GraphQL, schema owner). The contact form travels Client → Nginx → Gateway → Go → Django → PostgreSQL with asynchronous notification via Celery.",
      "problem": "Static portfolios don't demonstrate real engineering: no contracts between services, no observability, no architecture decisions to defend.",
      "solution": "A microservices architecture with frozen contracts (CONTRACTS.md), a single schema owner (ADR-0003), segmented Docker networks (edge/internal/data), health checks on every container and JSON logs with a request-id propagated end to end.",
      "outcome": "A reproducible system with `docker compose up`: 8 orchestrated containers, continuous deployment with Jenkins and a tangible demo of Clean Architecture applied to something real.",
      "stack": [
        "Go",
        "Django",
        "GraphQL",
        "PostgreSQL",
        "Redis",
        "Celery",
        "Nginx",
        "Docker"
      ],
      "image_url": "/projects/portfolio-microservices.webp",
      "architecture_diagram_url": "",
      "github_url": "https://github.com/Elvis-David-Quinteros-Siles/developer-portfolio",
      "demo_url": "/",
      "video_url": "",
      "featured": false,
      "display_order": 13
    }
  ] satisfies Project[],
  skills: [
    {
      "id": "ce112514-d36b-422c-b32b-9a0a2fa8d8ef",
      "name": "Backend",
      "slug": "backend",
      "display_order": 1,
      "skills": [
        {
          "id": "316ca2af-fba2-4ff4-856a-0bfef4f71f02",
          "name": "Django (DRF, GraphQL)",
          "icon": "simple-icons:django",
          "level": 5,
          "years": 3,
          "description": "Institutional SSO, REST/GraphQL APIs, Celery and an in-house core library (SSO, permissions, auditing)",
          "display_order": 1
        },
        {
          "id": "0018c64f-cdd5-4993-9f51-184b8df85377",
          "name": "REST APIs",
          "icon": "lucide:network",
          "level": 5,
          "years": 4,
          "description": "Integration between ERP modules, institutional systems and external applications",
          "display_order": 2
        },
        {
          "id": "cec9b242-7a3f-436d-a9f8-730bc1cb8976",
          "name": "ASP.NET Core",
          "icon": "simple-icons:dotnet",
          "level": 3,
          "years": 2,
          "description": "RESTful APIs in freelance projects",
          "display_order": 3
        },
        {
          "id": "0a32fd72-00d9-457e-8c20-3af818179593",
          "name": "Laravel",
          "icon": "simple-icons:laravel",
          "level": 3,
          "years": 2,
          "description": "RESTful APIs in freelance projects",
          "display_order": 4
        },
        {
          "id": "19cab94a-d4ac-4c7d-a4a4-e73156c8a278",
          "name": "Spring Boot",
          "icon": "simple-icons:springboot",
          "level": 3,
          "years": 2,
          "description": "RESTful APIs; e-commerce with PayPal payments verified on the backend",
          "display_order": 5
        },
        {
          "id": "4b3ad4c9-65f5-4027-8cf0-8c34e2e5d78a",
          "name": "Nest.js",
          "icon": "simple-icons:nestjs",
          "level": 3,
          "years": 2,
          "description": "RESTful APIs with TypeScript",
          "display_order": 6
        }
      ]
    },
    {
      "id": "dd70dcaa-cc4e-4cb8-9079-7b56374e10a6",
      "name": "Frontend",
      "slug": "frontend",
      "display_order": 2,
      "skills": [
        {
          "id": "4a54d39f-dbea-49c9-aae1-02a5f388e23d",
          "name": "React",
          "icon": "simple-icons:react",
          "level": 4,
          "years": 3,
          "description": "Interfaces for DTIC's systems and personal projects",
          "display_order": 1
        },
        {
          "id": "5f8657fe-b03d-4aa7-8c8c-1bdae2dadac7",
          "name": "Next.js",
          "icon": "simple-icons:nextdotjs",
          "level": 4,
          "years": 2,
          "description": "Frontend of the institutional SSO and the full stack blog",
          "display_order": 2
        },
        {
          "id": "021235a0-3ffd-41cc-af46-e43fff026294",
          "name": "TypeScript",
          "icon": "simple-icons:typescript",
          "level": 4,
          "years": 3,
          "description": "Strict typing on the frontend and in Nest.js",
          "display_order": 3
        },
        {
          "id": "f9cdc676-1257-4649-a76e-69291b3e3277",
          "name": "Angular",
          "icon": "simple-icons:angular",
          "level": 3,
          "years": 2,
          "description": "Admin panel and storefront of the Spring Boot e-commerce",
          "display_order": 4
        }
      ]
    },
    {
      "id": "e55f5521-4bc6-409a-8931-2ceffb59994a",
      "name": "Databases",
      "slug": "databases",
      "display_order": 3,
      "skills": [
        {
          "id": "4e765260-8ce5-4c60-95c6-46f2cb9e9da1",
          "name": "PostgreSQL",
          "icon": "simple-icons:postgresql",
          "level": 5,
          "years": 4,
          "description": "Main database of DTIC's systems; data modeling and query optimization",
          "display_order": 1
        },
        {
          "id": "b30f028c-10a8-4c8a-9e5c-7e772b154a00",
          "name": "SQL Server",
          "icon": "simple-icons:microsoftsqlserver",
          "level": 4,
          "years": 4,
          "description": "ERP Suite Venado and teaching Databases II",
          "display_order": 2
        },
        {
          "id": "08e464be-9602-4384-a974-aa8c9809deb4",
          "name": "MySQL",
          "icon": "simple-icons:mysql",
          "level": 4,
          "years": 3,
          "description": "Freelance projects",
          "display_order": 3
        },
        {
          "id": "182b43df-a450-49ff-bf8d-946f1c6a5517",
          "name": "Redis",
          "icon": "simple-icons:redis",
          "level": 4,
          "years": 2,
          "description": "Sessions, caching and task broker",
          "display_order": 4
        },
        {
          "id": "a75615d6-01dd-40c9-b249-2e72ef32ca97",
          "name": "MongoDB",
          "icon": "simple-icons:mongodb",
          "level": 3,
          "years": 1,
          "description": "ERP Suite Venado integrations",
          "display_order": 5
        },
        {
          "id": "1d1fc732-d14d-4fc0-80d6-3199d045e0e4",
          "name": "Informix",
          "icon": "lucide:database",
          "level": 2,
          "years": 1,
          "description": "Queries on Informix databases",
          "display_order": 6
        }
      ]
    },
    {
      "id": "e19760e4-99cf-4c9b-83bf-ea8d691404ad",
      "name": "DevOps / Infrastructure",
      "slug": "devops",
      "display_order": 4,
      "skills": [
        {
          "id": "46d2516f-cc34-4a64-b72f-78838c4f9aba",
          "name": "Docker",
          "icon": "simple-icons:docker",
          "level": 5,
          "years": 3,
          "description": "Deployments with rootless containers, Compose and multi-stage builds",
          "display_order": 1
        },
        {
          "id": "12916371-85c8-43c1-82bd-79704097fefe",
          "name": "Nginx",
          "icon": "simple-icons:nginx",
          "level": 4,
          "years": 2,
          "description": "Reverse proxy, TLS and service publishing",
          "display_order": 2
        },
        {
          "id": "79ed3f4b-8e2f-4647-98ed-7b8f47265035",
          "name": "RabbitMQ",
          "icon": "simple-icons:rabbitmq",
          "level": 4,
          "years": 1,
          "description": "Event bus shared across DTIC's systems",
          "display_order": 3
        },
        {
          "id": "9366638b-a253-4fe4-989f-f038b596577e",
          "name": "MinIO / SeaweedFS",
          "icon": "lucide:harddrive",
          "level": 4,
          "years": 2,
          "description": "Object storage with presigned URLs and per-system credentials",
          "display_order": 4
        },
        {
          "id": "df1da9bb-841e-4b5b-b258-c310d610b9c6",
          "name": "Observability",
          "icon": "simple-icons:grafana",
          "level": 4,
          "years": 1,
          "description": "Prometheus, Grafana and Loki: metrics, logs and alerts",
          "display_order": 5
        },
        {
          "id": "a6732b17-4de7-43c7-8177-ecdcfa953029",
          "name": "CI/CD",
          "icon": "simple-icons:jenkins",
          "level": 3,
          "years": 1.5,
          "description": "Jenkins, GitLab CI and GitHub Actions",
          "display_order": 6
        },
        {
          "id": "8eaa7af4-3be0-4589-9324-4736c96e7cf1",
          "name": "Kubernetes",
          "icon": "simple-icons:kubernetes",
          "level": 3,
          "years": 1,
          "description": "k3s with GitOps (Argo CD) in personal projects",
          "display_order": 7
        },
        {
          "id": "e25fa651-6c8c-484e-9fa2-e14d1e00a7a3",
          "name": "Cloud (Azure, AWS, GCP)",
          "icon": "lucide:cloud",
          "level": 3,
          "years": 1,
          "description": "Postgraduate diploma in DevSecOps",
          "display_order": 8
        }
      ]
    },
    {
      "id": "bdc23663-8626-4b7e-89da-2c5d9a0835b8",
      "name": "AI and productivity",
      "slug": "ia-automatizacion",
      "display_order": 5,
      "skills": [
        {
          "id": "35a1466b-757d-428a-b2e9-fbbf8db5c8a0",
          "name": "Agent-assisted development",
          "icon": "lucide:bot",
          "level": 5,
          "years": 1.5,
          "description": "Claude Code in day-to-day work, from specification to testing",
          "display_order": 1
        },
        {
          "id": "971233b1-836d-42bf-b675-e229eb94ef23",
          "name": "RAG",
          "icon": "lucide:brain",
          "level": 4,
          "years": 1.5,
          "description": "Institutional WhatsApp chatbot over UAGRM documents",
          "display_order": 2
        },
        {
          "id": "c6d18ee7-2bf4-4c78-8c1c-82118e9d3a0c",
          "name": "LangChain / LangGraph",
          "icon": "lucide:workflow",
          "level": 4,
          "years": 1.5,
          "description": "AI agents for AML triage and an LLM-powered recommender",
          "display_order": 3
        },
        {
          "id": "1de2b54a-3e40-47bf-bf64-b41f8d44516d",
          "name": "Local LLMs (Ollama)",
          "icon": "simple-icons:ollama",
          "level": 3,
          "years": 1.5,
          "description": "Self-hosted models and private embeddings",
          "display_order": 4
        }
      ]
    },
    {
      "id": "339e4a6f-9e77-450b-b9b2-c79bf9ea17b1",
      "name": "Security / Methodologies",
      "slug": "seguridad-metodologias",
      "display_order": 6,
      "skills": [
        {
          "id": "8271bd35-9f43-46f4-a969-8c504a89941e",
          "name": "SSO",
          "icon": "lucide:keyround",
          "level": 5,
          "years": 1,
          "description": "Institutional centralized authentication for 5 systems",
          "display_order": 1
        },
        {
          "id": "872f6f26-1e63-43a3-9cf3-94ae018efe63",
          "name": "2FA",
          "icon": "lucide:shieldcheck",
          "level": 4,
          "years": 1,
          "description": "Two-factor authentication in production",
          "display_order": 2
        },
        {
          "id": "90c8bb24-f1a5-424a-a93e-2def57f61412",
          "name": "JWT / JWE",
          "icon": "lucide:lock",
          "level": 4,
          "years": 2,
          "description": "Token issuance and validation in APIs",
          "display_order": 3
        },
        {
          "id": "743659f4-44ce-4417-9a19-6e67e8597cb5",
          "name": "DevSecOps (SAST, DAST, SCA)",
          "icon": "lucide:shieldcheck",
          "level": 3,
          "years": 1.5,
          "description": "Postgraduate diploma in DevSecOps Essentials",
          "display_order": 4
        },
        {
          "id": "73315348-bcc0-48d1-ac7d-628d428621ab",
          "name": "Scrum",
          "icon": "lucide:users",
          "level": 4,
          "years": 2,
          "description": "Scrum Foundation Professional (SFPC)",
          "display_order": 5
        }
      ]
    }
  ] satisfies SkillCategory[],
  experience: [
    {
      "id": "425f8846-123d-44b2-a541-362d1bfd6161",
      "company": "DTIC, UAGRM",
      "role": "Software Developer",
      "location": "Santa Cruz, Bolivia",
      "start_date": "2026-01-01",
      "end_date": null,
      "description": "Sole owner of the institutional single sign-on (SSO) and developer of several systems built on top of it.",
      "achievements": [
        "Institutional SSO: design, development and maintenance of centralized authentication for 5 systems, with 2FA and more than 900 automated tests.",
        "Teaching Assistants System: reports with chained approval and payroll generation, for about 1,950 teaching assistants across 18 faculties.",
        "Digital Certificates: bulk issuance, automatic email delivery and public QR validation.",
        "AI WhatsApp assistant (RAG) for student questions.",
        "Shared services: centralized file uploads, monitoring and alerts.",
        "Base template and core library to speed up new systems."
      ],
      "tech": [
        "Django",
        "Next.js",
        "PostgreSQL",
        "Redis",
        "RabbitMQ",
        "Docker",
        "Nginx"
      ],
      "display_order": 1
    },
    {
      "id": "b515f115-f64d-4d19-b5bc-ed3de1f7498e",
      "company": "Freelance",
      "role": "Full Stack Developer",
      "location": "Santa Cruz, Bolivia",
      "start_date": "2023-01-01",
      "end_date": null,
      "description": "Developed web and mobile applications, improving functionality and user experience.",
      "achievements": [
        "RESTful APIs with Laravel, ASP.NET Core, Spring Boot and Nest.js.",
        "PostgreSQL, MySQL and SQL Server databases with query optimization, and deployment with Docker."
      ],
      "tech": [
        "Laravel",
        "ASP.NET Core",
        "Spring Boot",
        "Nest.js",
        "PostgreSQL",
        "MySQL",
        "SQL Server",
        "Docker"
      ],
      "display_order": 3
    },
    {
      "id": "4a462776-3d80-4c07-987b-ff43bea42e6c",
      "company": "Grupo Venado · Systems Department",
      "role": "Intern",
      "location": "Santa Cruz, Bolivia",
      "start_date": "2025-03-01",
      "end_date": "2025-09-30",
      "description": "Development on the corporate ERP Suite Venado.",
      "achievements": [
        "Developed new features for the ERP Suite Venado, improving usability and the automation of internal processes.",
        "Implemented RESTful APIs with Django between ERP modules and external applications, optimizing PostgreSQL, SQL Server and MongoDB databases."
      ],
      "tech": [
        "Django",
        "PostgreSQL",
        "SQL Server",
        "MongoDB"
      ],
      "display_order": 2
    },
    {
      "id": "2b3dae8f-2f97-45d4-a7fd-ca5bc2dd5009",
      "company": "Systems Engineering, UAGRM",
      "role": "Teaching Assistant",
      "location": "Montero, Bolivia",
      "start_date": "2023-01-01",
      "end_date": "2025-12-31",
      "description": "Teaching support in Programming I and II (C++), Data Structures (Java, C++) and Databases II (SQL Server, Python, Pandas).",
      "achievements": [
        "Designed hands-on exercises and mentored student projects."
      ],
      "tech": [
        "C++",
        "Java",
        "SQL Server",
        "Python",
        "Pandas"
      ],
      "display_order": 4
    }
  ] satisfies Experience[],
  architecture: [
    {
      "id": "72c4a866-6877-45e1-b295-857d1f0c0a0a",
      "slug": "clean-architecture",
      "title": "Clean Architecture",
      "category": "patterns",
      "description": "## The dependency rule\n\nDependencies point inward: the domain knows nothing about frameworks, databases or transport. Entities and use cases at the center; controllers, ORMs and UIs in the outer rings.\n\n**In this portfolio**: the GraphQL resolvers are thin adapters that delegate to `portfolio/services/` (use cases); the domain doesn't import Strawberry or know about HTTP.",
      "diagram_url": "",
      "display_order": 1
    },
    {
      "id": "10af54e5-66a4-43cf-a268-b248bcd9e523",
      "slug": "ddd",
      "title": "Domain-Driven Design",
      "category": "patterns",
      "description": "## Domain-driven design\n\nBounded contexts with their own ubiquitous language, aggregates that protect invariants and explicit context mapping between teams.\n\n**In this portfolio**: every table without an FK is its own aggregate root; the only compositions (category→skill, project→image) reflect real domain invariants.",
      "diagram_url": "",
      "display_order": 2
    },
    {
      "id": "7cdeff27-7392-431b-a8bd-566bc7fd916e",
      "slug": "hexagonal",
      "title": "Hexagonal Architecture (Ports & Adapters)",
      "category": "patterns",
      "description": "## Ports and adapters\n\nThe core exposes ports (interfaces); the concrete adapters — HTTP, queues, persistence — plug in from the outside. The domain is testable without infrastructure.\n\n**In this portfolio**: `EmailNotifier` is a port with two adapters (structured log and an SMTP stub); switching strategy doesn't touch the Celery task or the domain.",
      "diagram_url": "",
      "display_order": 3
    },
    {
      "id": "51c4abf3-2b63-426b-96e9-e4ec8458bb94",
      "slug": "cqrs",
      "title": "CQRS",
      "category": "patterns",
      "description": "## Separating reads from writes\n\nDifferent models for commands and queries let each side be optimized: the write side protects invariants; the read side serves fast queries.\n\n**In this system**: system-level CQRS (ADR-0003) — Django is the write side and schema owner; go-api is the high-performance read side over the same tables.",
      "diagram_url": "",
      "display_order": 4
    },
    {
      "id": "650e203b-bd04-470f-91ce-ebff8a71ae46",
      "slug": "event-driven",
      "title": "Event-driven architecture",
      "category": "patterns",
      "description": "## Event-based communication\n\nServices publish immutable facts and others react: it decouples them in time, enables independent scaling and leaves an auditable log. It demands idempotency, explicit ordering and careful event schema design.\n\n**In this system**: the contact form enqueues `notify_contact_message` in Redis; the Celery worker processes it with exponential retries without blocking the request.",
      "diagram_url": "",
      "display_order": 5
    },
    {
      "id": "8282bb18-e64a-433f-a992-af69512cd9f9",
      "slug": "kubernetes-cicd",
      "title": "Kubernetes and CI/CD",
      "category": "infra",
      "description": "## Continuous delivery on Kubernetes\n\nPipelines that build immutable images, promote across environments with GitOps and deploy with rolling updates + health probes. Declarative infrastructure (Terraform) and observability as a deployment gate.\n\n**In this system**: non-root containers with health checks, migrations as an ordered startup step and dependencies expressed in the compose file (go-api waits for graphql-api to be healthy).",
      "diagram_url": "",
      "display_order": 6
    }
  ] satisfies ArchitectureTopic[],
  certifications: [
    {
      "id": "8b75b0fe-14f3-46ea-a5fe-826fefa3781a",
      "name": "Data Scientist in Python",
      "issuer": "DataCamp",
      "issue_date": "2025-11-01",
      "expires_at": null,
      "credential_id": "",
      "credential_url": "",
      "badge_url": ""
    },
    {
      "id": "85b84c37-6a1d-47c8-b067-f4d8e3731c7f",
      "name": "Data Engineer in Python",
      "issuer": "DataCamp",
      "issue_date": "2025-05-01",
      "expires_at": null,
      "credential_id": "",
      "credential_url": "",
      "badge_url": ""
    },
    {
      "id": "6d25ec08-d210-44ee-ab48-4c333b414833",
      "name": "Scrum Foundation Professional Certificate (SFPC)",
      "issuer": "Certiprof",
      "issue_date": "2024-01-01",
      "expires_at": null,
      "credential_id": "",
      "credential_url": "",
      "badge_url": ""
    }
  ] satisfies Certification[],
  education: [
    {
      "id": "14d108e5-2d1b-4295-8073-5d50d95a8735",
      "institution": "UAGRM School of Engineering (SOE)",
      "degree": "Postgraduate Diploma",
      "field": "DevSecOps Essentials",
      "start_date": "2025-04-01",
      "end_date": "2025-08-31",
      "description": "Cloud (Azure, AWS, GCP), IaC (Terraform, Ansible), Docker and Kubernetes, CI/CD (GitLab, Jenkins) and DevSecOps (SAST, DAST, SCA)."
    },
    {
      "id": "bfe91fc4-15e2-45f1-85e1-9f65e8ea74d0",
      "institution": "Código Facilito · Udemy",
      "degree": "Courses",
      "field": "Additional training",
      "start_date": "2024-01-01",
      "end_date": "2024-12-31",
      "description": "Professional Python and Docker (Código Facilito); Java and Angular (Udemy)."
    },
    {
      "id": "647370df-de20-4564-86b9-963f5830f3fc",
      "institution": "Universidad Autónoma Gabriel René Moreno (UAGRM)",
      "degree": "Bachelor's degree",
      "field": "Systems Engineering",
      "start_date": "2020-08-01",
      "end_date": "2025-01-31",
      "description": "Teaching assistant from 2023 to 2025 in programming, data structures and databases."
    }
  ] satisfies Education[],
  // El blog aún no está traducido: sin artículos locales
  posts: [],
};
