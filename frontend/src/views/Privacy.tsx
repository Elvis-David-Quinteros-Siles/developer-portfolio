import { ArrowLeft } from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

export default function Privacy() {
  const { t, href } = useI18n();
  const m = t.privacy;

  return (
    <article className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6">
      <a
        href={href("/projects/mis-metas")}
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {m.back}
      </a>
      <h1 className="mt-6 font-display text-4xl leading-tight text-ink sm:text-5xl">{m.title}</h1>
      <p className="mt-3 text-sm text-faint">{m.updated}</p>
      {m.sections.map((s) => (
        <section key={s.title} className="mt-10">
          <h2 className="font-display text-2xl text-ink">{s.title}</h2>
          <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
        </section>
      ))}
      <a
        href={href("/#contact")}
        className="mt-4 inline-block text-accent underline underline-offset-4 hover:text-accent2"
      >
        {m.contact}
      </a>
    </article>
  );
}
