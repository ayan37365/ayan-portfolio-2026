"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const statement =
  "Precision engineering meets kinetic craft built for speed conversion and lasting authority";

export default function ManifestoReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRailRef = useRef<HTMLDivElement>(null);
  const bottomRailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!sectionRef.current || prefersReduced) return;

    const words = sectionRef.current.querySelectorAll(".manifesto-word");

    const wordTween = gsap.fromTo(
      words,
      { opacity: 0.16 },
      {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 50%",
          scrub: 0.5,
        },
      }
    );

    const topTween = gsap.fromTo(
      topRailRef.current,
      { xPercent: -6 },
      {
        xPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    const bottomTween = gsap.fromTo(
      bottomRailRef.current,
      { xPercent: 6 },
      {
        xPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    return () => {
      wordTween.kill();
      topTween.kill();
      bottomTween.kill();
    };
  }, []);

  const wordList = statement.split(" ");

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 md:py-36 px-5 sm:px-8 md:px-12 bg-[#111110] text-[#f8f7f2] overflow-hidden border-b border-[#2a2925]"
    >
      {/* Parallax Top Mono Strip */}
      <div
        ref={topRailRef}
        aria-hidden="true"
        className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#9e9b90] whitespace-nowrap mb-12 select-none"
      >
        Systems Architecture · Creative Direction · Neural Inference · Smart Contracts · Motion Craft · Systems Architecture
      </div>

      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f4eb82] mb-6">
          Point of View
        </p>

        <p className="font-sans text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] leading-[1.1] text-[#f8f7f2]">
          {wordList.map((word, idx) => {
            const isHighlighted = idx >= wordList.length - 2;
            return (
              <span
                key={idx}
                className={`manifesto-word inline-block mr-[0.26em] ${
                  isHighlighted ? "text-[#f4eb82]" : ""
                }`}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>

      {/* Opposing Parallax Bottom Strip */}
      <div
        ref={bottomRailRef}
        aria-hidden="true"
        className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#6e6c64] whitespace-nowrap mt-14 select-none text-right"
      >
        Phone First · Reduced Motion Ready · Production Audited · Zero Filler · Phone First · Reduced Motion Ready
      </div>
    </section>
  );
}
