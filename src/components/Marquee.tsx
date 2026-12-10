"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stackItems = [
  "PyTorch",
  "Solidity",
  "Next.js",
  "FastAPI",
  "MediaPipe",
  "Foundry",
  "Three.js",
  "GSAP",
  "YOLOv8",
  "Spring Boot",
];

export default function Marquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!text1Ref.current || !text2Ref.current || prefersReduced) return;

    const m1 = gsap.fromTo(
      text1Ref.current,
      { xPercent: 0 },
      {
        xPercent: -50,
        ease: "none",
        duration: 24,
        repeat: -1,
      }
    );

    const m2 = gsap.fromTo(
      text2Ref.current,
      { xPercent: -50 },
      {
        xPercent: 0,
        ease: "none",
        duration: 28,
        repeat: -1,
      }
    );

    const st = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const velocity = self.getVelocity();
        const speedModifier = 1 + Math.min(3.5, Math.abs(velocity / 160));

        gsap.to([m1, m2], {
          timeScale: speedModifier,
          duration: 0.4,
          ease: "power2.out",
          onComplete: () => {
            gsap.to([m1, m2], { timeScale: 1, duration: 0.9 });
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

  const forwardList = [...stackItems, ...stackItems, ...stackItems, ...stackItems];
  const reverseList = [...forwardList].reverse();

  return (
    <section
      ref={containerRef}
      aria-label="Core technologies"
      className="py-14 md:py-16 w-full overflow-hidden bg-[#f8f7f2] border-b border-[#ddd9cc] relative flex flex-col gap-4 z-20"
    >
      <div className="w-max flex" ref={text1Ref}>
        {forwardList.map((item, i) => (
          <div key={`m1-${i}`} className="shrink-0 px-6 flex items-center gap-6">
            <span className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] text-[#111110]">
              {item}
            </span>
            <span className="text-[#d94b2b] font-mono text-xl">/</span>
          </div>
        ))}
      </div>

      <div className="w-max flex" ref={text2Ref}>
        {reverseList.map((item, i) => (
          <div key={`m2-${i}`} className="shrink-0 px-6 flex items-center gap-6">
            <span
              className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] text-transparent"
              style={{ WebkitTextStroke: "1px rgba(17, 17, 16, 0.35)" }}
            >
              {item}
            </span>
            <span className="text-[#5c5a52] font-mono text-xl">·</span>
          </div>
        ))}
      </div>
    </section>
  );
}
