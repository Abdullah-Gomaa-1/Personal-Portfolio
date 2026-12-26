import { useEffect, useRef, useState } from "react";
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiGlobe,
  FiMapPin,
  FiCopy,
  FiCheck,
  FiArrowUpRight,
  FiArrowUpLeft,
} from "react-icons/fi";
import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

const DEFAULT_EMAIL = "abdullah@ag-studio.dev";

function ContactSection() {
  const lang = useUiStore((s) => s.lang);
  const isAr = lang === "ar";
  const t = translations[lang]?.contact || translations.en.contact || {};
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  const email = t.email || DEFAULT_EMAIL;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const links = t.links || [
    {
      id: "email",
      label: isAr ? "البريد الإلكتروني" : "Email",
      value: email,
      href: `mailto:${email}`,
      external: false,
      icon: "mail",
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/abdullah-gomaa",
      href: "https://github.com",
      external: true,
      icon: "github",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/abdullah-gomaa",
      href: "https://linkedin.com",
      external: true,
      icon: "linkedin",
    },
    {
      id: "portfolio",
      label: isAr ? "معرض الأعمال" : "Portfolio",
      value: "ag-studio.dev",
      href: "#hero",
      external: false,
      icon: "globe",
    },
  ];

  const renderIcon = (name) => {
    switch (name) {
      case "github":
        return <FiGithub className="w-4 h-4 text-accent-soft shrink-0" />;
      case "linkedin":
        return <FiLinkedin className="w-4 h-4 text-accent-soft shrink-0" />;
      case "globe":
        return <FiGlobe className="w-4 h-4 text-accent-soft shrink-0" />;
      default:
        return <FiMail className="w-4 h-4 text-accent-soft shrink-0" />;
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const ArrowIcon = isAr ? FiArrowUpLeft : FiArrowUpRight;

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="w-full px-[var(--spacing-section-x)] py-14 sm:py-20 lg:py-24"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-5 lg:pe-8 lg:border-e border-border-subtle/80 min-w-0">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-soft">
            {t.index || "05"} // {t.kicker || (isAr ? "تواصل" : "CONTACT")}
          </p>
          <h2 className="text-[clamp(2rem,4.6vw,3.75rem)] font-semibold tracking-tight leading-[1.04] text-text-primary break-words">
            {t.title || (isAr ? "خلّينا نشتغل سوا" : "Let’s work together")}
          </h2>
          <p className="text-body text-text-muted leading-relaxed">
            {t.lead ||
              (isAr
                ? "لو عندك مشروع أو فكرة واجهة أمامية، تقدر توصلي مباشرة من أي لينك هنا."
                : "Reach out directly through any of the channels below for freelance builds or collaborations.")}
          </p>

          <div className="pt-3 border-t border-border-subtle/80 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <div className="flex items-center gap-2.5 text-text-muted">
              <FiMapPin className="text-accent-soft shrink-0" />
              <span>{t.location || (isAr ? "مصر" : "Egypt")}</span>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-btn bg-bg-surface hover:bg-card-hover border border-border-subtle text-text-primary transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <FiCheck className="text-accent-soft" />
                  <span>{isAr ? "تم النسخ" : "COPIED"}</span>
                </>
              ) : (
                <>
                  <FiCopy className="text-accent-soft" />
                  <span>{isAr ? "نسخ الإيميل" : "COPY EMAIL"}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 divide-y divide-border-subtle/80 border-y border-border-subtle/80 min-w-0">
          {links.map((item, idx) => (
            <a
              key={`${item.id || item.label}-${idx}`}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="group py-5 flex items-center justify-between gap-4 hover:bg-card-hover/50 px-3 -mx-3 rounded-btn transition-colors"
            >
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <span className="font-mono text-xs text-text-muted w-6 shrink-0">
                  0{idx + 1}
                </span>
                {renderIcon(item.icon)}
                <div className="min-w-0">
                  <p className="text-card-title font-semibold text-text-primary group-hover:text-accent-soft transition-colors truncate">
                    {item.label}
                  </p>
                  <p
                    dir="ltr"
                    className="font-mono text-xs text-text-muted truncate text-start"
                  >
                    {item.value}
                  </p>
                </div>
              </div>

              <ArrowIcon className="w-4 h-4 text-text-muted group-hover:text-accent-soft shrink-0 transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ContactSection;