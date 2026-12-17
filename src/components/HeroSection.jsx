import { FiArrowUpRight } from "react-icons/fi";

function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-[calc(100vh-var(--spacing-navbar-h))] px-section-x py-16 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 relative overflow-hidden"
    >
      <div className="absolute top-1/2 right-section-x -translate-y-1/2 w-visual-box h-visual-box bg-accent/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-hero-max text-center lg:text-left z-10 animate-fade-up">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-bg-surface border border-border-subtle mb-6">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-subtitle text-text-muted font-medium">
            Available for freelance & front-end roles
          </span>
        </div>

        <p className="text-accent-soft text-subtitle font-semibold tracking-widest uppercase mb-4">
          HELLO, I'M ABDULLAH GOMAA
        </p>

        <h1 className="text-hero-title font-extrabold leading-tight tracking-tight text-text-primary">
          Front-End Developer
          <span className="block text-accent mt-1">
            Building Digital Experiences.
          </span>
        </h1>

        <p className="max-w-desc-max mx-auto lg:mx-0 text-text-muted text-body leading-relaxed mt-6">
          I build modern, responsive, and user-friendly websites that turn
          creative ideas into functional digital experiences.
        </p>

        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-9">
          <a
            href="#projects"
            className="px-6 py-3.5 bg-accent hover:bg-accent-hover text-text-primary text-nav font-semibold rounded-btn flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
          >
            View My Work <FiArrowUpRight className="text-lg" />
          </a>

          <a
            href="#contact"
            className="px-6 py-3.5 border border-border-muted hover:border-accent text-text-primary text-nav font-semibold rounded-btn transition-colors duration-300"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Floating Monogram Circle */}
      <div className="w-visual-box h-visual-box flex items-center justify-center shrink-0 z-10 animate-float-slow">
        <div className="w-visual-circle h-visual-circle rounded-full border-2 border-accent flex items-center justify-center bg-radial from-accent/20 to-transparent shadow-2xl shadow-accent/25">
          <span className="text-monogram font-extrabold text-accent-soft select-none">
            AG
          </span>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;