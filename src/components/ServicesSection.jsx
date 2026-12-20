import { FiCode, FiLayers, FiDatabase } from "react-icons/fi";
import Reveal from "./Reveal";
import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

const iconsById = {
  "react-apps": FiCode,
  "design-tokens": FiLayers,
  "crud-systems": FiDatabase,
};

function ServicesSection() {
  const lang = useUiStore((s) => s.lang);
  const t = translations[lang]?.services || translations.en.services;

  return (
    <section
      id="services"
      className="py-[var(--spacing-section-y)] px-[var(--spacing-section-x)] border-t border-border-subtle"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <Reveal className="space-y-2">
          <p className="text-subtitle font-semibold tracking-widest text-accent uppercase">
            {t.eyebrow}
          </p>
          <h2 className="text-section-title font-bold text-text-primary">
            {t.title}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.items.map((service, index) => {
            const Icon = iconsById[service.id] || FiCode;
            return (
              <Reveal key={service.id} delay={index * 60}>
                <div className="group surface-card h-full p-6 rounded-card border border-border-subtle hover:border-accent/45 space-y-4">
                  <div className="w-11 h-11 rounded-btn bg-accent/15 text-accent flex items-center justify-center text-xl transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                    <Icon />
                  </div>
                  <h3 className="text-card-title font-semibold text-text-primary">
                    {service.title}
                  </h3>
                  <p className="text-body text-text-muted leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;