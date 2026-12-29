import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight, Sparkles, Terminal } from "lucide-react";
import { PROFILE } from "../data/profile";
import Magnetic from "./Magnetic";

export default function Hero({ ready, lenis }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!ready) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.65 })
        .from(
          ".hero-line",
          {
            yPercent: 110,
            rotateX: -12,
            opacity: 0,
            duration: 0.95,
            stagger: 0.1,
          },
          "-=0.4"
        )
        .from(
          ".hero-fade",
          {
            y: 24,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
          },
          "-=0.55"
        );

      // Animated counters
      document.querySelectorAll(".hero-stat-num").forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          delay: 0.25,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = decimals > 0 ? obj.val.toFixed(decimals) : Math.round(obj.val);
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [ready]);

  const scrollTo = (id) => {
    if (lenis) lenis.scrollTo(id, { offset: -72, duration: 1.2 });
    else document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative flex min-h-screen flex-col justify-between pt-28 pb-10"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Eyebrow */}
        <div className="hero-eyebrow mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d4ff33] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d4ff33]" />
            </span>
            <span className="font-mono-code text-[11px] uppercase tracking-wider text-zinc-300">
              {PROFILE.availability}
            </span>
          </div>

          <span className="font-mono-code text-xs text-zinc-400">
            {PROFILE.location} · B.Tech CSE ’27
          </span>
        </div>

        {/* Monumental Display Headline */}
        <h1 className="font-display text-[clamp(2.5rem,7.2vw,6.4rem)] font-extrabold leading-[0.94] tracking-[-0.035em] text-[#f4f4f6]">
          <span className="line-mask">
            <span className="hero-line block">ENGINEERING</span>
          </span>
          <span className="line-mask">
            <span className="hero-line block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4ff33] via-[#a3e635] to-[#38bdf8]">
                AGENTIC AI
              </span>{" "}
              &amp;
            </span>
          </span>
          <span className="line-mask">
            <span className="hero-line block">SCALABLE WEB.</span>
          </span>
        </h1>

        {/* Sub-grid: Bio + CTAs + Stats */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-7">
            <p className="hero-fade max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
              I’m <span className="font-semibold text-white">Madhav Jha</span> — a Full-Stack
              Developer &amp; Agentic AI builder crafting{" "}
              <span className="text-[#d4ff33]">LangGraph multi-agent systems</span>, secure{" "}
              <span className="text-[#38bdf8]">MERN applications</span>, and high-craft interactive
              interfaces backed by <span className="text-white font-medium">800+ DSA solutions</span>.
            </p>

            <div className="hero-fade flex flex-wrap items-center gap-3.5">
              <Magnetic strength={0.25}>
                <button
                  type="button"
                  onClick={() => scrollTo("#projects")}
                  data-cursor="WORK"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#d4ff33] px-6 py-3 text-sm font-semibold text-[#060608] transition-all hover:shadow-[0_0_32px_rgba(212,255,51,0.35)]"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>
              </Magnetic>

              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => scrollTo("#architecture")}
                  data-cursor="GRAPH"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-[#38bdf8]/60 hover:bg-white/[0.08]"
                >
                  <Sparkles className="h-4 w-4 text-[#38bdf8]" />
                  <span>Live LangGraph Demo</span>
                </button>
              </Magnetic>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-3 font-mono-code text-xs text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
              >
                <Terminal className="h-3.5 w-3.5 text-[#d4ff33]" />
                <span>github/madhavjha18</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* 4-Card Telemetry Stats */}
          <div className="hero-fade lg:col-span-5 grid grid-cols-2 gap-3">
            {PROFILE.stats.map((s) => (
              <div
                key={s.label}
                className="spotlight-card rounded-2xl p-4 sm:p-5"
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - r.top}px`);
                }}
              >
                <div className="flex items-baseline gap-1">
                  <span
                    className="hero-stat-num font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
                    data-target={s.value}
                    data-decimals={s.decimals || 0}
                  >
                    {s.value}
                  </span>
                  <span className="font-display text-lg font-bold text-[#d4ff33]">{s.suffix}</span>
                </div>
                <div className="mt-1 text-xs font-medium text-zinc-200">{s.label}</div>
                <div className="mt-0.5 font-mono-code text-[10px] text-zinc-500">{s.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Kinetic Marquee Strip */}
      <div className="hero-fade mt-14 border-y border-white/10 bg-white/[0.02] py-3.5 overflow-hidden">
        <div className="marquee-track flex items-center gap-8">
          {[...PROFILE.marqueeItems, ...PROFILE.marqueeItems].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-display text-sm sm:text-base font-bold tracking-[0.14em] text-zinc-300">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4ff33]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
