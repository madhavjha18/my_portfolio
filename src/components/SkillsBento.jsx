import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "../data/profile";

gsap.registerPlugin(ScrollTrigger);

export default function SkillsBento() {
  const ref = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".skill-card", {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#d4ff33]">
              03 // Technical Arsenal
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Stack &amp; Capabilities
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            From stateful multi-agent LangGraph workflows to full-stack MERN architecture and core
            computer science fundamentals.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROFILE.skills.map((group) => (
            <div
              key={group.category}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - r.top}px`);
              }}
              className="skill-card spotlight-card rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  className="font-mono-code text-xs font-semibold"
                  style={{ color: group.accent }}
                >
                  {group.badge}
                </span>
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: group.accent }}
                />
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-white">{group.category}</h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono-code text-xs text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
