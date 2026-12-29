import { useState, useEffect } from "react";
import { ShieldCheck, Cpu, Database, Lock, GitBranch, Sparkles, Terminal, Play } from "lucide-react";

const SCENARIOS = [
  {
    id: "analyst",
    label: "01 · Read-Only Query",
    prompt: "Show top 5 customers by revenue last quarter (hide emails)",
    activeNodes: ["pii", "supervisor", "analyst", "mysql"],
    badge: "SELECT ONLY · PII MASKED",
    badgeColor: "#d4ff33",
    trace: [
      "[PII Guard] Regex masked 2 email/phone patterns before LLM call",
      "[Supervisor] Intent=analytics -> routing to sql_analyst_subgraph",
      "[SQL Analyst] Keyword guard verified read-only SELECT; loop_count=1/5",
      "[Self-Correction] Syntax error caught -> rewritten autonomously via SQLAlchemy",
      "[Context Guard] Result-set truncated safely; returning formatted output",
    ],
  },
  {
    id: "optimizer",
    label: "02 · Query Optimization",
    prompt: "Why is the orders_2025 join taking 4.2s?",
    activeNodes: ["pii", "supervisor", "optimizer", "mysql"],
    badge: "EXPLAIN ANALYZE · INDEX HINT",
    badgeColor: "#38bdf8",
    trace: [
      "[PII Guard] Message sanitized; shared TypedDict state initialized",
      "[Supervisor] Intent=performance -> routing to query_optimizer_subgraph",
      "[Query Optimizer] Inspected EXPLAIN plan -> detected full table scan",
      "[Recommendation] Suggested composite index (customer_id, created_at)",
    ],
  },
  {
    id: "admin",
    label: "03 · Schema DDL (HITL)",
    prompt: "Add status_idx on orders or DROP DATABASE prod",
    activeNodes: ["pii", "supervisor", "admin", "hitl", "mysql"],
    badge: "HITL APPROVAL · DROP BLOCKED",
    badgeColor: "#a78bfa",
    trace: [
      "[Security Policy] DROP DATABASE / TRUNCATE permanently blocked",
      "[Supervisor] Intent=DDL -> isolated schema_admin_subgraph",
      "[HITL Gate] Execution paused: awaiting mandatory human approval",
      "[Human Approved] Executed CREATE INDEX status_idx safely",
    ],
  },
];

const NODES = {
  pii: {
    title: "PII Redaction Middleware",
    sub: "Regex Masking",
    icon: ShieldCheck,
    desc: "Masks emails, phone numbers, and card patterns before any message reaches the external Groq LLM.",
  },
  supervisor: {
    title: "LLM Supervisor Node",
    sub: "Groq API · Conditional Edges",
    icon: Cpu,
    desc: "Maintains typed shared graph state (messages, routing, status, loop-count) and delegates dynamically.",
  },
  analyst: {
    title: "SQL Analyst Subgraph",
    sub: "Read-Only SELECT",
    icon: Terminal,
    desc: "Restricted to SELECT execution via keyword blocking with autonomous error-driven SQL self-correction.",
  },
  optimizer: {
    title: "Query Optimizer Subgraph",
    sub: "Execution Plans",
    icon: Sparkles,
    desc: "Evaluates slow queries, inspects execution bottlenecks, and proposes index/query improvements.",
  },
  admin: {
    title: "Schema Admin Subgraph",
    sub: "Isolated DDL",
    icon: GitBranch,
    desc: "Handles schema-modifying DDL in isolation; catastrophic DROP DATABASE & TRUNCATE are permanently blocked.",
  },
  hitl: {
    title: "Human-in-the-Loop Gate",
    sub: "Mandatory Approval",
    icon: Lock,
    desc: "Pauses graph execution before any DDL mutation so a human operator explicitly approves or rejects.",
  },
  mysql: {
    title: "MySQL + SQLAlchemy",
    sub: "Loop-Capped Execution",
    icon: Database,
    desc: "Executes validated queries with result-set truncation and loop-count safety caps to prevent token blow-up.",
  },
};

