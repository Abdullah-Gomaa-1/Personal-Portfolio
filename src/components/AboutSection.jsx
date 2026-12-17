import SectionHeader from "./SectionHeader";
import { skillsData } from "../data/skillsData";
import { FiCode, FiLayout, FiZap } from "react-icons/fi";

const highlights = [
  {
    icon: FiCode,
    title: "Clean Architecture",
    desc: "Writing modular, maintainable React components with scalable folder structures.",
  },
  {
    icon: FiLayout,
    title: "Pixel-Perfect UI",
    desc: "Translating Figma designs into responsive interfaces using Tailwind CSS design tokens.",
  },
  {
    icon: FiZap,
    title: "Performance First",
    desc: "Optimizing rendering speed, bundle size, and user experience across all devices.",
  },
];

function AboutSection() {
  return (
    <section
      id="about"
      className="py-section-y px-section-x border-t border-border-subtle"
    >
      <SectionHeader
        subtitle="GET TO KNOW ME"
        title="About"
        highlight="Me."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-5 text-text-muted text-body leading-relaxed">
          <p>
            I'm <strong className="text-text-primary">Abdullah Gomaa</strong>, a
            Front-End Developer focused on building modern, responsive web
            applications with <span className="text-accent-soft">React</span> and{" "}
            <span className="text-accent-soft">Tailwind CSS</span>.
          </p>
          <p>
            I care deeply about turning complex ideas and Figma designs into
            clean, fast, and intuitive interfaces—structuring every project with
            reusable components, predictable state management, and strict
            attention to detail.
          </p>
        </div>

        <div className="space-y-4">
          {highlights.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="p-5 bg-bg-surface border border-border-subtle hover:border-accent rounded-card flex items-start gap-4 transition-colors duration-300"
              >
                <div className="p-3 bg-accent/15 text-accent rounded-btn shrink-0">
                  <IconComponent className="text-xl" />
                </div>
                <div>
                  <h3 className="text-card-title font-bold text-text-primary mb-1">
                    {item.title}
                  </h3>
                  <p className="text-nav text-text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-16">
        <h3 className="text-card-title font-bold text-text-primary mb-6">
          Tech Stack & Tools
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {skillsData.map((skill) => {
            const SkillIcon = skill.icon;
            return (
              <div
                key={skill.name}
                className="p-4 bg-bg-surface border border-border-subtle hover:border-accent hover:bg-card-hover rounded-card flex items-center gap-3.5 transition-all duration-300"
              >
                <SkillIcon className="text-2xl text-accent shrink-0" />
                <div>
                  <p className="text-nav font-semibold text-text-primary">
                    {skill.name}
                  </p>
                  <p className="text-subtitle text-text-muted">
                    {skill.category}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;