import { useMemo, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import Reveal from "./Reveal";
import ProjectModal from "./ProjectModal";
import useUiStore from "../store/useUiStore";
import { translations } from "../data/translations";

function ProjectsSection() {
  const lang = useUiStore((s) => s.lang);
  const t = translations[lang]?.projects || translations.en.projects;
  const items = Array.isArray(t.items) ? t.items : [];

  const [selectedFilter, setSelectedFilter] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const filters = useMemo(() => {
    const unique = Array.from(
      new Set(items.map((item) => item.filter).filter(Boolean))
    );
    return ["All", ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedFilter === "All") return items;
    return items.filter((item) => item.filter === selectedFilter);
  }, [items, selectedFilter]);

  return (
    <section
      id="projects"
      className="py-[var(--spacing-section-y)] px-[var(--spacing-section-x)] border-t border-border-subtle"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal className="space-y-2">
            <p className="text-subtitle font-semibold tracking-widest text-accent uppercase">
              {t.eyebrow}
            </p>
            <h2 className="text-section-title font-bold text-text-primary">
              {t.title}
            </h2>
          </Reveal>

          <Reveal delay={60}>
            <div
              role="tablist"
              aria-label="Filter projects"
              className="surface-card inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full border border-border-subtle"
            >
              {filters.map((filter) => {
                const isSelected = selectedFilter === filter;
                const label = filter === "All" ? t.filterAll : filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedFilter(filter)}
                    className={`px-4 py-1.5 rounded-full text-nav font-medium transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-accent text-white"
                        : "text-text-muted hover:text-text-primary"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((project, index) => (
            <Reveal key={project.id} delay={index * 60} className="h-full">
              <article
                onClick={() => setActiveProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
                className="group surface-card h-full rounded-card border border-border-subtle overflow-hidden flex flex-col justify-between hover:border-accent/45 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus:border-accent"
              >
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-subtitle text-accent-soft font-medium">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-subtitle text-text-muted group-hover:text-accent transition-colors">
                      {t.viewDetails}
                      <FiArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="text-card-title font-bold text-text-primary group-hover:text-accent-soft transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-body text-text-muted leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="px-6 pb-6 flex flex-wrap gap-2">
                  {project.stack?.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full text-subtitle bg-bg-primary/60 border border-border-subtle text-text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        labels={t}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}

export default ProjectsSection;