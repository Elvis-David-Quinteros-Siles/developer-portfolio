import { create } from "zustand";

interface UiState {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  /** Paleta de comandos (⌘K). */
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
}

/** Estado UI global (menú móvil y paleta de comandos). */
export const useUiStore = create<UiState>((set) => ({
  mobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  toggleMobileMenu: () => set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),
  paletteOpen: false,
  setPaletteOpen: (open) => set({ paletteOpen: open, mobileMenuOpen: false }),
}));
