/**
 * Puente entre el asistente y el formulario de contacto: «Hablar sobre este
 * puesto» rellena asunto y mensaje. En la portada viaja como evento; desde
 * otra página, por sessionStorage hasta que el formulario se monta.
 */
export const CONTACT_PREFILL_EVENT = "app:contact-prefill";
export const CONTACT_PREFILL_KEY = "contact-prefill";

export interface ContactPrefill {
  subject: string;
  message: string;
}

/** Carga anticipada del panel (al pasar el ratón por un disparador). */
export const loadAssistantPanel = () => import("@/features/assistant/AssistantPanel");
