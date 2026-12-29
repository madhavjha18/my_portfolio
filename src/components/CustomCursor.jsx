import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState("");
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };
    const ring = { x: pos.x, y: pos.y };
    let rafId = 0;

    const updateTargetAt = (x, y) => {
      const el = document.elementFromPoint(x, y);
      const target = el?.closest?.("[data-cursor], a, button");
      if (target) {
        const customLabel = target.getAttribute("data-cursor");
        setHovering(true);
        setLabel(customLabel || "");
      } else {
        setHovering(false);
        setLabel("");
      }
    };

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      pos.active = true;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
      updateTargetAt(pos.x, pos.y);
    };

    const onScroll = () => {
      if (!pos.active) return;
      updateTargetAt(pos.x, pos.y);
    };

    const tick = () => {
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 rounded-full bg-[#d4ff33] transition-opacity duration-200 ${
          label ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[89] flex items-center justify-center rounded-full border transition-all duration-200 ease-out ${
          label
            ? "h-11 w-11 border-[#d4ff33] bg-[#d4ff33] text-[#060608] shadow-[0_0_22px_rgba(212,255,51,0.32)]"
            : hovering
            ? "h-9 w-9 border-[#d4ff33]/75 bg-[#d4ff33]/10"
            : "h-7 w-7 border-white/25 bg-transparent"
        }`}
      >
        {label && (
          <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider leading-none">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
