import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import StarSnowField from "../components/StarSnowField";
import CursorAura from "../components/CursorAura";
import IntroGate from "../components/IntroGate";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import ProjectsSection from "../components/ProjectsSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import useUiStore from "../store/useUiStore";

const SECTION_CLASS =
  "scroll-mt-20 sm:scroll-mt-24 border-t border-border-subtle/60";

function LandingPage() {
  const lang = useUiStore((s) => s.lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="relative min-h-dvh w-full bg-bg-primary text-text-primary overflow-x-clip"
    >
      <StarSnowField count={48} className="z-0 opacity-55" />
      <CursorAura />
      <IntroGate />
      <Navbar />

      <main className="relative z-10 w-full">
        <section id="hero" className="scroll-mt-20 sm:scroll-mt-24">
          <HeroSection />
        </section>

        <section id="about" className={SECTION_CLASS}>
          <AboutSection />
        </section>

        <section id="services" className={SECTION_CLASS}>
          <ServicesSection />
        </section>

        <section id="projects" className={SECTION_CLASS}>
          <ProjectsSection />
        </section>

        <section id="contact" className={SECTION_CLASS}>
          <ContactSection />
        </section>
      </main>

      <Footer />
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}

export default AppRoutes;