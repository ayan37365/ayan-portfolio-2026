"use client";

import { useEffect, useRef, useState } from "react";

export default function AtmosphericFX() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  useEffect(() => {
    const updateScrollRail = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      if (barRef.current) {
        barRef.current.style.height = `${pct}%`;
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${pct.toString().padStart(2, "0")}%`;
      }
    };

    const rafInit = requestAnimationFrame(updateScrollRail);
    window.addEventListener("scroll", updateScrollRail, { passive: true });

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) {
      return () => {
        cancelAnimationFrame(rafInit);
        window.removeEventListener("scroll", updateScrollRail);
      };
    }

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: target.x, y: target.y };
    let hasMoved = false;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        ring.x = target.x;
        ring.y = target.y;
        if (dotRef.current) dotRef.current.style.opacity = "1";
        if (ringRef.current) ringRef.current.style.opacity = "1";
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (el?.closest("a, button, input, select, textarea, [data-interactive='true']")) {
        setIsHoveringInteractive(true);
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (el?.closest("a, button, input, select, textarea, [data-interactive='true']")) {
        setIsHoveringInteractive(false);
      }
    };

    const animate = () => {
      ring.x += (target.x - ring.x) * 0.14;
      ring.y += (target.y - ring.y) * 0.14;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafInit);
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScrollRail);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  return (
    <>
      {/* Editorial White-on-Purple Scroll Progress Spine */}
      <div
        aria-hidden="true"
        className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-3 pointer-events-none select-none"
      >
        <span
          ref={pctRef}
          className="font-mono text-[9px] tracking-widest text-white/60 rotate-90 origin-center mb-2"
        >
          00%
        </span>
        <div className="w-[2px] h-28 rounded-full bg-white/15 overflow-hidden backdrop-blur-sm">
          <div
            ref={barRef}
            className="w-full bg-gradient-to-b from-white via-purple-200 to-purple-500 rounded-full transition-[height] duration-150"
            style={{ height: "0%" }}
          />
        </div>
      </div>

      {/* Magnetic Fluid Cursor */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className={`fixed top-0 left-0 z-[95] pointer-events-none rounded-full transition-[width,height,background-color,border-color,opacity] duration-300 ease-out ${
          isHoveringInteractive
            ? "w-12 h-12 bg-white/12 border border-white/65 backdrop-blur-[2px]"
            : "w-8 h-8 bg-purple-300/10 border border-white/35"
        }`}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className={`fixed top-0 left-0 z-[96] pointer-events-none rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.75)] transition-[width,height,opacity] duration-200 ${
          isHoveringInteractive ? "w-2.5 h-2.5" : "w-1.5 h-1.5"
        }`}
      />
    </>
  );
}
