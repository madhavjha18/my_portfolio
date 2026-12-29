import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { PROFILE } from "../data/profile";

gsap.registerPlugin(ScrollTrigger);

export default function AchievementsEducation() {
  const ref = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".ach-card", {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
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
    <section id="achievements" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#d4ff33]">
              04 // Problem Solving &amp; Foundation
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              DSA &amp; Education
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Consistent algorithmic problem solving across competitive platforms paired with a strong
            Computer Science &amp; Engineering curriculum.
          </p>
        </div>

        {/* Competitive Programming Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.achievements.map((item) => (
            <a
              key={item.platform}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - r.top}px`);
              }}
              className="ach-card spotlight-card group rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-zinc-400">
                    <Award className="h-3.5 w-3.5 text-[#d4ff33]" />
                    {item.platform}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d4ff33]" />
                </div>
                <div className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white group-hover:text-[#d4ff33] transition-colors">
                  {item.count}
                </div>
                <div className="mt-1 text-sm font-medium text-zinc-200">{item.label}</div>
              </div>
              <div className="mt-5 border-t border-white/10 pt-3 font-mono-code text-[11px] text-zinc-500">
                {item.topics}
              </div>
            </a>
          ))}
        </div>

        {/* Education Feature Card */}
        <div
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - r.left}px`);
            e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - r.top}px`);
          }}
          className="ach-card spotlight-card mt-6 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#38bdf8]">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <div className="font-mono-code text-xs uppercase tracking-wider text-[#38bdf8]">
                  {PROFILE.education.period} · {PROFILE.education.location}
                </div>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                  {PROFILE.education.degree}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{PROFILE.education.institution}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 text-left sm:text-right">
              <div className="font-mono-code text-[10px] uppercase tracking-widest text-zinc-500">
                Academic Standing
              </div>
              <div className="mt-1 font-display text-lg font-extrabold text-[#d4ff33]">
                CGPA {PROFILE.education.cgpa}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
