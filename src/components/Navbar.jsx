import { useEffect, useState } from "react";
import { Command, ArrowUpRight, Menu, X } from "lucide-react";
import Magnetic from "./Magnetic";
import ScrambleText from "./ScrambleText";

const NAV_ITEMS = [
  { label: "Architecture", href: "#architecture" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "DSA & Edu", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenPalette, lenis, route = "/", onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("#hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, y / max)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["#hero", ...NAV_ITEMS.map((i) => i.href)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );

    ids.forEach((sel) => {
      const el = document.querySelector(sel);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (route !== "/" && onNavigate) {
      onNavigate("/", href);
      return;
    }
    if (lenis) {
      lenis.scrollTo(href, { offset: -72, duration: 1.2 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-[#060608]/80 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Magnetic strength={0.2}>
            <a
              href="#hero"
              onClick={(e) => handleNav(e, "#hero")}
              className="group flex items-center gap-3"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-display text-sm font-extrabold tracking-tight text-[#d4ff33] transition-colors group-hover:border-[#d4ff33]/60 group-hover:bg-[#d4ff33] group-hover:text-[#060608]">
                MJ
              </span>
              <div className="hidden sm:flex flex-col leading-none whitespace-nowrap">
                <span className="font-display text-sm font-bold tracking-tight text-white">
                  Madhav Jha
                </span>
                <span className="font-mono-code text-[10px] text-zinc-400">
                  FULL-STACK · AGENTIC AI
                </span>
              </div>
            </a>
          </Magnetic>

          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1 backdrop-blur-md">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.href;
              const link = (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  className={`inline-block whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "bg-[#d4ff33] font-semibold text-[#060608]"
                      : "text-zinc-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="relative inline-block">
                    <span className="invisible select-none" aria-hidden="true">
                      {item.label}
                    </span>
                    <ScrambleText text={item.label} className="absolute inset-0" />
                  </span>
                </a>
              );
              return active ? (
                <Magnetic key={item.href} strength={0.32}>
                  {link}
                </Magnetic>
              ) : (
                link
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenPalette}
              data-cursor="CMD"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono-code text-xs text-zinc-300 transition-all hover:border-[#d4ff33]/50 hover:text-white"
            >
              <Command className="h-3.5 w-3.5 text-[#d4ff33]" />
              <span>K</span>
            </button>

            <Magnetic strength={0.25}>
              <a
                href="#contact"
                onClick={(e) => handleNav(e, "#contact")}
                data-cursor="HIRE"
                className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-[#d4ff33] px-4 py-1.5 text-xs font-semibold text-[#060608] transition-transform hover:scale-[1.03]"
              >
                <span>Let’s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scroll progress hairline */}
        <div className="h-[1px] w-full bg-white/5">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#d4ff33] via-[#38bdf8] to-[#a78bfa]"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[85] flex flex-col justify-between bg-[#060608]/95 p-6 backdrop-blur-2xl lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#d4ff33]">
              Navigation
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-4">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className="flex items-baseline gap-4 font-display text-4xl font-extrabold tracking-tight text-white transition-colors hover:text-[#d4ff33]"
              >
                <span className="font-mono-code text-xs text-zinc-500">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-between border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono-code text-xs text-zinc-200"
            >
              <Command className="h-3.5 w-3.5 text-[#d4ff33]" />
              <span>Command Palette</span>
            </button>
            <span className="font-mono-code text-xs text-zinc-500">Madhav Jha · Delhi-NCR</span>
          </div>
        </div>
      )}
    </>
  );
}
