import type { Messages } from "@/i18n/messages";

/**
 * Formateo de fechas por idioma. Los nombres de mes salen del catálogo y no de
 * Intl a propósito: el ICU de Node y el del navegador no siempre coinciden
 * ("sep" / "sept") y esa diferencia rompería la hidratación.
 */
export interface Formatters {
  /** "2023-04-01" → "abr 2023" / "Apr 2023"; null → "Actualidad" / "Present". */
  month(date: string | null): string;
  /** "2024-05-12T..." → "12 may 2024" / "12 May 2024". */
  date(date: string): string;
}

export function createFormatters({ monthsShort, present }: Messages["common"]): Formatters {
  const parse = (value: string) => {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  };
  const monthName = (d: Date) => monthsShort[d.getUTCMonth()] ?? "";

  return {
    month(value) {
      if (!value) return present;
      const d = parse(value);
      return d ? `${monthName(d)} ${d.getUTCFullYear()}` : value;
    },
    date(value) {
      const d = parse(value);
      return d ? `${d.getUTCDate()} ${monthName(d)} ${d.getUTCFullYear()}` : value;
    },
  };
}
