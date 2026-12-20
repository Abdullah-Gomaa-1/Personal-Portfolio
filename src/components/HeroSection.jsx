import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

function HeroSection() {
  const lang = useUiStore((s) => s.lang);
  const t = translations[lang]?.hero || translations.en.hero;

  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-[var(--spacing-section-x)] pt-28 pb-16"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 max-w-[var(--spacing-hero-max)] space-y-6 animate-[var(--animate-fade-up)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-surface border border-border-subtle text-subtitle text-accent-soft">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span>{t.badge}</span>
          </div>

          <h1 className="text-hero-title font-extrabold tracking-tight leading-[1.08] text-text-primary">
            {t.title}
          </h1>

          <p className="max-w-[var(--spacing-desc-max)] text-body text-text-muted leading-relaxed">
            {t.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="px-6 py-3 rounded-btn bg-accent hover:bg-accent-hover text-white font-semibold transition-colors"
            >
              {t.primaryCta}
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-btn bg-bg-surface hover:bg-card-hover border border-border-subtle text-text-primary font-medium transition-colors"
            >
              {t.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-[var(--spacing-visual-box)] h-[var(--spacing-visual-box)] flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-8 rounded-full bg-accent/15 blur-2xl pointer-events-none"
            />

            <div className="glass-panel animate-[var(--animate-float-slow)] relative w-[var(--spacing-visual-circle)] h-[var(--spacing-visual-circle)] rounded-full border border-glass-rim flex items-center justify-center shadow-2xl shadow-accent/20">
              <span className="text-monogram font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-text-primary via-accent-soft to-accent select-none">
                {t.monogram}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;