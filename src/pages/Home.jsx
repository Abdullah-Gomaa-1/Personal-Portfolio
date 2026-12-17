import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import ProjectsSection from "../components/ProjectsSection";
import ContactSection from "../components/ContactSection";
import Reveal from "../components/Reveal";

function Home() {
  return (
    <>
      <HeroSection />

      <Reveal>
        <AboutSection />
      </Reveal>

      <Reveal>
        <ServicesSection />
      </Reveal>

      <Reveal>
        <ProjectsSection />
      </Reveal>

      <Reveal>
        <ContactSection />
      </Reveal>
    </>
  );
}

export default Home;