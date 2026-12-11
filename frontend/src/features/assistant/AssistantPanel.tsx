import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  BriefcaseBusiness,
  Check,
  Copy,
  CornerDownLeft,
  MessageSquareText,
  RotateCcw,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { Button } from "@/components/ui/button";
import { CITE_PREFIX, linkCitations, sourceHref } from "@/features/assistant/citations";
import {
  CONTACT_PREFILL_EVENT,
  CONTACT_PREFILL_KEY,
  type ContactPrefill,
} from "@/features/assistant/contactPrefill";
import { askAssistant, type AskDone, type AskFailure, type AskSource } from "@/features/assistant/stream";
import { useI18n } from "@/i18n/I18nProvider";
import { lockScroll, scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { useUiStore, type AssistantMode } from "@/store/ui";

const QUESTION_MAX = 500;
const JOB_MAX = 4000;

interface Turn {
  id: number;
  mode: AssistantMode;
  text: string;
  sources: AskSource[];
  answer: string;
  status: "streaming" | "done" | "error";
  error?: AskFailure;
  meta?: AskDone;
  elapsed?: number;
}

/** Nombre corto del modelo para la línea de metadatos ("gpt-oss-120b"). */
const modelLabel = (model: string) => model.split("/").pop() ?? model;

/**
 * Copiloto «Pregúntale a mi portafolio»: preguntas libres o encaje con una
 * vacante, respondidas en streaming por el go-api (POST /api/v1/assistant)
 * solo con el contenido publicado, con citas enlazadas a proyectos y secciones.
 */
export default function AssistantPanel() {
  const { t, href, locale } = useI18n();
  const m = t.assistant;
  const open = useUiStore((s) => s.assistantOpen);
  const mode = useUiStore((s) => s.assistantMode);
  const pending = useUiStore((s) => s.assistantPrompt);
  const close = useUiStore((s) => s.closeAssistant);
  const openAssistant = useUiStore((s) => s.openAssistant);

  const [turns, setTurns] = useState<Turn[]>([]);
  const [question, setQuestion] = useState("");
  const [job, setJob] = useState("");
  const abortRef = useRef<AbortController | null>(null);
  const nextId = useRef(1);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();

  const streaming = turns.some((turn) => turn.status === "streaming");
  const visibleTurns = turns.filter((turn) => turn.mode === mode);
  // En modo vacante, el formulario se muestra hasta que hay un análisis
  const showJobForm = mode === "job" && visibleTurns.length === 0;

  const patch = useCallback((id: number, change: Partial<Turn> | ((turn: Turn) => Partial<Turn>)) => {
    setTurns((all) =>
      all.map((turn) => (turn.id === id ? { ...turn, ...(typeof change === "function" ? change(turn) : change) } : turn)),
    );
  }, []);

  const submit = useCallback(
    (turnMode: AssistantMode, raw: string) => {
      const text = raw.trim();
      if (text.length < 3 || streaming) return;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      const id = nextId.current++;
      const started = performance.now();
      setTurns((all) => [...all, { id, mode: turnMode, text, sources: [], answer: "", status: "streaming" }]);
      if (turnMode === "question") setQuestion("");

      void askAssistant(
        { mode: turnMode, text, locale },
        {
          onSources: (sources) => patch(id, { sources }),
          onDelta: (delta) => patch(id, (turn) => ({ answer: turn.answer + delta })),
          onDone: (meta) =>
            patch(id, { status: "done", meta, elapsed: (performance.now() - started) / 1000 }),
          onError: (error) => patch(id, { status: "error", error }),
        },
        controller.signal,
      );
    },
    [locale, patch, streaming],
  );

  const stop = () => {
    abortRef.current?.abort();
    setTurns((all) =>
      all.map((turn) =>
        turn.status === "streaming"
          ? turn.answer
            ? { ...turn, status: "done" }
            : { ...turn, status: "error", error: { kind: "interrupted" } }
          : turn,
      ),
    );
  };

  // Abrir: recordar el foco, bloquear el scroll, enfocar el campo
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    lockScroll(true);
    const frame = requestAnimationFrame(() => composerRef.current?.focus());
    return () => {
      cancelAnimationFrame(frame);
      lockScroll(false);
      const el = returnFocus.current;
      requestAnimationFrame(() => {
        if (el?.isConnected && el !== document.body) el.focus({ preventScroll: true });
      });
    };
  }, [open]);

  // Pregunta enviada desde fuera (la paleta ⌘K): se lanza al abrir
  useEffect(() => {
    if (!open || !pending) return;
    useUiStore.setState({ assistantPrompt: null });
    submit(mode, pending);
  }, [open, pending, mode, submit]);

  // Seguir el final de la respuesta mientras llega, salvo si el lector subió
  const lastAnswer = turns.at(-1)?.answer;
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 160;
    if (nearBottom) el.scrollTop = el.scrollHeight;
  }, [lastAnswer, turns.length]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== "Tab" || !panelRef.current) return;
    // Trampa de foco: el diálogo es modal
    const focusables = panelRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  /** Enlace a una sección de la portada: cerrar y desplazarse sin recargar. */
  const goToSource = (e: React.MouseEvent, source: AskSource) => {
    if (source.kind !== "section" || !document.getElementById(source.ref)) return;
    e.preventDefault();
    close();
    requestAnimationFrame(() => scrollToSection(source.ref));
  };

  const contactAboutJob = (jobText: string) => {
    const prefill: ContactPrefill = { subject: m.contactSubject, message: m.contactMessage(jobText.slice(0, 3000)) };
    if (document.getElementById("contact")) {
      window.dispatchEvent(new CustomEvent(CONTACT_PREFILL_EVENT, { detail: prefill }));
      close();
      requestAnimationFrame(() => scrollToSection("contact"));
    } else {
      sessionStorage.setItem(CONTACT_PREFILL_KEY, JSON.stringify(prefill));
      window.location.href = href("/#contact");
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[75]" onKeyDown={onKeyDown}>
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-bg/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="absolute inset-x-0 bottom-0 flex h-[92svh] flex-col overflow-hidden rounded-t-2xl border border-line-strong bg-surface shadow-[0_-30px_120px_-30px_rgb(var(--shadow-rgb)/var(--shadow-alpha))] sm:inset-y-3 sm:left-auto sm:right-3 sm:h-auto sm:w-[34rem] sm:rounded-2xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Cabecera */}
            <div className="relative border-b border-line px-5 pb-4 pt-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(60%_100%_at_20%_0%,rgb(var(--accent-rgb)/0.16),transparent)]"
              />
              <div className="relative flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent2 text-on-accent shadow-[0_0_24px_rgb(var(--accent-rgb)/0.35)]">
                  <Sparkles className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 id={titleId} className="font-display text-2xl leading-tight text-ink">
                    {m.title}
                  </h2>
                  <p className="mt-0.5 text-sm text-muted">{m.subtitle}</p>
                </div>
                <Button variant="ghost" size="icon" className="-mr-2 -mt-1 shrink-0" onClick={close} aria-label={m.close}>
                  <X aria-hidden="true" />
                </Button>
              </div>

              <div role="tablist" aria-label={m.title} className="relative mt-4 grid grid-cols-2 gap-1 rounded-xl border border-line bg-sunken p-1">
                {(["question", "job"] as const).map((key) => {
                  const Icon = key === "question" ? MessageSquareText : BriefcaseBusiness;
                  const selected = mode === key;
                  return (
                    <button
                      key={key}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => openAssistant(key)}
                      className={cn(
                        "relative flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                        selected ? "text-ink" : "text-muted hover:text-ink",
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId="assistant-tab"
                          className="absolute inset-0 rounded-lg border border-line-strong bg-raised"
                          transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
                        />
                      )}
                      <Icon className="relative size-4" aria-hidden="true" />
                      <span className="relative">{m.modes[key]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Conversación */}
            <div ref={scrollRef} data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
              {showJobForm ? (
                <JobForm
                  value={job}
                  onChange={setJob}
                  onSubmit={() => submit("job", job)}
                  composerRef={composerRef}
                  disabled={streaming}
                />
              ) : visibleTurns.length === 0 ? (
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-faint">{m.suggestionsTitle}</p>
                  <ul className="mt-3 space-y-2">
                    {m.suggestions.map((s, i) => (
                      <motion.li
                        key={s}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * i + 0.1 }}
                      >
                        <button
                          type="button"
                          onClick={() => submit("question", s)}
                          className="group flex w-full items-center gap-3 rounded-xl border border-line bg-bg/40 px-4 py-3 text-left text-sm text-muted transition-colors hover:border-accent/40 hover:bg-raised hover:text-ink"
                        >
                          <Sparkles className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
                          <span className="flex-1">{s}</span>
                          <ArrowRight className="size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                        </button>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ) : (
                <ol className="space-y-8">
                  {visibleTurns.map((turn) => (
                    <TurnView
                      key={turn.id}
                      turn={turn}
                      onRetry={() => submit(turn.mode, turn.text)}
                      onContact={() => contactAboutJob(turn.text)}
                      goToSource={goToSource}
                    />
                  ))}
                </ol>
              )}
            </div>

            {/* Pie: campo de pregunta, nueva consulta o detener */}
            <div className="border-t border-line bg-surface px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3">
              {streaming ? (
                <Button variant="outline" className="w-full" onClick={stop}>
                  <Square className="size-3.5 fill-current" aria-hidden="true" />
                  {m.stop}
                </Button>
              ) : mode === "question" ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submit("question", question);
                  }}
                  className="flex items-end gap-2 rounded-xl border border-line-strong bg-bg/50 p-1.5 transition-colors focus-within:border-accent/50"
                >
                  <textarea
                    ref={composerRef}
                    rows={1}
                    value={question}
                    maxLength={QUESTION_MAX}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                        e.preventDefault();
                        submit("question", question);
                      }
                    }}
                    placeholder={m.questionPlaceholder}
                    aria-label={m.questionPlaceholder}
                    style={{ outline: "none" }}
                    className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2.5 py-2 text-[0.95rem] text-ink placeholder:text-faint [field-sizing:content] focus-visible:outline-none"
                  />
                  <Button type="submit" size="icon" disabled={question.trim().length < 3} aria-label={m.send}>
                    <ArrowUp aria-hidden="true" />
                  </Button>
                </form>
              ) : !showJobForm ? (
                <Button variant="outline" className="w-full" onClick={() => setTurns((all) => all.filter((x) => x.mode !== "job"))}>
                  <RotateCcw aria-hidden="true" />
                  {m.newChat}
                </Button>
              ) : null}
              <p className="mt-2.5 text-center text-[0.7rem] leading-snug text-faint">{m.disclaimer}</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function JobForm({
  value,
  onChange,
  onSubmit,
  composerRef,
  disabled,
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  composerRef: React.RefObject<HTMLTextAreaElement | null>;
  disabled: boolean;
}) {
  const { t } = useI18n();
  const m = t.assistant;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <p className="text-sm leading-relaxed text-muted">{m.jobIntro}</p>
      <div className="mt-4 rounded-xl border border-line-strong bg-bg/50 transition-colors focus-within:border-accent/50">
        <textarea
          ref={composerRef}
          rows={9}
          value={value}
          maxLength={JOB_MAX}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
              e.preventDefault();
              onSubmit();
            }
          }}
          placeholder={m.jobPlaceholder}
          aria-label={m.jobPlaceholder}
          style={{ outline: "none" }}
          className="block w-full resize-none bg-transparent px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-faint focus-visible:outline-none"
        />
        <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[0.68rem] text-faint">
          <button type="button" className="text-accent hover:underline" onClick={() => onChange(m.jobSampleText)}>
            {m.jobSample}
          </button>
          <span aria-live="polite">{m.counter(value.length, JOB_MAX)}</span>
        </div>
      </div>
      <Button type="submit" size="lg" className="mt-4 w-full" disabled={disabled || value.trim().length < 3}>
        <Sparkles aria-hidden="true" />
        {m.jobSubmit}
        <kbd className="ml-1 hidden items-center gap-0.5 rounded border border-white/25 px-1 font-mono text-[0.65rem] sm:inline-flex">
          ⌘<CornerDownLeft className="size-3" aria-hidden="true" />
        </kbd>
      </Button>
    </form>
  );
}

