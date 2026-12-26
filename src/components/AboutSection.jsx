import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

const FALLBACK_CERTIFICATES = [
  {
    title: "Front-End Development Diploma",
    issuer: "EraaSoft",
    period: "2026",
    focus: "HTML5, CSS3, Bootstrap, JavaScript, React, Tailwind CSS, Zustand, Formik, Yup, Axios",
  },
  {
    title: "Computer Science & Core Engineering Track",
    issuer: "University Coursework",
    period: "2026",
    focus: "C++ Data Structures (Linked Lists, Stacks, Queues), C#, SQL Server",
  },
];

const FALLBACK_HIGHLIGHTS = [
  { label: "Role", value: "Front-End Dev" },
  { label: "Focus", value: "React & UI" },
  { label: "Delivery", value: "Clean & Fast" },
];

const CORE_STACK = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "Zustand",
  "React Router",
  "Formik & Yup",
  "Axios",
  "Git / GitHub",
];

function AboutSection() {
  const lang = useUiStore((s) => s.lang);
  const isAr = lang === "ar";
  const t = translations[lang]?.about || translations.en.about || {};

  const highlights =
    Array.isArray(t.highlights) && t.highlights.length > 0
      ? t.highlights
      : FALLBACK_HIGHLIGHTS;

  const certificates =
    Array.isArray(t.certificates) && t.certificates.length > 0
      ? t.certificates
      : FALLBACK_CERTIFICATES;

  const stack =
    Array.isArray(t.stack) && t.stack.length > 0 ? t.stack : CORE_STACK;

  const pillars = t.pillars || [
    {
      title: isAr ? "معمارية قابلة للصيانة" : "Maintainable Architecture",
      detail: isAr
        ? "تقسيم واضح للمكونات وإدارة حالة متوقعة بعيداً عن التعقيد غير المبرر."
        : "Predictable component boundaries, clean state flow, and zero dead abstractions.",
    },
    {
      title: isAr ? "أداء يظهر في الاستخدام الفعلي" : "Real-World Frame Budget",
      detail: isAr
        ? "أولوية للسرعة والاستجابة على المتصفحات والأجهزة المختلفة قبل أي مؤثرات ثقيلة."
        : "Responsive rendering and lean assets prioritized over heavy visual gimmicks.",
    },
    {
      title: isAr ? "هوية ثنائية اللغة مضبوطة" : "Bilingual Editorial Craft",
      detail: isAr
        ? "توازن حقيقي بين RTL وLTR في المسافات، الخطوط، واتجاه العناصر."
        : "Deliberate RTL/LTR rhythm, typography pairing, and consistent spacing.",
    },
  ];

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="w-full px-[var(--spacing-section-x)] py-14 sm:py-20 lg:py-24"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-6 space-y-6 lg:pe-8 lg:border-e border-border-subtle/80 min-w-0">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-soft">
            {t.index || "02"} // {t.kicker || (isAr ? "نبذة" : "ABOUT")}
          </p>

          <h2 className="text-[clamp(2rem,4.6vw,3.75rem)] font-semibold tracking-tight leading-[1.04] text-text-primary break-words">
            {t.title || (isAr ? "هندسة واجهات بدقة" : "Engineering calm interfaces")}
          </h2>

          {t.lead && (
            <p className="text-card-title font-medium text-text-primary/95 leading-snug">
              {t.lead}
            </p>
          )}

          {t.body && (
            <p className="text-body text-text-muted leading-relaxed">
              {t.body}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-5 border-t border-border-subtle/80">
            {highlights.map((item, idx) => (
              <div key={`${item.label}-${idx}`} className="space-y-1 min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  {item.label}
                </p>
                <p className="text-nav font-semibold text-text-primary break-words">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-text-muted">
              {t.stackLabel || (isAr ? "الأدوات الأساسية" : "CORE TOOLING")}
            </p>
            <div dir="ltr" className="flex flex-wrap gap-2">
              {stack.map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-1 rounded-btn font-mono text-[11px] bg-bg-surface border border-border-subtle text-text-primary/90"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-8 min-w-0">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-border-subtle/80 pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-accent-soft">
                {t.certsLabel || (isAr ? "الاعتمادات والمسار" : "CREDENTIALS")}
              </span>
              <span className="font-mono text-xs text-text-muted">
                0{certificates.length}
              </span>
            </div>

            <div className="divide-y divide-border-subtle/80">
              {certificates.map((cert, idx) => (
                <div key={`${cert.title}-${idx}`} className="py-5 first:pt-1 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-card-title font-semibold text-text-primary min-w-0">
                      <span className="font-mono text-xs text-accent-soft me-2">
                        0{idx + 1}
                      </span>
                      {cert.title}
                    </h3>
                    <span className="font-mono text-xs text-text-muted shrink-0">
                      {cert.period}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-text-muted">
                    {cert.issuer}
                  </p>
                  {cert.focus && (
                    <p
                      dir="ltr"
                      className="font-mono text-xs text-text-primary/80 pt-1 text-start break-words"
                    >
                      {cert.focus}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-2 border-t border-border-subtle/80">
            <p className="font-mono text-xs uppercase tracking-widest text-accent-soft">
              {t.pillarsLabel || (isAr ? "طريقة العمل" : "HOW I WORK")}
            </p>
            <div className="space-y-4">
              {pillars.map((pillar, idx) => (
                <div key={`${pillar.title}-${idx}`} className="space-y-1">
                  <p className="text-nav font-semibold text-text-primary">
                    <span className="font-mono text-xs text-accent-soft me-2">
                      — 0{idx + 1}
                    </span>
                    {pillar.title}
                  </p>
                  <p className="text-body text-text-muted leading-relaxed ps-5 sm:ps-6">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutSection;