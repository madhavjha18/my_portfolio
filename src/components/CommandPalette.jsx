import { useEffect, useState } from "react";
import { Search, ArrowUpRight, Copy, Compass } from "lucide-react";
import { PROFILE } from "../data/profile";

export default function CommandPalette({ open, onClose, lenis, route = "/", onNavigate }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onClose((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        onClose(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const actions = [
    { label: "Go to Top / Hero", type: "scroll", target: "#hero" },
    { label: "Go to Interactive LangGraph Architecture", type: "scroll", target: "#architecture" },
    { label: "Go to Featured Projects", type: "scroll", target: "#projects" },
    { label: "Go to Stack & Skills", type: "scroll", target: "#skills" },
    { label: "Go to DSA & Education", type: "scroll", target: "#achievements" },
    { label: "Go to Contact", type: "scroll", target: "#contact" },
    ...PROFILE.projects.map((p) => ({
      label: `Open Project: ${p.shortTitle} (/projects/${p.id})`,
      type: "route",
      path: `/projects/${p.id}`,
    })),
    { label: `Copy Email (${PROFILE.email})`, type: "copy", value: PROFILE.email },
    { label: `Copy Phone (${PROFILE.phone})`, type: "copy", value: PROFILE.phone },
    { label: "Open GitHub Profile", type: "url", value: PROFILE.links.github },
    { label: "Open LinkedIn Profile", type: "url", value: PROFILE.links.linkedin },
    { label: "Open LeetCode Profile", type: "url", value: PROFILE.links.leetcode },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const runAction = async (a) => {
    onClose(false);
    setQuery("");
    if (a.type === "route" && onNavigate) {
      onNavigate(a.path);
    } else if (a.type === "scroll") {
      if (route !== "/" && onNavigate) {
        onNavigate("/", a.target);
        return;
      }
      if (lenis) lenis.scrollTo(a.target, { offset: -72, duration: 1.1 });
      else document.querySelector(a.target)?.scrollIntoView({ behavior: "smooth" });
    } else if (a.type === "copy") {
      await navigator.clipboard.writeText(a.value).catch(() => {});
    } else if (a.type === "url") {
      window.open(a.value, "_blank", "noreferrer");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex items-start justify-center bg-black/75 pt-24 px-4 backdrop-blur-md"
      onClick={() => onClose(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0c0d12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#d4ff33]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a section, link, or action..."
            className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
          />
          <span className="rounded border border-white/15 px-1.5 py-0.5 font-mono-code text-[10px] text-zinc-400">
            ESC
          </span>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.map((a) => (
            <button
              key={a.label}
              type="button"
              onClick={() => runAction(a)}
              className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm text-zinc-200 transition-colors hover:bg-white/[0.06] hover:text-[#d4ff33]"
            >
              <span>{a.label}</span>
              {a.type === "scroll" && <Compass className="h-3.5 w-3.5 opacity-60" />}
              {a.type === "copy" && <Copy className="h-3.5 w-3.5 opacity-60" />}
              {a.type === "url" && <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />}
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="px-4 py-6 text-center font-mono-code text-xs text-zinc-500">
              No matching commands.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
