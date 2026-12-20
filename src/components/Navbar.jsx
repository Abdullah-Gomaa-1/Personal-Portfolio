import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import {
  FiHome,
  FiUser,
  FiGrid,
  FiFolder,
  FiMail,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

function Navbar() {
  const {
    activeSection,
    setActiveSection,
    theme,
    toggleTheme,
    lang,
    toggleLang,
  } = useUiStore();
  const [hoveredId, setHoveredId] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const t = translations[lang]?.nav || translations.en.nav;

  const navLinks = [
    { id: "home", name: t.home, href: "#home", icon: FiHome },
    { id: "about", name: t.about, href: "#about", icon: FiUser },
    { id: "services", name: t.services, href: "#services", icon: FiGrid },
    { id: "projects", name: t.projects, href: "#projects", icon: FiFolder },
    { id: "contact", name: t.contact, href: "#contact", icon: FiMail },
  ];

  // مزامنة كلاس light و dir و lang مع html
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
    } else {
      root.classList.remove("light");
    }
    root.dir = lang === "ar" ? "rtl" : "ltr";
    root.lang = lang;
  }, [theme, lang]);

  // تبديل الثيم بأنيميشن الكورة من مكان ضغطة الزرار
  const handleThemeToggle = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX > 0 ? event.clientX : rect.left + rect.width / 2;
    const y = event.clientY > 0 ? event.clientY : rect.top + rect.height / 2;

    const maxX = Math.max(x, window.innerWidth - x);
    const maxY = Math.max(y, window.innerHeight - y);
    const radius = Math.hypot(maxX, maxY);

    const root = document.documentElement;
    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    root.style.setProperty("--theme-r", `${radius}px`);

    const applyThemeChange = () => {
      root.classList.add("theme-transitioning");
      flushSync(() => {
        toggleTheme();
      });
      const nextTheme = useUiStore.getState().theme;
      if (nextTheme === "light") {
        root.classList.add("light");
      } else {
        root.classList.remove("light");
      }
    };

    if (typeof document.startViewTransition === "function") {
      const transition = document.startViewTransition(applyThemeChange);
      transition.finished.finally(() => {
        root.classList.remove("theme-transitioning");
      });
    } else {
      applyThemeChange();
      root.classList.remove("theme-transitioning");
    }
  };

  // حساب نسبة امتلاء الكبسولة وحالة التمرير
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);

      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress = docHeight > 0 ? (currentScrollY / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // تتبع القسم النشط أثناء التمرير
  useEffect(() => {
    const sectionIds = ["home", "about", "services", "projects", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [setActiveSection]);

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-fit max-w-[95vw]">
      <nav
        aria-label="Primary Navigation"
        onMouseLeave={() => setHoveredId(null)}
        className={`glass-panel relative overflow-hidden flex items-center gap-1.5 sm:gap-2 p-2 rounded-full border transition-all duration-300 ease-out ${
          isScrolled
            ? "border-glass-rim shadow-xl shadow-accent/15"
            : "border-border-subtle shadow-lg shadow-accent/10"
        }`}
      >
        {/* لمعان زجاجي علوي خفيف */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-glass-highlight to-transparent"
        />

        {/* تعبئة السكرول داخل الكبسولة */}
        <div
          aria-hidden="true"
          style={{ width: `${scrollProgress}%` }}
          className="pointer-events-none absolute inset-y-0 start-0 bg-gradient-to-r from-accent/20 via-accent/30 to-accent/20 border-e border-accent/60 transition-[width] duration-150 ease-out"
        />

        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = activeSection === link.id;
          const isHovered = hoveredId === link.id;

          return (
            <a
              key={link.id}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              onClick={() => setActiveSection(link.id)}
              onMouseEnter={() => setHoveredId(link.id)}
              className={`group relative z-10 flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-all duration-300 ease-out active:scale-95 ${
                isHovered
                  ? "px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base"
                  : "px-3 sm:px-4 py-2 text-nav"
              } ${
                isActive
                  ? "bg-accent/90 text-white shadow-md shadow-accent/35 ring-1 ring-glass-highlight"
                  : "text-text-muted hover:text-text-primary hover:bg-card-hover/80"
              }`}
            >
              <Icon
                className={`shrink-0 transition-all duration-300 ease-out ${
                  isHovered ? "text-lg sm:text-xl" : "text-base sm:text-lg"
                }`}
              />
              <span className="hidden sm:inline">{link.name}</span>

              {isActive && (
                <span
                  aria-hidden="true"
                  className="hidden sm:block w-1.5 h-1.5 rounded-full bg-white/90"
                />
              )}

              {isHovered && (
                <span className="sm:hidden absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-btn bg-bg-surface border border-border-subtle text-subtitle text-text-primary whitespace-nowrap pointer-events-none shadow-md">
                  {link.name}
                </span>
              )}
            </a>
          );
        })}

        <div className="relative z-10 w-px h-6 bg-border-subtle mx-0.5 sm:mx-1" />

        {/* زر تبديل اللغة AR / EN */}
        <button
          type="button"
          onClick={toggleLang}
          onMouseEnter={() => setHoveredId("lang")}
          aria-label={t.switchLang}
          title={t.switchLang}
          className={`relative z-10 flex items-center justify-center rounded-full text-subtitle font-bold tracking-wider text-text-muted hover:text-accent hover:bg-card-hover/80 transition-all duration-300 ease-out active:scale-95 cursor-pointer ${
            hoveredId === "lang" ? "px-3.5 py-2.5" : "px-2.5 py-2"
          }`}
        >
          {t.langBadge}
        </button>

        {/* زر الدارك / لايت مع أنيميشن الكورة */}
        <button
          type="button"
          onClick={handleThemeToggle}
          onMouseEnter={() => setHoveredId("theme")}
          aria-label={theme === "dark" ? t.switchToLight : t.switchToDark}
          title={theme === "dark" ? t.switchToLight : t.switchToDark}
          className={`relative z-10 flex items-center justify-center rounded-full text-text-muted hover:text-accent hover:bg-card-hover/80 transition-all duration-300 ease-out active:scale-95 cursor-pointer ${
            hoveredId === "theme"
              ? "px-3.5 py-2.5 text-lg sm:text-xl"
              : "p-2.5 text-base sm:text-lg"
          }`}
        >
          <span
            className={`transition-transform duration-300 ${
              hoveredId === "theme" ? "rotate-12 scale-110" : "rotate-0"
            }`}
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </span>
        </button>
      </nav>
    </header>
  );
}

export default Navbar;