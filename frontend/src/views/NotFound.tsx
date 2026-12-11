import { ArrowLeft, TerminalSquare } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";

export default function NotFound({ pathname }: { pathname: string }) {
  const { t, href } = useI18n();
  const m = t.notFound;

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 pb-32 pt-40 sm:px-6">
      <div className="w-full overflow-hidden rounded-xl2 border border-line-strong bg-sunken/95 shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
          <span className="ml-3 font-mono text-xs text-faint">elvis@platform ~ zsh</span>
        </div>
        <div className="space-y-1.5 p-5 font-mono text-[0.8rem] leading-relaxed">
          <p className="break-all">
            <span className="text-accent2">❯ </span>
            <span className="text-ink">curl -i {pathname}</span>
          </p>
          <p className="text-muted">HTTP/1.1 404 Not Found</p>
          <p className="text-muted">content-type: application/problem+json</p>
          <p className="text-danger">404: route not found — try &apos;help&apos;</p>
          <p className="pt-2">
            <span className="text-accent2">❯ </span>
            <span className="animate-blink text-accent" aria-hidden="true">
              ▍
            </span>
          </p>
        </div>
      </div>

      <h1 className="mt-10 text-center font-display text-4xl leading-tight text-ink sm:text-5xl">
        {m.title}
      </h1>
      <p className="mt-3 max-w-md text-center text-muted">
        {m.body}
      </p>
      <p className="mt-2 flex items-center gap-1.5 text-center font-mono text-xs text-faint">
        <TerminalSquare className="size-3.5 text-accent" aria-hidden="true" />
        {m.hint}
      </p>
      <Button asChild className="mt-8">
        <a href={href("/")}>
          <ArrowLeft aria-hidden="true" />
          {m.back}
        </a>
      </Button>
    </div>
  );
}
