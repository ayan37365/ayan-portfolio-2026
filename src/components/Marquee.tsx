"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const clients = [
  "Awwwards",
  "FWA",
  "CSSDA",
  "Vercel",
  "WebGL",
  "Three.js",
  "GSAP",
  "Creative Coding",
];

export default function Marquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!text1Ref.current || !text2Ref.current) return;

    const m1 = gsap.to(text1Ref.current, {
      xPercent: -50,
      ease: "none",
      duration: 22,
      repeat: -1,
    });

    const m2 = gsap.to(text2Ref.current, {
      xPercent: 50,
      ease: "none",
      duration: 26,
      repeat: -1,
    });

    const st = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const velocity = self.getVelocity();
        const speedModifier = 1 + Math.min(4, Math.abs(velocity / 140));

        gsap.to([m1, m2], {
          timeScale: speedModifier,
          duration: 0.45,
          ease: "power2.out",
          onComplete: () => {
            gsap.to([m1, m2], { timeScale: 1, duration: 1 });
          },
        });
      },
    });

    return () => {
      m1.kill();
      m2.kill();
      st.kill();
    };
  }, []);

  const forwardList = [...clients, ...clients, ...clients, ...clients];
  const reverseList = [...forwardList].reverse();

  return (
    <section
      ref={containerRef}
      className="py-20 w-full overflow-hidden bg-[#17072f] border-y border-white/10 relative flex flex-col gap-6 z-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.22),transparent_70%)] pointer-events-none" />

      <div className="w-[200vw] sm:w-[150vw] flex relative z-10" ref={text1Ref}>
        {forwardList.map((client, i) => (
          <div key={`m1-${i}`} className="flex-shrink-0 px-8 flex items-center gap-8">
            <span
              className="text-4xl md:text-7xl font-bold uppercase tracking-tighter text-transparent"
              style={{ WebkitTextStroke: "1.25px rgba(255, 255, 255, 0.36)" }}
            >
              {client}
            </span>
            <span className="text-purple-300 font-mono text-2xl">✦</span>
          </div>
        ))}
      </div>

      <div className="w-[200vw] sm:w-[150vw] flex -translate-x-[50%] relative z-10" ref={text2Ref}>
        {reverseList.map((client, i) => (
          <div key={`m2-${i}`} className="flex-shrink-0 px-8 flex items-center gap-8">
            <span className="text-4xl md:text-7xl font-bold uppercase tracking-tighter bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent opacity-90">
              {client}
            </span>
            <span className="text-white/70 font-mono text-2xl">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
