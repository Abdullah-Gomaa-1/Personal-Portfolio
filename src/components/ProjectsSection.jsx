import { FiExternalLink, FiGithub } from "react-icons/fi";
import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

function ProjectsSection({ onSelectProject }) {
  const lang = useUiStore((s) => s.lang);
  const t = translations[lang]?.projects || translations.en.projects;

  const handleKeyDown = (e, project) => {
    if (!onSelectProject) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelectProject(project);
    }
  };

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="w-full px-[var(--spacing-section-x)] py-14 sm:py-20 lg:py-24"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-5 lg:pe-8 lg:border-e border-border-subtle/80 min-w-0">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-soft">
            {t.index || "04"} // {t.kicker || "PROJECTS"}
          </p>
          <h2 className="text-[clamp(2rem,4.6vw,3.75rem)] font-semibold tracking-tight leading-[1.04] text-text-primary break-words">
            {t.title}
          </h2>
          <p className="text-body text-text-muted leading-relaxed">
            {t.lead}
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-border-subtle/80 min-w-0">
          {(t.items || []).map((project, idx) => (
            <article
              key={`${project.name}-${idx}`}
              role={onSelectProject ? "button" : undefined}
              tabIndex={onSelectProject ? 0 : undefined}
              onClick={() => onSelectProject?.(project)}
              onKeyDown={(e) => handleKeyDown(e, project)}
              className={`py-6 first:pt-0 space-y-2.5 ${
                onSelectProject
                  ? "cursor-pointer group focus:outline-none focus-visible:ring-1 focus-visible:ring-accent-soft rounded-btn"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3 font-mono text-xs">
                <span className="text-accent-soft">0{idx + 1}</span>
                <span className="text-text-muted shrink-0">
                  {project.year || "2026"}
                </span>
              </div>
              <h3 className="text-card-title font-semibold text-text-primary group-hover:text-accent-soft transition-colors">
                {project.name}
              </h3>
              <p className="text-body text-text-muted leading-relaxed">
                {project.summary}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pt-2">
                <span
                  dir="ltr"
                  className="font-mono text-xs text-text-primary/80 text-start break-words"
                >
                  {(project.stack || []).join(" · ")}
                </span>
                <div
                  dir="ltr"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-4 font-mono text-xs shrink-0"
                >
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-accent-soft hover:text-text-primary transition-colors"
                    >
                      <FiExternalLink />
                      <span>DEMO</span>
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-primary transition-colors"
                    >
                      <FiGithub />
                      <span>CODE</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProjectsSection;