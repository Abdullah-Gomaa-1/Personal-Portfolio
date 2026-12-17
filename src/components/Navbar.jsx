import { useEffect, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FiArrowUpRight } from "react-icons/fi";
import useUiStore from "../store/useUiStore";

const navLinks = [
  { id: "home", name: "Home", href: "#home" },
  { id: "about", name: "About", href: "#about" },
  { id: "services", name: "Services", href: "#services" },
  { id: "projects", name: "Projects", href: "#projects" },
  { id: "contact", name: "Contact", href: "#contact" },
];

function Navbar() {
  const {
    isMobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
    activeSection,
    setActiveSection,
  } = useUiStore();

  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 24);

      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress = docHeight > 0 ? (currentScrollY / docHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [setActiveSection]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-nav-surface backdrop-blur-xl border-b border-border-subtle shadow-lg"
          : "bg-bg-primary/60 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <nav className="max-w-nav-max mx-auto px-section-x h-navbar-h flex items-center justify-between">
        {/* Brand */}
        <a
          href="#home"
          onClick={closeMobileMenu}
          className="text-logo font-extrabold tracking-tight text-text-primary flex items-center gap-1"
        >
          <span>Abdullah</span>
          <span className="text-accent">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2 bg-bg-surface/80 border border-border-subtle px-2 py-1.5 rounded-full">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-4 py-2 rounded-full text-nav font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-accent text-text-primary shadow-sm"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 bg-bg-surface hover:bg-accent border border-border-muted hover:border-accent rounded-btn text-nav font-semibold text-text-primary transition-all duration-300"
        >
          <span>Let's Talk</span>
          <FiArrowUpRight className="text-base" />
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden p-2 rounded-btn border border-border-subtle bg-bg-surface text-xl text-text-primary focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-bg-surface border-t border-border-subtle px-section-x py-6 flex flex-col gap-3">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={closeMobileMenu}
                className={`px-4 py-3 rounded-btn text-nav font-medium transition-colors ${
                  isActive
                    ? "bg-accent/15 text-accent-soft border border-accent/30"
                    : "text-text-muted hover:text-text-primary hover:bg-card-hover"
                }`}
              >
                {link.name}
              </a>
            );
          })}

          <a
            href="#contact"
            onClick={closeMobileMenu}
            className="mt-2 px-5 py-3 bg-accent hover:bg-accent-hover rounded-btn text-nav font-semibold text-text-primary flex items-center justify-center gap-2 transition-colors"
          >
            <span>Let's Talk</span>
            <FiArrowUpRight />
          </a>
        </div>
      )}

      {/* Top Scroll Progress Indicator */}
      <div className="w-full h-progress-h bg-transparent">
        <div
          className="h-full bg-accent transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}

export default Navbar;