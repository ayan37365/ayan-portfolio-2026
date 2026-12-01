"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [dismissed, setDismissed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => setDismissed(true),
    });

    tl.fromTo(
      labelRef.current,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" }
    )
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.45, ease: "power3.inOut" },
        "-=0.2"
      )
      .to(
        [labelRef.current, lineRef.current],
        { y: -16, opacity: 0, duration: 0.25, ease: "power2.in" },
        "+=0.05"
      )
      .to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 0.7,
          ease: "power4.inOut",
        },
        "-=0.1"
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
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#100422] text-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(147,51,234,0.28),transparent_60%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-4 px-6">
        <div ref={labelRef} className="flex items-baseline gap-3 opacity-0">
          <span className="font-sans text-lg sm:text-xl font-bold tracking-[0.22em] uppercase text-white">
            Ayan Saha
          </span>
          <span className="font-mono text-xs text-purple-300/80 tracking-widest">
            &apos;26
          </span>
        </div>

        <div className="w-40 h-[1px] bg-white/15 overflow-hidden">
          <div
            ref={lineRef}
            className="w-full h-full bg-gradient-to-r from-purple-300 via-white to-purple-300 origin-left scale-x-0"
          />
        </div>
      </div>
    </div>
  );
}
