"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroHeadline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!containerRef.current || !textRef.current || reduced) return;

    const chars = textRef.current.querySelectorAll(".char");
    const intro = gsap.fromTo(
      chars,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.03,
        ease: "power3.out",
        delay: 0.2,
      }
    );

    return () => {
      intro.kill();
    };
  }, []);

  const headline = "DESIGNED TO SCALE";

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center relative w-full max-w-4xl mx-auto mb-2 z-20"
    >
      <h1
        ref={textRef}
        className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-tight flex justify-center text-center whitespace-nowrap text-[#111110]"
      >
        {headline.split("").map((char, i) => (
          <span key={i} className="char inline-block">
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h1>
    </div>
  );
}
