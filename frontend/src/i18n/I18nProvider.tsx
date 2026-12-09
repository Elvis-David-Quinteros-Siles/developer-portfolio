import { createContext, useContext, useMemo, type ReactNode } from "react";

import type { Locale } from "@/i18n/config";
import { createFormatters, type Formatters } from "@/i18n/format";
import { getMessages, type Messages } from "@/i18n/messages";
import { localizePath } from "@/i18n/routing";

export interface I18nValue {
  locale: Locale;
  /** Mensajes tipados: `t.layout.nav.links.about`. */
  t: Messages;
  /** Ruta interna → ruta pública en el idioma activo. */
  href: (path: string) => string;
  format: Formatters;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value = useMemo<I18nValue>(() => {
    const t = getMessages(locale);
    return {
      locale,
      t,
      href: (path) => localizePath(path, locale),
      format: createFormatters(t.common),
    };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n() debe usarse dentro de <I18nProvider>");
  return value;
}
