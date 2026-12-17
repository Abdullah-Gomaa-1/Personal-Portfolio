import SectionHeader from "./SectionHeader";
import { projectsData } from "../data/projectsData";
import useUiStore from "../store/useUiStore";
import { FiGithub, FiExternalLink, FiFolder } from "react-icons/fi";

const categories = ["All", "React", "JavaScript", "UI / Bootstrap"];

function ProjectsSection() {
  const { activeCategory, setActiveCategory } = useUiStore();

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-section-y px-section-x border-t border-border-subtle"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div className="mb-0">
          <SectionHeader
            subtitle="SELECTED WORK"
            title="Featured"
            highlight="Projects."
          />
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-btn text-nav font-medium transition-colors duration-300 cursor-pointer ${
                activeCategory === cat
                  ? "bg-accent text-text-primary"
                  : "bg-bg-surface text-text-muted border border-border-subtle hover:border-accent hover:text-text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="bg-bg-surface border border-border-subtle hover:border-accent rounded-card p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-accent/15 text-accent rounded-btn">
                  <FiFolder className="text-xl" />
                </div>
                <div className="flex items-center gap-4 text-text-muted">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub Repository"
                    className="hover:text-accent transition-colors text-xl"
                  >
                    <FiGithub />
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Live Demo"
                    className="hover:text-accent transition-colors text-xl"
                  >
                    <FiExternalLink />
                  </a>
                </div>
              </div>

              <h3 className="text-card-title font-bold text-text-primary mb-3">
                {project.title}
              </h3>

              <p className="text-nav text-text-muted leading-relaxed mb-6">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-border-subtle">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="text-subtitle text-accent-soft bg-accent/10 px-3 py-1 rounded-full font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;