import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import AmbientCanvas from "./components/AmbientCanvas";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LangGraphShowcase from "./components/LangGraphShowcase";
import ProjectsSection from "./components/ProjectsSection";
import SkillsBento from "./components/SkillsBento";
import AchievementsEducation from "./components/AchievementsEducation";
import ContactFooter from "./components/ContactFooter";
import CommandPalette from "./components/CommandPalette";
import ProjectModal from "./components/ProjectModal";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [ready, setReady] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    setLenis(instance);

    instance.on("scroll", ScrollTrigger.update);
    const updateTicker = (time) => instance.raf(time * 1000);
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      instance.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#060608] text-[#f4f4f6]">
      <Preloader onComplete={() => setReady(true)} />
      <CustomCursor />
      <AmbientCanvas />
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar onOpenPalette={() => setPaletteOpen(true)} lenis={lenis} />

      <main className="relative z-10">
        <Hero ready={ready} lenis={lenis} />
        <LangGraphShowcase />
        <ProjectsSection onSelectProject={setActiveProject} />
        <SkillsBento />
        <AchievementsEducation />
      </main>

      <div className="relative z-10">
        <ContactFooter />
      </div>

      <CommandPalette open={paletteOpen} onClose={setPaletteOpen} lenis={lenis} />
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}
