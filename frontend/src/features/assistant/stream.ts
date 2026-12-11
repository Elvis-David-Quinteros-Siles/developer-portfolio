import type { Locale } from "@/i18n/config";
import type { AssistantMode } from "@/store/ui";

/** Bloque de datos citable: un proyecto (ref = slug) o una sección de la portada. */
export interface AskSource {
  id: string;
  kind: "project" | "section";
  ref: string;
  label: string;
}

export interface AskDone {
  model: string;
  cached: boolean;
}

export type AskFailure =
  | { kind: "busy"; retryAfter: number }
  | { kind: "invalid" }
  | { kind: "unavailable" }
  | { kind: "interrupted" }
  | { kind: "network" };

interface Handlers {
  onSources: (sources: AskSource[]) => void;
  onDelta: (text: string) => void;
  onDone: (done: AskDone) => void;
  onError: (failure: AskFailure) => void;
}

/**
 * POST /api/v1/assistant y lectura del stream SSE (sources → delta* → done |
 * error). Los fallos antes del primer fragmento llegan como RFC 7807 con su
 * código; los posteriores como evento `error`.
 */
export async function askAssistant(
  { mode, text, locale }: { mode: AssistantMode; text: string; locale: Locale },
  handlers: Handlers,
  signal: AbortSignal,
): Promise<void> {
  let res: Response;
  try {
    res = await fetch(`/api/v1/assistant?lang=${locale}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "text/event-stream" },
      body: JSON.stringify({ mode, text }),
      signal,
    });
  } catch {
    if (!signal.aborted) handlers.onError({ kind: "network" });
    return;
  }

  if (!res.ok || !res.body) {
    if (res.status === 429) {
      const retryAfter = Number.parseInt(res.headers.get("Retry-After") ?? "", 10);
      handlers.onError({ kind: "busy", retryAfter: Number.isFinite(retryAfter) ? retryAfter : 30 });
    } else if (res.status === 422 || res.status === 400) {
      handlers.onError({ kind: "invalid" });
    } else {
      handlers.onError({ kind: "unavailable" });
    }
    return;
  }

  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  let finished = false;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += value;
      // Un evento termina en línea en blanco; el último trozo puede ir a medias
      let sep: number;
      while ((sep = buffer.indexOf("\n\n")) >= 0) {
        const raw = buffer.slice(0, sep);
        buffer = buffer.slice(sep + 2);
        let event = "message";
        let data = "";
        for (const line of raw.split("\n")) {
          if (line.startsWith("event:")) event = line.slice(6).trim();
          else if (line.startsWith("data:")) data += line.slice(5).trim();
        }
        if (!data) continue;
        const payload: unknown = JSON.parse(data);
        if (event === "sources") handlers.onSources(payload as AskSource[]);
        else if (event === "delta") handlers.onDelta((payload as { t: string }).t);
        else if (event === "done") {
          finished = true;
          handlers.onDone(payload as AskDone);
        } else if (event === "error") {
          finished = true;
          handlers.onError({ kind: "interrupted" });
        }
      }
    }
  } catch {
    if (signal.aborted) return;
    finished = true;
    handlers.onError({ kind: "interrupted" });
  }
  if (!finished && !signal.aborted) handlers.onError({ kind: "interrupted" });
}
