import { create } from "zustand";

const STORAGE_KEY = "portfolio-ui-state";

function loadInitialState() {
  if (typeof window === "undefined") {
    return { theme: "dark", lang: "en", activeSection: "home" };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { theme: "dark", lang: "en", activeSection: "home" };
    const parsed = JSON.parse(raw);
    return {
      theme: parsed.theme === "light" ? "light" : "dark",
      lang: parsed.lang === "ar" ? "ar" : "en",
      activeSection: "home",
    };
  } catch {
    return { theme: "dark", lang: "en", activeSection: "home" };
  }
}

function persistState(theme, lang) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme, lang }));
  } catch {
    // Ignore storage quota errors
  }
}

const initial = loadInitialState();

const useUiStore = create((set, get) => ({
  activeSection: initial.activeSection,
  theme: initial.theme,
  lang: initial.lang,

  setActiveSection: (section) => set({ activeSection: section }),

  toggleTheme: () => {
    const nextTheme = get().theme === "dark" ? "light" : "dark";
    persistState(nextTheme, get().lang);
    set({ theme: nextTheme });
  },

  setLang: (lang) => {
    const nextLang = lang === "ar" ? "ar" : "en";
    persistState(get().theme, nextLang);
    set({ lang: nextLang });
  },

  toggleLang: () => {
    const nextLang = get().lang === "en" ? "ar" : "en";
    persistState(get().theme, nextLang);
    set({ lang: nextLang });
  },
}));

export default useUiStore;