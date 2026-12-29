import { useEffect, useRef, useState } from "react";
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
import ProjectDetailPage from "./components/ProjectDetailPage";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [ready, setReady] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [route, setRoute] = useState(() => window.location.pathname || "/");
  const [lenis, setLenis] = useState(null);
  const homeScrollRef = useRef(0);
  const pendingScrollTargetRef = useRef(null);

  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname || "/");
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = (path, scrollTarget) => {
    if (route === "/" && path !== "/") {
      homeScrollRef.current = window.scrollY;
    }
    pendingScrollTargetRef.current = scrollTarget || null;
    if (path !== route) {
      window.history.pushState({}, "", path);
      setRoute(path);
    } else if (scrollTarget) {
      if (lenis) lenis.scrollTo(scrollTarget, { offset: -72, duration: 1.1 });
      else document.querySelector(scrollTarget)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (route !== "/") return;
    const target = pendingScrollTargetRef.current;
    pendingScrollTargetRef.current = null;

    if (target) {
      setTimeout(() => {
        if (lenis) lenis.scrollTo(target, { offset: -72, duration: 1.1 });
        else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
      return;
    }

    const savedY = homeScrollRef.current;
    if (savedY > 0) {
      requestAnimationFrame(() => {
        if (lenis) lenis.scrollTo(savedY, { immediate: true });
        else window.scrollTo({ top: savedY, behavior: "instant" });
        ScrollTrigger.refresh();
      });
    }
  }, [route, lenis]);

  const projectMatch = route.match(/^\/projects\/([^/]+)\/?$/);
  const activeProjectId = projectMatch ? projectMatch[1] : null;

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

      <Navbar onOpenPalette={() => setPaletteOpen(true)} lenis={lenis} route={route} onNavigate={navigate} />

      {activeProjectId ? (
        <ProjectDetailPage projectId={activeProjectId} onNavigate={navigate} />
      ) : (
        <main className="relative z-10">
          <Hero ready={ready} lenis={lenis} />
          <LangGraphShowcase />
          <ProjectsSection onSelectProject={(p) => navigate(`/projects/${p.id}`)} />
          <SkillsBento />
          <AchievementsEducation />
        </main>
      )}

      <div className="relative z-10">
        <ContactFooter />
      </div>

      <CommandPalette open={paletteOpen} onClose={setPaletteOpen} lenis={lenis} route={route} onNavigate={navigate} />
    </div>
  );
}
