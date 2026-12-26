import { useEffect, useState } from "react";
import { FiSun, FiMoon, FiRotateCcw, FiMenu, FiX } from "react-icons/fi";
import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

const SECTION_IDS = ["hero", "about", "services", "projects", "contact"];

function Navbar() {
  const lang = useUiStore((s) => s.lang);
  const theme = useUiStore((s) => s.theme);
  const toggleLang = useUiStore((s) => s.toggleLang);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  const replayIntro = useUiStore((s) => s.replayIntro);

  const [activeSection, setActiveSection] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = translations[lang] || translations.en;
  const chapters = t.nav.chapters;

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    );
    if (!elements.length) return;

    const updateActiveFromScroll = () => {
      setScrolled(window.scrollY > 24);
      const marker = window.scrollY + window.innerHeight * 0.35;
      let currentIndex = 0;

      elements.forEach((el, index) => {
        if (el.offsetTop <= marker) {
          currentIndex = index;
        }
      });

      setActiveSection(currentIndex);
    };

    const observer = new IntersectionObserver(
      () => {
        updateActiveFromScroll();
      },
      {
        root: null,
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    updateActiveFromScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveFromScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const handleThemeClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  const handleSelectSection = (index) => {
    const id = SECTION_IDS[index];
    const target = document.getElementById(id);
    setActiveSection(index);
    setMobileMenuOpen(false);

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <header
      dir="ltr"
      className="fixed top-2.5 sm:top-4 inset-x-0 z-40 px-3 sm:px-8"
    >
      <div className="max-w-[var(--spacing-nav-max)] mx-auto">
        <div
          className={`h-14 px-2.5 sm:px-3 flex items-center justify-between gap-2 sm:gap-4 rounded-card transition-colors ${
            scrolled || mobileMenuOpen
              ? "glass-panel border border-border-subtle/80"
              : ""
          }`}
        >
          <button
            type="button"
            onClick={() => handleSelectSection(0)}
            className="text-left leading-none shrink-0 cursor-pointer min-w-0"
          >
            <span className="block font-mono text-[11px] sm:text-xs font-bold tracking-widest text-text-primary truncate">
              AG. STUDIO // 2027
            </span>
            <span className="block font-mono text-[10px] tracking-widest text-text-muted mt-1.5">
              EDITION // 0{activeSection + 1}
            </span>
          </button>

          <nav
            dir={lang === "ar" ? "rtl" : "ltr"}
            className="hidden md:flex items-center gap-6"
          >
            {chapters.slice(1).map((label, idx) => {
              const index = idx + 1;
              const active = activeSection === index;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleSelectSection(index)}
                  className={`font-mono text-xs uppercase tracking-widest whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? "text-accent-soft"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={replayIntro}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-btn font-mono text-[11px] bg-bg-surface/80 hover:bg-card-hover border border-border-subtle text-text-muted hover:text-text-primary transition-colors cursor-pointer"
            >
              <FiRotateCcw />
              <span>{t.nav.replayIntro}</span>
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className="px-2.5 py-1 rounded-btn font-mono text-[11px] font-semibold bg-bg-surface/80 hover:bg-card-hover border border-border-subtle text-text-primary transition-colors cursor-pointer"
            >
              {t.nav.langLabel}
            </button>

            <button
              type="button"
              onClick={handleThemeClick}
              aria-label={
                theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark
              }
              className="w-8 h-8 rounded-btn bg-bg-surface/80 hover:bg-card-hover border border-border-subtle text-text-primary flex items-center justify-center transition-colors cursor-pointer"
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-8 h-8 rounded-btn bg-accent text-white flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          dir={lang === "ar" ? "rtl" : "ltr"}
          className="md:hidden glass-panel max-w-[var(--spacing-nav-max)] mx-auto mt-2 p-3 rounded-card border border-glass-rim grid grid-cols-2 gap-2"
        >
          {chapters.map((label, index) => {
            const active = activeSection === index;
            return (
              <button
                key={label}
                type="button"
                onClick={() => handleSelectSection(index)}
                className={`px-3.5 py-2.5 rounded-btn text-nav font-semibold text-start transition-colors cursor-pointer ${
                  active
                    ? "bg-accent text-white"
                    : "bg-bg-surface/70 text-text-primary hover:bg-card-hover"
                }`}
              >
                0{index + 1} · {label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}

export default Navbar;