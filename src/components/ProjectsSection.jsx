import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Code2, Layers } from "lucide-react";
import { PROFILE } from "../data/profile";
import ProjectPreview from "./ProjectPreview";
import ScrambleText from "./ScrambleText";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection({ onSelectProject }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        y: 44,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
    const rx = ((y - r.height / 2) / r.height) * -4.5;
    const ry = ((x - r.width / 2) / r.width) * 4.5;
    gsap.to(card, {
      rotateX: rx,
      rotateY: ry,
      y: -4,
      transformPerspective: 1000,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleCardLeave = (e) => {
    gsap.to(e.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      y: 0,
      transformPerspective: 1000,
      duration: 0.6,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <section id="projects" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#d4ff33]">
              02 // Selected Engineering Work
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Click any project to inspect the full architectural breakdown, security guardrails, and
            live repository links.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROFILE.projects.map((p) => (
            <article
              key={p.id}
              onClick={() => onSelectProject(p)}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              data-cursor="VIEW"
              className="project-card spotlight-card group cursor-pointer rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                {/* Visual Preview */}
                <ProjectPreview id={p.id} accent={p.accent} />

                {/* Top Row */}
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-code text-xs text-zinc-500">
                    {p.number} · {p.year}
                  </span>
                  <span
                    className="rounded-full border px-3 py-1 font-mono-code text-[10px] font-semibold uppercase tracking-wider"
                    style={{
                      borderColor: `${p.accent}50`,
                      color: p.accent,
                      backgroundColor: `${p.accent}12`,
                    }}
                  >
                    {p.category}
                  </span>
                </div>

                {/* Title & Summary */}
                <h3 className="relative mt-5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white transition-colors duration-300 group-hover:text-[#d4ff33]">
                  <span className="invisible block select-none" aria-hidden="true">
                    {p.title}
                  </span>
                  <ScrambleText text={p.title} className="absolute inset-0 block" />
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{p.summary}</p>

                {/* Metrics Strip */}
                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {p.metrics.map((m) => (
                    <div
                      key={m.k}
                      className="min-w-0 rounded-xl border border-white/8 bg-white/[0.025] px-3 py-2.5"
                    >
                      <div className="truncate font-mono-code text-[9px] uppercase tracking-wider text-zinc-500">
                        {m.k}
                      </div>
                      <div className="mt-0.5 truncate font-display text-xs font-bold text-white">
                        {m.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Tech + Links */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-code text-[10px] text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                  {p.tech.length > 4 && (
                    <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono-code text-[10px] text-zinc-500">
                      +{p.tech.length - 4}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${p.title} GitHub`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-zinc-300 transition-colors hover:border-[#d4ff33] hover:text-[#d4ff33]"
                    >
                      <Code2 className="h-4 w-4" />
                    </a>
                  )}
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono-code text-[11px] text-white transition-colors group-hover:border-[#d4ff33] group-hover:bg-[#d4ff33] group-hover:text-[#060608]">
                    <Layers className="h-3.5 w-3.5" />
                    <ScrambleText text="View Page" className="whitespace-nowrap" />
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