function evaluateCustomPrompt(raw) {
  let maskedCount = 0;
  const sanitized = raw
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, () => {
      maskedCount += 1;
      return "[EMAIL_REDACTED]";
    })
    .replace(/(\+?\d[\d\s-]{7,}\d)/g, () => {
      maskedCount += 1;
      return "[PHONE_REDACTED]";
    });

  const lower = sanitized.toLowerCase();
  const isCatastrophic = /drop\s+database|truncate\s+/i.test(lower);
  const isDDL = /alter\s+|create\s+|add\s+column|index|drop\s+/i.test(lower);
  const isOpt = /slow|optimi|explain|latency|performance|fast|index/i.test(lower);

  if (isCatastrophic || isDDL) {
    return {
      prompt: sanitized,
      activeNodes: ["pii", "supervisor", "admin", "hitl", "mysql"],
      badge: isCatastrophic ? "CATASTROPHIC OP BLOCKED" : "HITL APPROVAL REQUIRED",
      badgeColor: "#a78bfa",
      trace: [
        `[PII Guard] ${maskedCount > 0 ? `Masked ${maskedCount} sensitive pattern(s)` : "No PII detected"} -> "${sanitized}"`,
        "[Supervisor] Intent=DDL -> isolated schema_admin_subgraph",
        isCatastrophic
          ? "[Security Policy] Permanent block triggered for DROP DATABASE / TRUNCATE"
          : "[HITL Gate] Execution paused awaiting human operator approval",
      ],
    };
  }

  if (isOpt) {
    return {
      prompt: sanitized,
      activeNodes: ["pii", "supervisor", "optimizer", "mysql"],
      badge: "QUERY OPTIMIZER · EXPLAIN",
      badgeColor: "#38bdf8",
      trace: [
        `[PII Guard] ${maskedCount > 0 ? `Masked ${maskedCount} sensitive pattern(s)` : "Payload clean"} -> "${sanitized}"`,
        "[Supervisor] Intent=performance -> routing to query_optimizer_subgraph",
        "[Query Optimizer] Analyzing execution plan & index selectivity on MySQL",
      ],
    };
  }

  return {
    prompt: sanitized,
    activeNodes: ["pii", "supervisor", "analyst", "mysql"],
    badge: "READ-ONLY SELECT · SAFE",
    badgeColor: "#d4ff33",
    trace: [
      `[PII Guard] ${maskedCount > 0 ? `Masked ${maskedCount} sensitive pattern(s)` : "Payload clean"} -> "${sanitized}"`,
      "[Supervisor] Intent=analytics -> routing to sql_analyst_subgraph",
      "[SQL Analyst] Read-only SELECT verified; executing via SQLAlchemy (loop 1/5)",
    ],
  };
}

