import { useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export default function ScrambleText({ text, className = "" }) {
  const [display, setDisplay] = useState(text);
  const rafRef = useRef(null);
  const runningRef = useRef(false);

  const trigger = () => {
    if (runningRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    runningRef.current = true;
    let frame = 0;
    const totalFrames = text.length * 2;
    cancelAnimationFrame(rafRef.current);

    const step = () => {
      frame += 1;
      const progress = frame / totalFrames;
      const revealed = Math.floor(progress * text.length);

      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < revealed) return text[idx];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setDisplay(next);
      if (frame < totalFrames) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplay(text);
        runningRef.current = false;
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  return (
    <span onMouseEnter={trigger} className={className}>
      {display}
    </span>
  );
}
