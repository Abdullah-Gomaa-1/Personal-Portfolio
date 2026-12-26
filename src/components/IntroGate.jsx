import { useEffect, useRef, useState } from "react";
import { FiArrowRight, FiArrowLeft } from "react-icons/fi";
import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

function IntroGate() {
  const lang = useUiStore((s) => s.lang);
  const introSeen = useUiStore((s) => s.introSeen);
  const markIntroSeen = useUiStore((s) => s.markIntroSeen);

  const [leaving, setLeaving] = useState(false);
  const timeoutRef = useRef(null);

  const isAr = lang === "ar";
  const t = translations[lang]?.intro || translations.en.intro || {};

  useEffect(() => {
    if (!introSeen) {
      setLeaving(false);
    }
  }, [introSeen]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  if (introSeen) return null;

  const handleEnter = () => {
    if (leaving) return;
    setLeaving(true);
    timeoutRef.current = window.setTimeout(() => {
      markIntroSeen();
    }, 280);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? "مقدمة البورتفوليو" : "Portfolio intro"}
      dir="ltr"
      className={`fixed inset-0 z-50 px-3 sm:px-8 py-3 sm:py-4 flex flex-col justify-between bg-bg-primary/95 text-text-primary transition-opacity duration-300 ${
        leaving ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-[var(--spacing-nav-max)] mx-auto">
        <div className="h-14 px-2 flex items-center justify-between gap-4">
          <div className="text-left leading-none">
            <span className="block font-mono text-xs font-bold tracking-widest text-text-primary">
              AG. STUDIO // 2027
            </span>
            <span className="block font-mono text-[10px] tracking-widest text-text-muted mt-1.5">
              EDITION // 01
            </span>
          </div>

          <button
            type="button"
            onClick={handleEnter}
            className="font-mono text-xs uppercase tracking-widest text-text-muted hover:text-text-primary transition-colors cursor-pointer"
          >
            {t.skip || (isAr ? "تخطي" : "SKIP")}
          </button>
        </div>
      </div>

      <div
        dir={isAr ? "rtl" : "ltr"}
        className="w-full max-w-[var(--spacing-nav-max)] mx-auto my-auto px-2"
      >
        <div className="glass-panel rounded-card border border-glass-rim px-5 sm:px-10 py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4 text-start">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-soft">
              {t.kicker || (isAr ? "01 // بوابة الدخول" : "01 // ENTRY GATE")}
            </p>
            <h1 className="text-[clamp(2rem,5vw,3.75rem)] font-semibold tracking-tight leading-[1.06] text-text-primary">
              {t.title || (isAr ? "عبد الله جمعة" : "Abdullah Gomaa")}
            </h1>
            <p className="text-body text-text-muted max-w-xl leading-relaxed">
              {t.subtitle ||
                (isAr
                  ? "مهندس واجهات أمامية بـ React وTailwind CSS — تجربة تصفح واحدة من البداية للنهاية."
                  : "Front-End Engineer focused on React, Tailwind CSS, and calm editorial web experiences.")}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col lg:items-end justify-between gap-4 lg:border-s border-border-subtle/80 lg:ps-8">
            <div className="font-mono text-[11px] uppercase tracking-widest text-text-muted text-start lg:text-end space-y-1">
              <p>{isAr ? "الوضع: لاندينج بيج" : "MODE: LANDING SCROLL"}</p>
              <p dir="ltr">AR / EN · DARK / LIGHT</p>
            </div>

            <button
              type="button"
              onClick={handleEnter}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-btn bg-accent hover:bg-accent-hover text-white font-semibold text-nav shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-colors cursor-pointer"
            >
              <span>{t.cta || (isAr ? "دخول البورتفوليو" : "ENTER PORTFOLIO")}</span>
              {isAr ? <FiArrowLeft /> : <FiArrowRight />}
            </button>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[var(--spacing-nav-max)] mx-auto px-2 pb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-text-muted">
        <span>CAIRO, EGYPT</span>
        <span>REACT · TAILWIND</span>
      </div>
    </div>
  );
}

export default IntroGate;