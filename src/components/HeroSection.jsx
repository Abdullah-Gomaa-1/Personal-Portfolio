import { FiArrowRight, FiArrowLeft, FiArrowDown } from "react-icons/fi";
import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

function HeroSection() {
  const lang = useUiStore((s) => s.lang);
  const isAr = lang === "ar";
  const t = translations[lang]?.hero || translations.en.hero;
  const portraitSrc = t.avatarSrc || "/hero-portrait.png";

  const nameParts = String(t.name || "").trim().split(/\s+/);
  const firstLine = nameParts[0] || "";
  const restLines = nameParts.slice(1).join(" ");

  const desktopMask = isAr
    ? "linear-gradient(to left, transparent 0%, #000 16%, #000 98%, transparent 100%)"
    : "linear-gradient(to right, transparent 0%, #000 16%, #000 98%, transparent 100%)";

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="relative min-h-dvh w-full flex flex-col justify-between px-[var(--spacing-section-x)] pt-[var(--nav-clearance)] pb-6 sm:pb-8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-0 overflow-hidden"
      >
        <div
          style={{
            maskImage: desktopMask,
            WebkitMaskImage: desktopMask,
          }}
          className={`absolute inset-y-0 w-[94%] flex items-end justify-center ${
            isAr ? "left-0" : "right-0"
          }`}
        >
          <img
            src={portraitSrc}
            alt=""
            decoding="async"
            fetchPriority="high"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            style={isAr ? { transform: "scaleX(-1)" } : undefined}
            className="h-[109%] w-full object-contain object-[75%_100%] drop-shadow-[0_22px_42px_rgba(9,9,15,0.65)]"
          />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
        <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-start min-w-0">
          <h1 className="text-[clamp(2.25rem,5.8vw,4.75rem)] font-semibold tracking-tight leading-[1.04] text-text-primary uppercase break-words">
            <span className="block">{firstLine}</span>
            {restLines && <span className="block">{restLines}</span>}
          </h1>

          <div className="space-y-1.5 pt-1">
            <p className="text-card-title font-medium text-text-primary leading-snug">
              {t.headline}
            </p>
            <p className="text-body text-text-muted max-w-xl leading-relaxed">
              {t.subline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-3 rounded-btn bg-accent hover:bg-accent-hover text-white font-semibold text-nav shadow-[0_0_28px_rgba(139,92,246,0.45)] transition-colors"
            >
              <span>{t.primaryCta}</span>
              {isAr ? <FiArrowLeft /> : <FiArrowRight />}
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 rounded-btn bg-bg-surface/80 hover:bg-card-hover border border-border-muted/70 text-text-primary font-medium text-nav transition-colors"
            >
              <span>{t.secondaryCta}</span>
              <FiArrowDown />
            </a>
          </div>
        </div>

        <div className="lg:hidden relative w-full max-w-[290px] sm:max-w-sm mx-auto aspect-[4/3.7] flex items-end justify-center overflow-hidden">
          <img
            src={portraitSrc}
            alt={t.name}
            decoding="async"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            style={isAr ? { transform: "scaleX(-1)" } : undefined}
            className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_14px_28px_rgba(9,9,15,0.55)]"
          />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto pt-5 sm:pt-6 border-t border-border-subtle/80 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-subtitle text-start">
        {t.metaBar?.map((item) => (
          <div key={item.label} className="space-y-0.5 min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-widest text-text-muted">
              {item.label}:
            </p>
            <p
              dir="ltr"
              className="font-mono text-xs font-semibold text-text-primary tracking-wide text-start break-words"
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HeroSection;