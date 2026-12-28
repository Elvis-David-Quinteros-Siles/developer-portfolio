import type { Locale } from "@/i18n/config";
import { about } from "@/i18n/messages/about";
import { amlMlops } from "@/i18n/messages/amlMlops";
import { anime } from "@/i18n/messages/anime";
import { architecture } from "@/i18n/messages/architecture";
import { assistant } from "@/i18n/messages/assistant";
import { blog } from "@/i18n/messages/blog";
import { blogPlatform } from "@/i18n/messages/blogPlatform";
import { certifications } from "@/i18n/messages/certifications";
import { common } from "@/i18n/messages/common";
import { contact } from "@/i18n/messages/contact";
import { conversion } from "@/i18n/messages/conversion";
import { education } from "@/i18n/messages/education";
import { experience } from "@/i18n/messages/experience";
import { hero } from "@/i18n/messages/hero";
import { holo } from "@/i18n/messages/holo";
import { lab } from "@/i18n/messages/lab";
import { languages } from "@/i18n/messages/languages";
import { layout } from "@/i18n/messages/layout";
import { liveSystem } from "@/i18n/messages/liveSystem";
import { notFound } from "@/i18n/messages/notFound";
import { pages } from "@/i18n/messages/pages";
import { palette } from "@/i18n/messages/palette";
import { pokemon } from "@/i18n/messages/pokemon";
import { privacy } from "@/i18n/messages/privacy";
import { projectDetail } from "@/i18n/messages/projectDetail";
import { projects } from "@/i18n/messages/projects";
import { services } from "@/i18n/messages/services";
import { skills } from "@/i18n/messages/skills";
import { stockNova } from "@/i18n/messages/stockNova";
import { systemDiagram } from "@/i18n/messages/systemDiagram";
import { terminal } from "@/i18n/messages/terminal";

/**
 * Registro de catálogos por namespace (uno por sección o vista). Cada
 * namespace vive en su propio archivo con todos sus idiomas juntos: al tocar
 * un texto se ven sus traducciones al lado y no hay archivos gigantes.
 */
const catalogs = {
  about,
  amlMlops,
  anime,
  architecture,
  assistant,
  blog,
  blogPlatform,
  certifications,
  common,
  contact,
  conversion,
  education,
  experience,
  hero,
  holo,
  lab,
  languages,
  layout,
  liveSystem,
  notFound,
  pages,
  palette,
  pokemon,
  privacy,
  projectDetail,
  projects,
  services,
  skills,
  stockNova,
  systemDiagram,
  terminal,
} as const;

type Catalogs = typeof catalogs;

export type Messages = { [N in keyof Catalogs]: Catalogs[N][Locale] };

const cache = new Map<Locale, Messages>();

/** Todos los mensajes de un idioma, agrupados por namespace (memoizado). */
export function getMessages(locale: Locale): Messages {
  let messages = cache.get(locale);
  if (!messages) {
    messages = Object.fromEntries(
      Object.entries(catalogs).map(([ns, catalog]) => [ns, catalog[locale]]),
    ) as Messages;
    cache.set(locale, messages);
  }
  return messages;
}
