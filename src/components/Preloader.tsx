"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [dismissed, setDismissed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => setDismissed(true));
      return () => cancelAnimationFrame(raf);
    }

    const tl = gsap.timeline({
      onComplete: () => setDismissed(true),
    });

    tl.fromTo(
      labelRef.current,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.32, ease: "power3.out" }
    )
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.38, ease: "power3.inOut" },
        "-=0.16"
      )
      .to(
        [labelRef.current, lineRef.current],
        { y: -12, opacity: 0, duration: 0.2, ease: "power2.in" },
        "+=0.04"
      )
      .to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 0.58,
          ease: "power4.inOut",
        },
        "-=0.08"
      );

    return () => {
      tl.kill();
    };
  }, []);

  if (dismissed) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111110] text-[#f8f7f2] overflow-hidden"
    >
      <div className="relative z-10 flex flex-col items-center gap-4 px-6">
        <div ref={labelRef} className="flex items-baseline gap-3 opacity-0">
          <span className="font-sans text-lg sm:text-xl font-bold tracking-[-0.03em] text-[#f8f7f2]">
            Ayan Saha
          </span>
          <span className="font-mono text-[11px] px-2 py-0.5 bg-[#f4eb82] text-[#111110] font-semibold">
            2026
          </span>
        </div>

        <div className="w-36 h-[2px] bg-white/15 overflow-hidden">
          <div
            ref={lineRef}
            className="w-full h-full bg-[#f4eb82] origin-left scale-x-0"
          />
        </div>
      </div>
    </div>
  );
}
