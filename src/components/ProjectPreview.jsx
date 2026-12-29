export default function ProjectPreview({ id, accent }) {
  if (id === "multi-agent-dba") {
    return (
      <div className="relative mb-5 h-36 w-full overflow-hidden rounded-2xl border border-white/8 bg-[#08090d] p-4">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl opacity-25"
          style={{ backgroundColor: accent }}
        />
        <svg viewBox="0 0 360 110" className="h-full w-full" aria-hidden="true">
          {/* Edges */}
          <path d="M55 55 C100 55, 110 25, 165 25" stroke="rgba(212,255,51,0.4)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
          <path d="M55 55 L165 55" stroke="rgba(56,189,248,0.45)" strokeWidth="1.5" fill="none" />
          <path d="M55 55 C100 55, 110 85, 165 85" stroke="rgba(167,139,250,0.4)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
          <path d="M235 25 C270 25, 275 55, 305 55" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" fill="none" />
          <path d="M235 55 L305 55" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" fill="none" />
          <path d="M235 85 C270 85, 275 55, 305 55" stroke="rgba(167,139,250,0.35)" strokeWidth="1.2" fill="none" />

          {/* Supervisor */}
          <rect x="12" y="38" width="56" height="34" rx="8" fill="#12141c" stroke="#d4ff33" strokeWidth="1.2" />
          <text x="40" y="58" textAnchor="middle" fill="#d4ff33" fontSize="8" fontFamily="JetBrains Mono, monospace">SUPERVISOR</text>

          {/* Subgraphs */}
          <rect x="165" y="12" width="70" height="24" rx="6" fill="#12141c" stroke="rgba(255,255,255,0.2)" />
          <text x="200" y="27" textAnchor="middle" fill="#f4f4f6" fontSize="7.5" fontFamily="JetBrains Mono, monospace">SQL ANALYST</text>

          <rect x="165" y="43" width="70" height="24" rx="6" fill="#12141c" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="200" y="58" textAnchor="middle" fill="#38bdf8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">OPTIMIZER</text>

          <rect x="165" y="74" width="70" height="24" rx="6" fill="#12141c" stroke="#a78bfa" strokeWidth="1.2" />
          <text x="200" y="89" textAnchor="middle" fill="#a78bfa" fontSize="7.5" fontFamily="JetBrains Mono, monospace">ADMIN · HITL</text>

          {/* MySQL */}
          <rect x="295" y="36" width="52" height="38" rx="8" fill="#12141c" stroke="rgba(255,255,255,0.25)" />
          <text x="321" y="53" textAnchor="middle" fill="#f4f4f6" fontSize="8" fontFamily="JetBrains Mono, monospace">MySQL</text>
          <text x="321" y="64" textAnchor="middle" fill="#9ca3af" fontSize="6.5" fontFamily="JetBrains Mono, monospace">SAFE</text>
        </svg>
      </div>
    );
  }

  if (id === "mern-task-system") {
    return (
      <div className="relative mb-5 h-36 w-full overflow-hidden rounded-2xl border border-white/8 bg-[#08090d] p-3.5">
        <div className="mb-2.5 flex items-center justify-between border-b border-white/8 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="rounded bg-[#38bdf8]/15 px-2 py-0.5 font-mono-code text-[9px] text-[#38bdf8]">
            JWT · RBAC ACTIVE
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { col: "BACKLOG", items: ["API Auth", "Schema"], color: "#9ca3af" },
            { col: "IN PROGRESS", items: ["Task Logs", "UI Grid"], color: "#38bdf8" },
            { col: "DONE", items: ["MongoDB", "Deploy"], color: "#34d399" },
          ].map((c) => (
            <div key={c.col} className="rounded-lg border border-white/6 bg-white/[0.02] p-2">
              <div className="font-mono-code text-[8px] font-semibold" style={{ color: c.color }}>
                {c.col}
              </div>
              <div className="mt-1.5 space-y-1">
                {c.items.map((it) => (
                  <div
                    key={it}
                    className="rounded bg-white/[0.04] px-1.5 py-1 font-mono-code text-[8px] text-zinc-300"
                  >
                    {it}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "blackjack-oop") {
    return (
      <div className="relative mb-5 flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/8 bg-[#08090d]">
        <div
          className="pointer-events-none absolute h-28 w-28 rounded-full blur-2xl opacity-20"
          style={{ backgroundColor: accent }}
        />
        <div className="relative flex items-center justify-center">
          <div className="flex h-24 w-16 -rotate-12 -translate-x-3 flex-col justify-between rounded-xl border border-white/20 bg-[#141622] p-2 shadow-xl transition-transform duration-500 group-hover:-rotate-[18deg] group-hover:-translate-x-5">
            <span className="font-display text-xs font-bold text-white">A♠</span>
            <span className="self-center font-display text-xl text-[#a78bfa]">♠</span>
            <span className="self-end font-display text-xs font-bold text-white">A</span>
          </div>
          <div className="flex h-24 w-16 rotate-6 translate-x-2 flex-col justify-between rounded-xl border border-[#a78bfa]/50 bg-[#1a1c2b] p-2 shadow-xl transition-transform duration-500 group-hover:rotate-12 group-hover:translate-x-4">
            <span className="font-display text-xs font-bold text-[#d4ff33]">K♦</span>
            <span className="self-center font-display text-xl text-[#d4ff33]">♦</span>
            <span className="self-end font-display text-xs font-bold text-[#d4ff33]">21</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mb-5 h-36 w-full overflow-hidden rounded-2xl border border-white/8 bg-[#08090d] p-3.5">
      <div className="mb-2.5 flex items-center justify-between border-b border-white/8 pb-2">
        <span className="font-mono-code text-[9px] text-zinc-400">responsive-grid.tsx</span>
        <span className="rounded bg-emerald-400/15 px-2 py-0.5 font-mono-code text-[9px] text-emerald-400">
          LIVE ON VERCEL
        </span>
      </div>
      <div className="grid grid-cols-12 gap-2 h-20">
        <div className="col-span-7 rounded-lg border border-white/10 bg-gradient-to-br from-emerald-400/15 to-cyan-400/5 p-2.5 flex flex-col justify-between">
          <div className="h-2 w-16 rounded-full bg-emerald-400/50" />
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded-full bg-white/15" />
            <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
          </div>
        </div>
        <div className="col-span-5 flex flex-col gap-2">
          <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.03]" />
          <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.03]" />
        </div>
      </div>
    </div>
  );
}
