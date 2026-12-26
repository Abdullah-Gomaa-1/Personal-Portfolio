import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

const SECTION_IDS = ["hero", "about", "services", "projects", "contact"];

function Footer() {
  const lang = useUiStore((s) => s.lang);
  const isAr = lang === "ar";
  const t = translations[lang] || translations.en;
  const chapters = t.nav?.chapters || [
    "Hero",
    "About",
    "Services",
    "Projects",
    "Contact",
  ];

  const handleScrollTo = (e, id) => {
    e?.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <footer
      dir={isAr ? "rtl" : "ltr"}
      className="relative z-10 w-full px-3 sm:px-8 pb-10 pt-6"
    >
      <div className="max-w-[var(--spacing-nav-max)] mx-auto border-t border-border-subtle/80 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 min-w-0">
        <button
          type="button"
          onClick={(e) => handleScrollTo(e, "hero")}
          dir="ltr"
          className="text-left leading-none shrink-0 cursor-pointer"
        >
          <span className="block font-mono text-xs font-bold tracking-widest text-text-primary">
            AG. STUDIO // 2027
          </span>
          <span className="block font-mono text-[10px] tracking-widest text-text-muted mt-1.5">
            {isAr ? "عبد الله جمعة · FRONT-END" : "ABDULLAH GOMAA · FRONT-END"}
          </span>
        </button>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 min-w-0"
        >
          {SECTION_IDS.map((id, idx) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => handleScrollTo(e, id)}
              className="font-mono text-xs uppercase tracking-widest text-text-muted hover:text-accent-soft transition-colors"
            >
              {chapters[idx] || id}
            </a>
          ))}
        </nav>

        <div
          dir="ltr"
          className="font-mono text-[10px] uppercase tracking-widest text-text-muted flex items-center gap-3 shrink-0"
        >
          <span>CAIRO, EGYPT</span>
          <span className="text-border-muted">/</span>
          <span>© 2027</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;