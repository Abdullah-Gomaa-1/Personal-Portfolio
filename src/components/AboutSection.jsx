import Reveal from "./Reveal";
import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

function AboutSection() {
  const lang = useUiStore((s) => s.lang);
  const t = translations[lang]?.about || translations.en.about;

  return (
    <section
      id="about"
      className="py-[var(--spacing-section-y)] px-[var(--spacing-section-x)] border-t border-border-subtle"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <Reveal className="lg:col-span-4 space-y-2">
          <p className="text-subtitle font-semibold tracking-widest text-accent uppercase">
            {t.eyebrow}
          </p>
          <h2 className="text-section-title font-bold text-text-primary leading-tight">
            {t.title}
          </h2>
        </Reveal>

        <div className="lg:col-span-8 space-y-6">
          <Reveal
            delay={70}
            className="space-y-4 text-body text-text-muted leading-relaxed"
          >
            <p>{t.p1}</p>
            <p>{t.p2}</p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {t.highlights.map((item, idx) => (
              <Reveal
                key={item.label}
                delay={130 + idx * 60}
                className="surface-card rounded-card border border-border-subtle p-4 space-y-1"
              >
                <span className="text-subtitle text-text-muted">
                  {item.label}
                </span>
                <p className="text-nav font-semibold text-text-primary">
                  {item.value}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;