function TurnView({
  turn,
  onRetry,
  onContact,
  goToSource,
}: {
  turn: Turn;
  onRetry: () => void;
  onContact: () => void;
  goToSource: (e: React.MouseEvent, source: AskSource) => void;
}) {
  const { t, href } = useI18n();
  const m = t.assistant;
  const [copied, setCopied] = useState(false);
  const isStreaming = turn.status === "streaming";

  const { markdown, order } = useMemo(
    () => linkCitations(turn.answer, turn.sources, { streaming: isStreaming }),
    [turn.answer, turn.sources, isStreaming],
  );
  const byId = useMemo(() => new Map(turn.sources.map((s) => [s.id, s])), [turn.sources]);

  const components = useMemo<Components>(
    () => ({
      a: ({ href: target, children }) => {
        if (target?.startsWith(CITE_PREFIX)) {
          const source = byId.get(target.slice(CITE_PREFIX.length));
          if (!source) return null;
          const n = order.indexOf(source.id) + 1;
          return (
            <a
              href={sourceHref(source, href)}
              onClick={(e) => goToSource(e, source)}
              title={source.label}
              aria-label={`${m.sources} ${n}: ${source.label}`}
              className="mx-0.5 inline-flex h-[1.15rem] min-w-[1.15rem] -translate-y-px items-center justify-center rounded-md border border-accent/30 bg-accent/10 px-1 align-middle font-mono text-[0.65rem] font-semibold not-italic text-accent no-underline transition-colors hover:border-accent hover:bg-accent/20"
            >
              {n}
            </a>
          );
        }
        return (
          <a href={target} className="text-accent underline-offset-4 hover:underline">
            {children}
          </a>
        );
      },
    }),
    [byId, order, href, goToSource, m.sources],
  );

  const copy = async () => {
    const plain = turn.answer.replace(/\s*[[【]\s*(?:[PE]\d{1,2}|[ASCD])\s*[\]】]/g, "");
    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // sin permiso de portapapeles: no hay nada que hacer
    }
  };

  const errorText = (e: AskFailure): string => {
    switch (e.kind) {
      case "busy":
        return m.errors.busy(e.retryAfter);
      case "invalid":
        return m.errors.invalid;
      case "unavailable":
        return m.errors.unavailable;
      case "interrupted":
        return m.errors.interrupted;
      case "network":
        return m.errors.network;
    }
  };

  const cited = order.map((id) => byId.get(id)).filter((s): s is AskSource => Boolean(s));

  return (
    <li>
      {/* Lo que preguntó el visitante */}
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-md border border-line bg-raised px-4 py-2.5 text-sm text-ink">
          {turn.mode === "job" ? (
            <>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-faint">{m.jobAsked}</p>
              <p className="mt-1 line-clamp-3 text-muted">{turn.text}</p>
            </>
          ) : (
            turn.text
          )}
        </div>
      </div>

      {/* Respuesta */}
      <div className="mt-4 flex gap-3">
        <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent2 text-on-accent">
          <Sparkles className="size-3.5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1" aria-live={isStreaming ? "polite" : undefined} aria-busy={isStreaming}>
          {isStreaming && !turn.answer ? (
            <p className="flex items-center gap-2 pt-1 text-sm text-muted">
              <span className="assistant-shimmer">{m.thinking}</span>
            </p>
          ) : (
            <AnswerBody markdown={markdown} components={components} streaming={isStreaming} />
          )}

          {turn.status === "error" && turn.error && (
            <div className="mt-3 rounded-xl border border-danger/30 bg-danger/[0.06] px-4 py-3 text-sm text-ink">
              <p>{errorText(turn.error)}</p>
              {turn.error.kind !== "invalid" && (
                <Button variant="outline" size="sm" className="mt-3" onClick={onRetry}>
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  {m.send}
                </Button>
              )}
            </div>
          )}

          {cited.length > 0 && (
            <div className="mt-4">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-faint">{m.sources}</p>
              <ol className="mt-2 flex flex-wrap gap-1.5">
                {cited.map((source, i) => (
                  <li key={source.id}>
                    <a
                      href={sourceHref(source, href)}
                      onClick={(e) => goToSource(e, source)}
                      className="inline-flex max-w-[16rem] items-center gap-1.5 rounded-lg border border-line bg-bg/40 py-1 pl-1 pr-2.5 text-xs text-muted transition-colors hover:border-accent/40 hover:text-ink"
                    >
                      <span className="flex size-4 shrink-0 items-center justify-center rounded bg-accent/15 font-mono text-[0.6rem] font-semibold text-accent">
                        {i + 1}
                      </span>
                      <span className="truncate">{source.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {turn.status === "done" && (
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              {turn.mode === "job" && (
                <Button size="sm" onClick={onContact}>
                  {m.contactCta}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Button>
              )}
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center gap-1.5 text-xs text-faint transition-colors hover:text-ink"
              >
                {copied ? <Check className="size-3.5 text-success" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                {copied ? m.copied : m.copy}
              </button>
              {turn.meta && (
                <span className="font-mono text-[0.65rem] text-faint">
                  {modelLabel(turn.meta.model)}
                  {turn.meta.cached
                    ? ` · ${m.cached}`
                    : turn.elapsed !== undefined && ` · ${turn.elapsed.toFixed(1)} s`}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

function AnswerBody({
  markdown,
  components,
  streaming,
}: {
  markdown: string;
  components: Components;
  streaming: boolean;
}): ReactNode {
  return (
    <div
      className={cn(
        "prose prose-sm dark:prose-invert max-w-none text-[0.92rem] leading-relaxed text-muted",
        "prose-p:my-2 prose-ul:my-2 prose-li:my-1 prose-strong:text-ink prose-li:marker:text-faint",
        streaming && "assistant-caret",
      )}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
