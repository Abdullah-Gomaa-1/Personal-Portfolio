import { create } from "zustand";

const useUiStore = create((set) => ({
  isMobileMenuOpen: false,
  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),

  activeSection: "home",
  setActiveSection: (section) => set({ activeSection: section }),

  activeCategory: "All",
  setActiveCategory: (category) => set({ activeCategory: category }),
}));

export default useUiStore;