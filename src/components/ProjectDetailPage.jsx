import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Code2 } from "lucide-react";
import { PROFILE } from "../data/profile";
import ProjectPreview from "./ProjectPreview";
import BlackjackInteractive from "./BlackjackInteractive";
import Magnetic from "./Magnetic";

export default function ProjectDetailPage({ projectId, onNavigate }) {
  const rootRef = useRef(null);
  const idx = PROFILE.projects.findIndex((p) => p.id === projectId);
  const project = idx >= 0 ? PROFILE.projects[idx] : PROFILE.projects[0];
  const prevProject = PROFILE.projects[(idx - 1 + PROFILE.projects.length) % PROFILE.projects.length];
  const nextProject = PROFILE.projects[(idx + 1) % PROFILE.projects.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".detail-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, rootRef);
    return () => ctx.revert();
  }, [projectId]);

  return (
    <div ref={rootRef} className="relative z-10 min-h-screen pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Top Breadcrumb & Back */}
        <div className="detail-reveal mb-8 flex flex-wrap items-center justify-between gap-4">
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={() => onNavigate("/")}
              data-cursor="BACK"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono-code text-xs text-zinc-200 transition-colors hover:border-[#d4ff33]/60 hover:text-[#d4ff33]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Portfolio</span>
            </button>
          </Magnetic>

          <span className="font-mono-code text-xs text-zinc-500">
            /projects/{project.id}
          </span>
        </div>

        {/* Category & Title */}
        <div className="detail-reveal flex flex-wrap items-center gap-3">
          <span
            className="rounded-full border px-3 py-1 font-mono-code text-[11px] font-semibold uppercase tracking-wider"
            style={{
              borderColor: `${project.accent}55`,
              color: project.accent,
              backgroundColor: `${project.accent}14`,
            }}
          >
            {project.category}
          </span>
          <span className="font-mono-code text-xs text-zinc-400">
            {project.number} · {project.year}
          </span>
        </div>

        <h1 className="detail-reveal mt-5 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
          {project.title}
        </h1>

        <p className="detail-reveal mt-5 text-base sm:text-lg leading-relaxed text-zinc-300">
          {project.summary}
        </p>

        {/* Action Links */}
        <div className="detail-reveal mt-7 flex flex-wrap items-center gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 rounded-full bg-[#d4ff33] px-5 py-2.5 text-sm font-semibold text-[#060608] transition-transform hover:scale-[1.03]"
            >
              <Code2 className="h-4 w-4" />
              <span>View Repository</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/40"
            >
              <span>Live Deployment</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>

        {/* Metrics Grid */}
        <div className="detail-reveal mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div key={m.k} className="spotlight-card rounded-2xl p-5">
              <div className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-400">
                {m.k}
              </div>
              <div className="mt-1 font-display text-xl font-bold text-white">{m.v}</div>
            </div>
          ))}
        </div>

        {/* UI Preview or Playable Demo */}
        <div className="detail-reveal mt-10">
          {project.deepDive?.playableBlackjack ? (
            <BlackjackInteractive />
          ) : (
            <div className="spotlight-card rounded-3xl p-5 sm:p-7">
              <div className="mb-3 font-mono-code text-xs uppercase tracking-widest text-zinc-400">
                UI &amp; System Visual
              </div>
              <ProjectPreview id={project.id} accent={project.accent} />
              {project.deepDive?.overview && (
                <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                  {project.deepDive.overview}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Deep Dive Sections (Rules / Architecture / UI Flow) */}
        {project.deepDive?.sections?.map((sec) => (
          <div key={sec.heading} className="detail-reveal mt-8 spotlight-card rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              {sec.heading}
            </h2>
            <ul className="mt-4 space-y-3">
              {sec.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" style={{ color: project.accent }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Engineering Highlights */}
        <div className="detail-reveal mt-8 space-y-4">
          <h2 className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#d4ff33]">
            Engineering Breakdown
          </h2>
          {project.highlights.map((h) => (
            <div key={h.title} className="spotlight-card rounded-2xl p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold text-white">{h.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{h.desc}</p>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="detail-reveal mt-8 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono-code text-xs text-zinc-300"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Prev / Next Project Navigation */}
        <div className="detail-reveal mt-16 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onNavigate(`/projects/${prevProject.id}`)}
            className="spotlight-card group rounded-2xl p-5 text-left"
          >
            <div className="flex items-center gap-2 font-mono-code text-[11px] text-zinc-500">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous Project</span>
            </div>
            <div className="mt-2 font-display text-lg font-bold text-white group-hover:text-[#d4ff33] transition-colors">
              {prevProject.shortTitle}
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(`/projects/${nextProject.id}`)}
            className="spotlight-card group rounded-2xl p-5 text-right"
          >
            <div className="flex items-center justify-end gap-2 font-mono-code text-[11px] text-zinc-500">
              <span>Next Project</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
            <div className="mt-2 font-display text-lg font-bold text-white group-hover:text-[#d4ff33] transition-colors">
              {nextProject.shortTitle}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
