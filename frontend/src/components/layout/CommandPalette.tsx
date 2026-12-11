import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Copy,
  CornerDownLeft,
  FileDown,
  FlaskConical,
  FolderGit2,
  Github,
  Hash,
  Languages,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { LAB_DEMOS } from "@/components/sections/labDemos";
import { GITHUB_PROJECTS_URL } from "@/content/links";
import { useProfile, useProjects } from "@/hooks/usePortfolioData";
import { LOCALES } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import type { Messages } from "@/i18n/messages";
import { localizePath } from "@/i18n/routing";
import { lockScroll, scrollToSection } from "@/lib/scroll";
import { getTheme, setTheme, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/ui";

type GroupKey = keyof Messages["palette"]["groups"];
type SectionKey = keyof Messages["palette"]["sections"];

interface Item {
  id: string;
  group: GroupKey;
  label: string;
  /** Texto secundario (stack del proyecto, dominio del enlace…). */
  detail?: string;
  /** Sinónimos para la búsqueda, en ambos idiomas. */
  keywords?: string;
  icon: LucideIcon;
  /** true = la paleta se queda abierta (para mostrar una confirmación). */
  run: () => void | boolean;
}

/** Secciones de la portada, en orden, con sinónimos para buscar. */
const SECTIONS: ReadonlyArray<{ id: string; key: SectionKey; keywords: string }> = [
  { id: "hero", key: "hero", keywords: "inicio home top portada" },
  { id: "system", key: "system", keywords: "tour mapa plataforma microservicios live vivo" },
  { id: "services", key: "services", keywords: "servicios services ayuda help ofrezco" },
  { id: "experience", key: "experience", keywords: "experiencia trabajo trayectoria work jobs cv" },
  { id: "projects", key: "projects", keywords: "proyectos portfolio casos work" },
  { id: "lab", key: "lab", keywords: "demos laboratorio lab probar try ia ai mlops ar" },
  { id: "skills", key: "skills", keywords: "stack tecnologias skills herramientas tools" },
  { id: "architecture", key: "architecture", keywords: "arquitectura ddd clean hexagonal cqrs terminal" },
  { id: "about", key: "about", keywords: "sobre mi about historia bio filosofia" },
  { id: "certifications", key: "certifications", keywords: "certificaciones certificados scrum cursos" },
  { id: "education", key: "education", keywords: "educacion universidad estudios idiomas languages" },
  { id: "contact", key: "contact", keywords: "contacto contact hablemos email mensaje hire contratar" },
];

/** Minúsculas y sin tildes: "Educación" y "educacion" son lo mismo. */
const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Puntuación simple y predecible: prefijo > inicio de palabra > contiene > sinónimo > difusa. */
function score(item: Item, q: string): number {
  if (!q) return 1;
  const label = normalize(item.label);
  if (label.startsWith(q)) return 5;
  if (label.split(/[\s:·\-/]+/).some((w) => w.startsWith(q))) return 4;
  if (label.includes(q)) return 3;
  const extra = normalize(`${item.detail ?? ""} ${item.keywords ?? ""}`);
  if (extra.split(/[\s,·]+/).some((w) => w.startsWith(q))) return 2;
  if (extra.includes(q)) return 1.5;
  // Subsecuencia: "rcm" encuentra "Anime Recommender"
  let i = 0;
  for (const ch of label) if (ch === q[i]) i++;
  return i === q.length ? 0.5 : 0;
}

/** Resalta la primera coincidencia literal dentro de la etiqueta. */
function highlight(label: string, q: string): ReactNode {
  if (!q) return label;
  const text = normalize(label);
  // Preferir el inicio de una palabra ("agentes de IA") a un trozo interior ("Tr-ia-ge")
  const wordStart = new RegExp(`(^|[\\s:·\\-/(])${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).exec(text);
  const at = wordStart ? wordStart.index + wordStart[1]!.length : text.indexOf(q);
  if (at < 0) return label;
  return (
    <>
      {label.slice(0, at)}
      <mark className="rounded-sm bg-accent/15 text-accent">{label.slice(at, at + q.length)}</mark>
      {label.slice(at + q.length)}
    </>
  );
}

const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/** Atajo legible para la plataforma actual (solo en cliente). */
export function useShortcutLabel() {
  const [label, setLabel] = useState("Ctrl K");
  useEffect(() => setLabel(isMac() ? "⌘K" : "Ctrl K"), []);
  return label;
}

/**
 * Paleta de comandos: ⌘K / Ctrl+K o "/" la abren desde cualquier página.
 * Salta a cualquier sección o proyecto y ejecuta acciones (copiar email, CV,
 * tema, idioma). Patrón ARIA combobox + listbox: el foco se queda en el
 * campo y las flechas mueven la opción activa (aria-activedescendant).
 */
export function CommandPalette({ pathname }: { pathname: string }) {
  const { t, href, locale } = useI18n();
  const m = t.palette;
  const open = useUiStore((s) => s.paletteOpen);
  const setOpen = useUiStore((s) => s.setPaletteOpen);
  const openAssistant = useUiStore((s) => s.openAssistant);
  const { data: projects } = useProjects();
  const { data: profile } = useProfile();

  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const [theme, setThemeState] = useState<Theme>("dark");
  const [available, setAvailable] = useState<Set<string>>(new Set());
  // El portal solo existe en cliente; el HTML del servidor no lo incluye
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const baseId = useId();
  const optionId = (i: number) => `${baseId}-opt-${i}`;

  // Atajos globales
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "");
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!useUiStore.getState().paletteOpen);
      } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  // Al abrir: recordar el foco, bloquear el scroll y ver qué secciones hay en esta página
  useEffect(() => {
    if (!open) return;
    // Sin autoFocus: así se guarda el foco previo (el botón, la página) antes de moverlo
    returnFocus.current = document.activeElement as HTMLElement | null;
    // Foco inmediato (el diálogo ya está en el DOM): ni una tecla se pierde
    const input = inputRef.current;
    input?.focus();
    const focusFrame = requestAnimationFrame(() => {
      if (!input) inputRef.current?.focus();
    });
    setQuery("");
    setActive(0);
    setCopied(false);
    setThemeState(getTheme());
    setAvailable(new Set(SECTIONS.filter((s) => document.getElementById(s.id)).map((s) => s.id)));
    lockScroll(true);
    return () => {
      cancelAnimationFrame(focusFrame);
      lockScroll(false);
      // Devolver el foco salvo que la acción lo haya movido a otra parte (una
      // sección). Si seguía en el campo (el diálogo aún anima su salida), se
      // suelta: un "/" posterior debe abrir la paleta, no escribirse ahí.
      const el = returnFocus.current;
      if (input && document.activeElement === input) input.blur();
      requestAnimationFrame(() => {
        const focusLost = !document.activeElement || document.activeElement === document.body;
        if (focusLost && el && el.isConnected && el !== document.body) el.focus({ preventScroll: true });
      });
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), [setOpen]);

  const items = useMemo<Item[]>(() => {
    const go = (url: string) => () => {
      window.location.href = url;
    };
    const openTab = (url: string) => () => {
      window.open(url, "_blank", "noopener,noreferrer");
    };
    const otherLocale = LOCALES.find((l) => l !== locale) ?? locale;

    const sections: Item[] = SECTIONS.map((s) => ({
      id: `section-${s.id}`,
      group: "sections",
      label: m.sections[s.key],
      keywords: s.keywords,
      icon: Hash,
      run: () => {
        // En la portada se desplaza; en otra página navega a la portada con el ancla
        if (available.has(s.id)) {
          close();
          // Tras cerrar (y desbloquear el scroll) para que Lenis pueda moverse
          requestAnimationFrame(() => scrollToSection(s.id));
        } else go(href(`/#${s.id}`))();
      },
    }));
    sections.push({
      id: "section-blog",
      group: "sections",
      label: m.sections.blog,
      keywords: "blog articulos posts notas writing",
      icon: Hash,
      run: go(href("/blog")),
    });

    // Demos del laboratorio: el ancla abre su pestaña (lo resuelve <Lab />)
    const demoItems: Item[] = LAB_DEMOS.map((d) => ({
      id: `demo-${d.id}`,
      group: "demos",
      label: t.lab.items[d.key],
      detail: m.demoDetail,
      keywords: d.keywords,
      icon: FlaskConical,
      run: () => {
        if (available.has("lab")) {
          close();
          requestAnimationFrame(() => {
            window.location.hash = d.id;
          });
        } else go(href(`/#${d.id}`))();
      },
    }));

    const projectItems: Item[] = projects.map((p) => ({
      id: `project-${p.slug}`,
      group: "projects",
      label: p.title,
      detail: p.stack.slice(0, 3).join(" · "),
      keywords: p.stack.join(" "),
      icon: FolderGit2,
      run: go(href(`/projects/${p.slug}`)),
    }));

    const actions: Item[] = [
      {
        id: "action-copy-email",
        group: "actions",
        label: copied ? m.actions.copied : m.actions.copyEmail,
        detail: profile.email,
        keywords: "email correo mail copiar copy",
        icon: Copy,
        run: () => {
          void navigator.clipboard?.writeText(profile.email).then(() => {
            setCopied(true);
            window.setTimeout(close, 900);
          });
          return true;
        },
      },
      {
        id: "action-cv",
        group: "actions",
        label: m.actions.downloadCv,
        keywords: "cv resume curriculum pdf descargar download",
        icon: FileDown,
        run: () => {
          const a = document.createElement("a");
          a.href = t.layout.nav.cvHref;
          a.download = "";
          a.click();
        },
      },
      {
        id: "action-mail",
        group: "actions",
        label: m.actions.writeEmail,
        keywords: "email correo mail escribir write mailto",
        icon: Mail,
        run: go(`mailto:${profile.email}`),
      },
      {
        id: "action-theme",
        group: "actions",
        label: theme === "dark" ? m.actions.toLight : m.actions.toDark,
        keywords: "tema theme modo mode claro oscuro light dark",
        icon: theme === "dark" ? Sun : Moon,
        run: () => setTheme(theme === "dark" ? "light" : "dark"),
      },
      {
        id: "action-language",
        group: "actions",
        label: m.actions.switchLanguage,
        keywords: "idioma language english espanol ingles spanish",
        icon: Languages,
        run: () => {
          window.location.href = localizePath(pathname, otherLocale) + window.location.hash;
        },
      },
    ];

    const links: Item[] = [
      profile.github_url && {
        id: "link-github",
        group: "links" as const,
        label: m.links.github,
        detail: profile.github_url.replace(/^https?:\/\//, ""),
        keywords: "github codigo code repos",
        icon: Github,
        run: openTab(profile.github_url),
      },
      {
        id: "link-github-projects",
        group: "links" as const,
        label: m.links.githubProjects,
        detail: GITHUB_PROJECTS_URL.replace(/^https?:\/\//, ""),
        keywords: "github codigo code repos proyectos",
        icon: Github,
        run: openTab(GITHUB_PROJECTS_URL),
      },
      profile.linkedin_url && {
        id: "link-linkedin",
        group: "links" as const,
        label: m.links.linkedin,
        detail: profile.linkedin_url.replace(/^https?:\/\/(www\.)?/, ""),
        keywords: "linkedin perfil profile red",
        icon: Linkedin,
        run: openTab(profile.linkedin_url),
      },
    ].filter(Boolean) as Item[];

    const aiItems: Item[] = [
      {
        id: "ai-open",
        group: "ai",
        label: t.assistant.paletteOpen,
        keywords: "ia ai asistente assistant chat preguntar ask copiloto llm gpt",
        icon: Sparkles,
        run: () => openAssistant("question"),
      },
      {
        id: "ai-job",
        group: "ai",
        label: t.assistant.paletteJob,
        keywords: "vacante job puesto encaje fit reclutador recruiter oferta hiring empleo",
        icon: BriefcaseBusiness,
        run: () => openAssistant("job"),
      },
    ];

    return [...aiItems, ...sections, ...demoItems, ...projectItems, ...actions, ...links];
  }, [m, projects, profile, available, copied, theme, href, locale, pathname, t.layout.nav.cvHref, t.lab.items, t.assistant, openAssistant, close]);

  const q = normalize(query.trim());
  const results = useMemo(() => {
    const order: GroupKey[] = ["ai", "sections", "demos", "projects", "actions", "links"];
    const scored = items
      .map((item) => ({ item, s: score(item, q) }))
      .filter((r) => r.s > 0);
    const groups = order.map((g) => {
      const rows = scored.filter((r) => r.item.group === g).sort((a, b) => b.s - a.s);
      return { rows, best: rows[0]?.s ?? 0 };
    });
    // Con búsqueda, el grupo con la mejor coincidencia va primero: una
    // coincidencia difusa en "Secciones" no debe tapar la exacta en "Acciones"
    if (q) groups.sort((a, b) => b.best - a.best);
    const found = groups.flatMap((g) => g.rows.map((r) => r.item));

    // Cualquier texto se puede preguntar a la IA. Si parece una pregunta
    // (signo de interrogación o varias palabras) va primero; si no, al final.
    const asked = query.trim();
    if (asked.length < 3) return found;
    const ask: Item = {
      id: "ai-ask",
      group: "ai",
      label: t.assistant.paletteAsk(asked),
      icon: Sparkles,
      run: () => openAssistant("question", asked),
    };
    const looksLikeQuestion = /[?¿]/.test(asked) || asked.split(/\s+/).length >= 3;
    return looksLikeQuestion || found.length === 0 ? [ask, ...found] : [...found, ask];
  }, [items, q, query, t.assistant, openAssistant]);

  useEffect(() => setActive(0), [q]);

  // Mantener visible la opción activa al navegar con flechas
  useEffect(() => {
    document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const runItem = (item: Item | undefined) => {
    if (!item) return;
    const keepOpen = item.run();
    if (!keepOpen) close();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const n = results.length;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (n) setActive((i) => (i + 1) % n);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (n) setActive((i) => (i - 1 + n) % n);
        break;
      case "Home":
        if (!query) {
          e.preventDefault();
          setActive(0);
        }
        break;
      case "End":
        if (!query) {
          e.preventDefault();
          setActive(Math.max(0, n - 1));
        }
        break;
      case "Enter":
        e.preventDefault();
        runItem(results[active]);
        break;
      case "Escape":
        e.preventDefault();
        close();
        break;
      case "Tab":
        // Diálogo modal con un único control: el foco no sale
        e.preventDefault();
        break;
    }
  };

  if (!mounted) return null;

  let lastGroup: GroupKey | null = null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center px-3 pt-[12vh] sm:px-4">
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-bg/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={close}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={m.dialogLabel}
            className="relative flex max-h-[min(34rem,76vh)] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_40px_120px_-30px_rgb(var(--shadow-rgb)/var(--shadow-alpha)),0_0_0_1px_rgb(var(--accent-rgb)/0.12)]"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="size-4 shrink-0 text-faint" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls={`${baseId}-list`}
                aria-activedescendant={results[active] ? optionId(active) : undefined}
                aria-autocomplete="list"
                aria-label={m.placeholder}
                placeholder={m.placeholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                spellCheck={false}
                autoComplete="off"
                // El :focus-visible global (sin capa) gana a las utilidades: el
                // foco ya lo indican el cursor y la opción activa del diálogo
                style={{ outline: "none" }}
                className="h-14 w-full bg-transparent text-[0.95rem] text-ink outline-none placeholder:text-faint focus-visible:outline-none"
              />
              <kbd className="hidden shrink-0 rounded-md border border-line px-1.5 py-0.5 font-mono text-[0.65rem] text-faint sm:block">
                esc
              </kbd>
            </div>

            <div
              ref={listRef}
              id={`${baseId}-list`}
              role="listbox"
              aria-label={m.dialogLabel}
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain p-2"
            >
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm text-ink">{m.empty(query.trim())}</p>
                  <p className="mt-1 text-sm text-faint">{m.emptyHint}</p>
                </div>
              ) : (
                results.map((item, i) => {
                  const header = item.group !== lastGroup ? m.groups[item.group] : null;
                  lastGroup = item.group;
                  const Icon = item.icon;
                  const selected = i === active;
                  return (
                    <div key={item.id}>
                      {header && (
                        <p
                          role="presentation"
                          className="px-3 pb-1.5 pt-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-faint first:pt-1"
                        >
                          {header}
                        </p>
                      )}
                      <div
                        id={optionId(i)}
                        role="option"
                        aria-selected={selected}
                        onPointerMove={() => !selected && setActive(i)}
                        onClick={() => runItem(item)}
                        className={cn(
                          "relative flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors duration-100",
                          selected ? "bg-raised text-ink" : "text-muted",
                        )}
                      >
                        {selected && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-gradient-to-b from-violet to-accent2"
                          />
                        )}
                        <span
                          className={cn(
                            "flex size-7 shrink-0 items-center justify-center rounded-md border transition-colors",
                            selected ? "border-accent/40 bg-accent/10 text-accent" : "border-line text-faint",
                          )}
                        >
                          <Icon className="size-3.5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1 truncate">
                          <span className={selected ? "text-ink" : "text-ink/90"}>
                            {highlight(item.label, q)}
                          </span>
                          {item.detail && (
                            <span className="ml-2 font-mono text-[0.7rem] text-faint">{item.detail}</span>
                          )}
                        </span>
                        {selected && (
                          <ArrowRight className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-2.5 font-mono text-[0.65rem] text-faint">
              <span className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-line px-1">↑</kbd>
                  <kbd className="rounded border border-line px-1">↓</kbd>
                  {m.hints.navigate}
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="flex items-center rounded border border-line px-1 py-px">
                    <CornerDownLeft className="size-2.5" aria-hidden="true" />
                  </kbd>
                  {m.hints.open}
                </span>
                <span className="hidden items-center gap-1 sm:flex">
                  <kbd className="rounded border border-line px-1">esc</kbd>
                  {m.hints.close}
                </span>
              </span>
              <span aria-live="polite">{m.resultsCount(results.length)}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
