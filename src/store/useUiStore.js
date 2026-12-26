import { create } from "zustand";

const STORAGE_KEY = "portfolio_ui_state_v2";
const INTRO_SESSION_KEY = "portfolio_intro_seen_v1";

function readInitialState() {
  if (typeof window === "undefined") {
    return { lang: "en", theme: "dark", introSeen: false };
  }

  let lang = "en";
  let theme = "dark";
  let introSeen = false;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      lang = parsed.lang === "ar" ? "ar" : "en";
      theme = parsed.theme === "light" ? "light" : "dark";
    }
  } catch {
    // Ignore storage read errors
  }

  try {
    introSeen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
  } catch {
    introSeen = false;
  }

  return { lang, theme, introSeen };
}

function applyDocumentState(lang, theme) {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  html.classList.toggle("light", theme === "light");
}

const initial = readInitialState();
applyDocumentState(initial.lang, initial.theme);

const useUiStore = create((set, get) => ({
  lang: initial.lang,
  theme: initial.theme,
  introSeen: initial.introSeen,

  markIntroSeen: () => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore session storage errors
    }
    set({ introSeen: true });
  },

  replayIntro: () => {
    try {
      window.sessionStorage.removeItem(INTRO_SESSION_KEY);
    } catch {
      // Ignore session storage errors
    }
    set({ introSeen: false });
  },

  setLang: (lang) => {
    const nextLang = lang === "ar" ? "ar" : "en";
    const { theme } = get();
    applyDocumentState(nextLang, theme);
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ lang: nextLang, theme })
      );
    } catch {
      // Ignore storage quota errors
    }
    set({ lang: nextLang });
  },

  toggleLang: () => {
    const next = get().lang === "en" ? "ar" : "en";
    get().setLang(next);
  },

  setTheme: (theme, origin) => {
    const nextTheme = theme === "light" ? "light" : "dark";
    const { lang } = get();

    const commit = () => {
      applyDocumentState(lang, nextTheme);
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ lang, theme: nextTheme })
        );
      } catch {
        // Ignore storage quota errors
      }
      set({ theme: nextTheme });
    };

    if (
      typeof document === "undefined" ||
      typeof document.startViewTransition !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      commit();
      return;
    }

    const root = document.documentElement;
    if (origin && typeof origin.x === "number" && typeof origin.y === "number") {
      const maxR = Math.hypot(
        Math.max(origin.x, window.innerWidth - origin.x),
        Math.max(origin.y, window.innerHeight - origin.y)
      );
      root.style.setProperty("--theme-x", `${origin.x}px`);
      root.style.setProperty("--theme-y", `${origin.y}px`);
      root.style.setProperty("--theme-r", `${Math.ceil(maxR)}px`);
    }

    root.classList.add("theme-transitioning");
    try {
      const transition = document.startViewTransition(commit);
      transition.finished.finally(() => {
        root.classList.remove("theme-transitioning");
      });
    } catch {
      root.classList.remove("theme-transitioning");
      commit();
    }
  },

  toggleTheme: (origin) => {
    const next = get().theme === "dark" ? "light" : "dark";
    get().setTheme(next, origin);
  },
}));

export default useUiStore;