export default function LangGraphShowcase() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [customInput, setCustomInput] = useState("");
  const [customResult, setCustomResult] = useState(null);
  const [selectedNode, setSelectedNode] = useState("supervisor");

  const scenario = customResult || SCENARIOS[scenarioIdx];

  useEffect(() => {
    const firstSub = scenario.activeNodes[2] || "supervisor";
    setSelectedNode(firstSub);
  }, [scenarioIdx, customResult]);

  const handleRunCustom = (e) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    setCustomResult(evaluateCustomPrompt(customInput.trim()));
  };

  const isActive = (key) => scenario.activeNodes.includes(key);
  const info = NODES[selectedNode];
  const InfoIcon = info.icon;

  return (
    <section id="architecture" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#d4ff33]">
              01 // Interactive System Architecture
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Multi-Agent LangGraph Flow
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Test preset scenarios or enter your own query (try including an email or{" "}
            <span className="font-mono-code text-zinc-200">DROP DATABASE</span>) to watch PII
            masking and supervisor routing live.
          </p>
        </div>

        {/* Scenario Switcher + Custom Prompt Bar */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            {SCENARIOS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setCustomResult(null);
                  setScenarioIdx(idx);
                }}
                data-cursor="SIM"
                className={`rounded-full px-4 py-2 font-mono-code text-xs transition-all ${
                  !customResult && scenarioIdx === idx
                    ? "bg-[#d4ff33] font-semibold text-[#060608] shadow-[0_0_24px_rgba(212,255,51,0.28)]"
                    : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleRunCustom} className="flex w-full max-w-md items-center gap-2">
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Try: Find orders for dev@acme.com..."
              className="w-full rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-mono-code text-xs text-white placeholder-zinc-500 focus:border-[#d4ff33]/60 focus:outline-none"
            />
            <button
              type="submit"
              data-cursor="RUN"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 font-mono-code text-xs font-semibold text-white transition-colors hover:bg-[#d4ff33] hover:text-[#060608]"
            >
              <Play className="h-3 w-3" />
              <span>Run</span>
            </button>
          </form>
        </div>

        {/* Interactive Graph + Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Graph Canvas */}
          <div className="spotlight-card relative lg:col-span-8 rounded-3xl p-5 sm:p-8 overflow-hidden">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="font-mono-code text-xs text-zinc-300 truncate max-w-full">
                <span className="text-[#d4ff33]">prompt$</span> "{scenario.prompt}"
              </div>
              <span
                className="rounded-full border px-3 py-1 font-mono-code text-[10px] font-semibold uppercase tracking-wider"
                style={{
                  borderColor: `${scenario.badgeColor}55`,
                  color: scenario.badgeColor,
                  backgroundColor: `${scenario.badgeColor}14`,
                }}
              >
                {scenario.badge}
              </span>
            </div>

            {/* Animated SVG Data-Flow Overlay (desktop) */}
            <svg
              viewBox="0 0 600 220"
              className="pointer-events-none absolute inset-x-8 top-24 hidden h-56 w-[calc(100%-4rem)] sm:block opacity-60"
              aria-hidden="true"
            >
              <path
                d="M170 150 C215 150, 210 40, 240 40"
                stroke={isActive("analyst") ? "#d4ff33" : "rgba(255,255,255,0.08)"}
                strokeWidth="1.5"
                strokeDasharray="5 5"
                fill="none"
              />
              <path
                d="M170 150 C205 150, 210 110, 240 110"
                stroke={isActive("optimizer") ? "#38bdf8" : "rgba(255,255,255,0.08)"}
                strokeWidth="1.5"
                strokeDasharray="5 5"
                fill="none"
              />
              <path
                d="M170 150 C215 150, 210 180, 240 180"
                stroke={isActive("admin") ? "#a78bfa" : "rgba(255,255,255,0.08)"}
                strokeWidth="1.5"
                strokeDasharray="5 5"
                fill="none"
              />
              <path
                d="M360 110 C400 110, 405 150, 435 150"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.5"
                strokeDasharray="5 5"
                fill="none"
              />
              <path
                d="M360 180 C400 180, 405 60, 435 60"
                stroke={isActive("hitl") ? "#a78bfa" : "rgba(255,255,255,0.08)"}
                strokeWidth="1.5"
                strokeDasharray="5 5"
                fill="none"
              />
            </svg>

            {/* Flow Pipeline Grid */}
            <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-3 items-center">
              {/* Column 1: PII + Supervisor */}
              <div className="space-y-4">
                {["pii", "supervisor"].map((key) => {
                  const node = NODES[key];
                  const Icon = node.icon;
                  const active = isActive(key);
                  const selected = selectedNode === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedNode(key)}
                      data-cursor="NODE"
                      className={`w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
                        selected
                          ? "border-[#d4ff33] bg-[#d4ff33]/10 shadow-[0_0_24px_rgba(212,255,51,0.16)]"
                          : active
                          ? "border-white/25 bg-[#0e1017]/90 hover:border-white/40"
                          : "border-white/8 bg-white/[0.02] opacity-45"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon className={`h-4 w-4 ${active ? "text-[#d4ff33]" : "text-zinc-500"}`} />
                        {active && (
                          <span className="h-2 w-2 rounded-full bg-[#d4ff33] animate-pulse" />
                        )}
                      </div>
                      <div className="mt-2.5 font-display text-sm font-bold text-white">
                        {node.title}
                      </div>
                      <div className="mt-0.5 font-mono-code text-[11px] text-zinc-400">
                        {node.sub}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Column 2: 3 Subgraphs */}
              <div className="space-y-3">
                {["analyst", "optimizer", "admin"].map((key) => {
                  const node = NODES[key];
                  const Icon = node.icon;
                  const active = isActive(key);
                  const selected = selectedNode === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedNode(key)}
                      data-cursor="NODE"
                      className={`w-full rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                        selected
                          ? "border-[#38bdf8] bg-[#38bdf8]/12 shadow-[0_0_24px_rgba(56,189,248,0.18)]"
                          : active
                          ? "border-[#38bdf8]/50 bg-[#0e1017]/90"
                          : "border-white/8 bg-[#0c0d12]/80 opacity-40 hover:opacity-75"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Icon
                            className={`h-4 w-4 ${active ? "text-[#38bdf8]" : "text-zinc-500"}`}
                          />
                          <span className="font-display text-sm font-bold text-white">
                            {node.title}
                          </span>
                        </div>
                        {active && (
                          <span className="h-2 w-2 rounded-full bg-[#38bdf8] animate-pulse" />
                        )}
                      </div>
                      <div className="mt-1 pl-6 font-mono-code text-[11px] text-zinc-400">
                        {node.sub}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Column 3: HITL + MySQL */}
              <div className="space-y-4">
                {["hitl", "mysql"].map((key) => {
                  const node = NODES[key];
                  const Icon = node.icon;
                  const active = isActive(key);
                  const selected = selectedNode === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedNode(key)}
                      data-cursor="NODE"
                      className={`w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
                        selected
                          ? "border-[#a78bfa] bg-[#a78bfa]/12 shadow-[0_0_24px_rgba(167,139,250,0.18)]"
                          : active
                          ? "border-white/25 bg-[#0e1017]/90 hover:border-white/40"
                          : "border-white/8 bg-[#0c0d12]/80 opacity-40 hover:opacity-75"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon
                          className={`h-4 w-4 ${active ? "text-[#a78bfa]" : "text-zinc-500"}`}
                        />
                        {active && (
                          <span className="h-2 w-2 rounded-full bg-[#a78bfa] animate-pulse" />
                        )}
                      </div>
                      <div className="mt-2.5 font-display text-sm font-bold text-white">
                        {node.title}
                      </div>
                      <div className="mt-0.5 font-mono-code text-[11px] text-zinc-400">
                        {node.sub}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Inspector + Execution Trace */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="spotlight-card rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d4ff33]/30 bg-[#d4ff33]/10 text-[#d4ff33]">
                  <InfoIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono-code text-[10px] uppercase tracking-widest text-zinc-400">
                    Node Inspector
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{info.title}</h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">{info.desc}</p>
            </div>

            <div className="spotlight-card flex-1 rounded-3xl p-6">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-zinc-400">
                  Graph Execution Trace
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="space-y-2.5 font-mono-code text-[11px] leading-relaxed">
                {scenario.trace.map((line, i) => (
                  <div
                    key={`${line}-${i}`}
                    className="rounded-lg border border-white/5 bg-black/40 px-3 py-2 text-zinc-300"
                  >
                    <span className="mr-2 text-[#d4ff33]">0{i + 1}</span>
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
