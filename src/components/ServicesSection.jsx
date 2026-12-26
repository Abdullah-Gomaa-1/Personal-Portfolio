import { FiArrowUpRight, FiArrowUpLeft, FiCheck } from "react-icons/fi";
import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

const FALLBACK_SERVICES = [
  {
    tag: "REACT / SPA",
    title: "Front-End Web Applications",
    timeline: "2–4 weeks",
    description:
      "Building responsive, component-driven interfaces with predictable state, clean routing, and validated forms.",
    deliverables: [
      "Modular React components",
      "State & API integration",
      "Responsive QA across desktop & mobile",
    ],
    stack: ["React", "Tailwind CSS", "Zustand", "Axios"],
  },
  {
    tag: "UI / SYSTEMS",
    title: "Design-to-Code & Landing Pages",
    timeline: "1–2 weeks",
    description:
      "Translating Figma or editorial layouts into accessible dark/light interfaces with RTL/LTR support.",
    deliverables: [
      "Tokenized theme variables",
      "Bilingual RTL/LTR layout parity",
      "Clean semantic markup",
    ],
    stack: ["HTML5", "CSS3", "Tailwind CSS", "Inter & Cairo"],
  },
  {
    tag: "SCALING",
    title: "TypeScript & Next.js Migration",
    timeline: "Scoped",
    description:
      "Upgrading existing codebases with strict types, structured routes, and cleaner release workflows.",
    deliverables: [
      "Incremental type coverage",
      "Performance & bundle audit",
      "Git commit & PR documentation",
    ],
    stack: ["TypeScript", "Next.js", "Git / GitHub"],
  },
];

function ServicesSection() {
  const lang = useUiStore((s) => s.lang);
  const isAr = lang === "ar";
  const t = translations[lang]?.services || translations.en.services || {};

  const items =
    Array.isArray(t.items) && t.items.length > 0 ? t.items : FALLBACK_SERVICES;

  const handleGoContact = (e) => {
    e.preventDefault();
    const target = document.getElementById("contact");
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", "#contact");
  };

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="w-full px-[var(--spacing-section-x)] py-14 sm:py-20 lg:py-24"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-5 lg:pe-8 lg:border-e border-border-subtle/80 lg:sticky lg:top-28 min-w-0">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-soft">
            {t.index || "03"} // {t.kicker || (isAr ? "الخدمات" : "SERVICES")}
          </p>

          <h2 className="text-[clamp(2rem,4.6vw,3.75rem)] font-semibold tracking-tight leading-[1.04] text-text-primary break-words">
            {t.title || (isAr ? "ماذا أقدم" : "Capabilities")}
          </h2>

          {t.lead && (
            <p className="text-body text-text-muted leading-relaxed">
              {t.lead}
            </p>
          )}

          <div className="pt-2 space-y-3 border-t border-border-subtle/80">
            <p className="font-mono text-[11px] uppercase tracking-widest text-text-muted">
              {isAr ? "معيار التسليم" : "DELIVERY STANDARD"}
            </p>
            <p className="text-body text-text-primary/90 leading-relaxed">
              {isAr
                ? "كود منظم، توثيق واضح، واختبار عملي قبل التسليم."
                : "Structured codebases, clear handoff notes, and browser QA before sign-off."}
            </p>
            <a
              href="#contact"
              onClick={handleGoContact}
              className="inline-flex items-center gap-2 pt-1 font-mono text-xs uppercase tracking-widest text-accent-soft hover:text-text-primary transition-colors"
            >
              <span>{t.cta || (isAr ? "ابدأ مشروعك" : "START A PROJECT")}</span>
              {isAr ? <FiArrowUpLeft /> : <FiArrowUpRight />}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 divide-y divide-border-subtle/80 min-w-0">
          {items.map((item, idx) => (
            <article
              key={`${item.title}-${idx}`}
              className="py-7 first:pt-0 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 font-mono text-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-accent-soft">0{idx + 1}</span>
                  {item.tag && (
                    <span className="text-text-muted uppercase tracking-wider truncate">
                      {item.tag}
                    </span>
                  )}
                </div>
                {item.timeline && (
                  <span className="px-2.5 py-0.5 rounded-full bg-bg-surface border border-border-subtle text-text-muted shrink-0">
                    {item.timeline}
                  </span>
                )}
              </div>

              <h3 className="text-card-title font-semibold text-text-primary">
                {item.title}
              </h3>

              {item.description && (
                <p className="text-body text-text-muted leading-relaxed">
                  {item.description}
                </p>
              )}

              {Array.isArray(item.deliverables) && item.deliverables.length > 0 && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {item.deliverables.map((point, pIdx) => (
                    <li
                      key={`${point}-${pIdx}`}
                      className="flex items-start gap-2 text-xs text-text-primary/85"
                    >
                      <FiCheck className="w-3.5 h-3.5 text-accent-soft mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              {Array.isArray(item.stack) && item.stack.length > 0 && (
                <p
                  dir="ltr"
                  className="font-mono text-xs text-text-muted pt-1 text-start break-words"
                >
                  {item.stack.join(" · ")}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ServicesSection;