import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const counterRef = useRef(null);
  const barRef = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDone(true);
      onComplete?.();
      return;
    }

    const obj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete?.();
      },
    });

    tl.to(obj, {
      val: 100,
      duration: 1.05,
      ease: "power3.inOut",
      onUpdate: () => {
        const v = Math.round(obj.val);
        if (counterRef.current) {
          counterRef.current.textContent = String(v).padStart(3, "0");
        }
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${v / 100})`;
        }
      },
    })
      .to(
        ".preloader-inner",
        {
          y: -28,
          opacity: 0,
          duration: 0.38,
          ease: "power2.in",
        },
        "+=0.08"
      )
      .to(
        containerRef.current,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.72,
          ease: "expo.inOut",
        },
        "-=0.12"
      );

    return () => tl.kill();
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#060608] p-6 sm:p-10"
      aria-hidden="true"
    >
      <div className="preloader-inner flex items-center justify-between text-xs uppercase tracking-[0.22em] text-zinc-400 font-mono-code">
        <span>MADHAV JHA · PORTFOLIO</span>
        <span>DELHI-NCR · 2026</span>
      </div>

      <div className="preloader-inner flex flex-col items-center justify-center gap-6">
        <div className="flex items-baseline gap-3">
          <span
            ref={counterRef}
            className="font-display text-6xl sm:text-8xl font-extrabold tracking-tighter text-[#f4f4f6]"
          >
            000
          </span>
          <span className="font-mono-code text-sm text-[#d4ff33]">%</span>
        </div>
        <div className="h-[2px] w-48 sm:w-64 overflow-hidden rounded-full bg-white/10">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-[#d4ff33]"
          />
        </div>
      </div>

      <div className="preloader-inner flex items-center justify-between text-xs text-zinc-500 font-mono-code">
        <span>FULL-STACK · AGENTIC AI</span>
        <span>INITIALIZING EXPERIENCE</span>
      </div>
    </div>
  );
}
