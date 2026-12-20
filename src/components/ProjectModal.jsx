import { useEffect } from "react";
import { FiX, FiExternalLink, FiGithub } from "react-icons/fi";

function ProjectModal({ project, labels, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-bg-primary/80 backdrop-blur-sm animate-[var(--animate-fade-up)]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel relative w-full max-w-2xl rounded-card border border-glass-rim p-6 sm:p-8 shadow-2xl shadow-accent/20 space-y-6 max-h-[88vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block px-3 py-1 rounded-full text-subtitle font-medium bg-accent/15 text-accent-soft border border-accent/25">
              {project.category}
            </span>
            <h3
              id="project-modal-title"
              className="text-section-title font-bold text-text-primary leading-tight"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={labels.closeModal}
            className="shrink-0 w-10 h-10 rounded-full bg-bg-surface hover:bg-card-hover border border-border-subtle text-text-muted hover:text-text-primary flex items-center justify-center transition-colors cursor-pointer"
          >
            <FiX className="text-lg" />
          </button>
        </div>

        <p className="text-body text-text-muted leading-relaxed">
          {project.details || project.summary}
        </p>

        {Array.isArray(project.highlights) && project.highlights.length > 0 && (
          <div className="space-y-2.5">
            <h4 className="text-subtitle font-semibold uppercase tracking-wider text-accent">
              {labels.highlightsLabel}
            </h4>
            <ul className="space-y-2 text-body text-text-primary/90">
              {project.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-2">
          <h4 className="text-subtitle font-semibold uppercase tracking-wider text-text-muted">
            {labels.stackLabel}
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.stack?.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-subtitle bg-bg-surface border border-border-subtle text-text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border-subtle">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-semibold text-nav transition-colors"
            >
              <FiGithub />
              <span>{labels.repoLabel}</span>
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-btn bg-bg-surface hover:bg-card-hover border border-border-subtle text-text-primary font-medium text-nav transition-colors"
            >
              <FiExternalLink />
              <span>{labels.demoLabel}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;