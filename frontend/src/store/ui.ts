import { create } from "zustand";

interface UiState {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  /** Paleta de comandos (⌘K). */
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  /** Asistente IA: abierto, modo y una pregunta que enviar al abrir. */
  assistantOpen: boolean;
  assistantMode: AssistantMode;
  assistantPrompt: string | null;
  openAssistant: (mode?: AssistantMode, prompt?: string) => void;
  closeAssistant: () => void;
}

export type AssistantMode = "question" | "job";

/** Estado UI global (menú móvil, paleta de comandos y asistente IA). */
export const useUiStore = create<UiState>((set) => ({
  mobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  toggleMobileMenu: () => set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),
  paletteOpen: false,
  setPaletteOpen: (open) => set({ paletteOpen: open, mobileMenuOpen: false }),
  assistantOpen: false,
  assistantMode: "question",
  assistantPrompt: null,
  openAssistant: (mode = "question", prompt) =>
    set({
      assistantOpen: true,
      assistantMode: mode,
      assistantPrompt: prompt ?? null,
      paletteOpen: false,
      mobileMenuOpen: false,
    }),
  closeAssistant: () => set({ assistantOpen: false, assistantPrompt: null }),
}));
