import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { PROFILE } from "../data/profile";
import Magnetic from "./Magnetic";

export default function ContactFooter() {
  const [copied, setCopied] = useState("");

  const copyText = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const socials = [
    { name: "GitHub", url: PROFILE.links.github },
    { name: "LinkedIn", url: PROFILE.links.linkedin },
    { name: "LeetCode", url: PROFILE.links.leetcode },
    { name: "Codeforces", url: PROFILE.links.codeforces },
    { name: "GeeksforGeeks", url: PROFILE.links.gfg },
  ];

  return (
    <footer id="contact" className="relative border-t border-white/10 pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#d4ff33]">
          05 // Initiate Conversation
        </p>

        <h2 className="mt-4 font-display text-[clamp(2rem,5.8vw,5.2rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-white break-words">
          LET’S BUILD SOMETHING{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4ff33] to-[#38bdf8]">
            EXTRAORDINARY.
          </span>
        </h2>

        <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-zinc-400">
          Looking for Full-Stack or Agentic AI engineering roles, internships, or ambitious
          collaborations. Reach out directly — I respond fast.
        </p>

        {/* Direct Action Pills */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic strength={0.22}>
            <button
              type="button"
              onClick={() => copyText("email", PROFILE.email)}
              data-cursor="COPY"
              className="inline-flex items-center gap-3 rounded-full bg-[#d4ff33] px-6 py-3.5 text-sm font-semibold text-[#060608] transition-transform hover:scale-[1.02]"
            >
              {copied === "email" ? (
                <Check className="h-4 w-4" />
              ) : (
                <Mail className="h-4 w-4" />
              )}
              <span>{copied === "email" ? "Copied Email!" : PROFILE.email}</span>
              <Copy className="h-3.5 w-3.5 opacity-70" />
            </button>
          </Magnetic>

          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={() => copyText("phone", PROFILE.phone)}
              data-cursor="COPY"
              className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 font-mono-code text-xs sm:text-sm text-white transition-colors hover:border-[#38bdf8]/60"
            >
              {copied === "phone" ? (
                <Check className="h-4 w-4 text-[#d4ff33]" />
              ) : (
                <Phone className="h-4 w-4 text-[#38bdf8]" />
              )}
              <span>{copied === "phone" ? "Copied Phone!" : PROFILE.phone}</span>
            </button>
          </Magnetic>
        </div>

        {/* Socials Row */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
          <div className="flex flex-wrap items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 font-mono-code text-xs text-zinc-300 transition-colors hover:border-[#d4ff33]/50 hover:text-white"
              >
                <span>{s.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <div className="font-mono-code text-xs text-zinc-500">
            © 2026 {PROFILE.name} · Built with React, GSAP &amp; Lenis
          </div>
        </div>
      </div>
    </footer>
  );
}
