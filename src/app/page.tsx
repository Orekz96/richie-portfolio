import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import PortfolioSwitcher from "@/components/layout/PortfolioSwitcher";
import type { PortfolioPanels } from "@/components/layout/sectionNavigation";

export default function HomePage() {
  const panels: PortfolioPanels = {
    home: <Hero />,
    about: <About />,
    experience: <Experience />,
    projects: <Projects />,
    skills: <Skills />,
    contact: <Contact />,
  };

  return (
    <PortfolioSwitcher panels={panels} />
  );
}
