import { useEffect } from "react";
import { X, ArrowUpRight, Code2, CheckCircle2 } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-xl animate-[fadeIn_0.2s_ease-out]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0c0d12] p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center gap-3">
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
          <span className="font-mono-code text-xs text-zinc-400">{project.year}</span>
        </div>

        <h3 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
          {project.title}
        </h3>

        <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-300">{project.summary}</p>

        {/* Metrics */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {project.metrics.map((m) => (
            <div
              key={m.k}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
            >
              <div className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-400">
                {m.k}
              </div>
              <div className="mt-1 font-display text-sm sm:text-base font-bold text-white">
                {m.v}
              </div>
            </div>
          ))}
        </div>

        {/* Engineering Breakdown */}
        <div className="mt-8 space-y-4">
          <h4 className="font-mono-code text-xs uppercase tracking-[0.2em] text-zinc-400">
            Engineering Breakdown
          </h4>
          {project.highlights.map((h) => (
            <div
              key={h.title}
              className="rounded-2xl border border-white/8 bg-white/[0.02] p-4 sm:p-5"
            >
              <div className="flex items-center gap-2 font-display text-base font-bold text-white">
                <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: project.accent }} />
                <span>{h.title}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{h.desc}</p>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="mt-7 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-code text-xs text-zinc-300"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#d4ff33] px-5 py-2.5 text-sm font-semibold text-[#060608] transition-transform hover:scale-[1.03]"
            >
              <Code2 className="h-4 w-4" />
              <span>View Source on GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/40"
            >
              <span>Live Deployment</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
