import { showcaseImage } from "@/lib/utils";
import type { Project } from "@/types/api";

/** Portada de un proyecto: la subida en el admin o la captura generada. */
export function projectCover(project: Project): string {
  return project.image_url || showcaseImage(project.slug);
}
