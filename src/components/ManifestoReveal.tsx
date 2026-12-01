"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const statement =
  "Engineering precision meets kinetic craft — built for speed, conversion, and lasting visual authority.";

export default function ManifestoReveal() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const words = sectionRef.current.querySelectorAll(".manifesto-word");

    const tween = gsap.fromTo(
      words,
      { opacity: 0.18 },
      {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 45%",
          scrub: 0.6,
        },
      }
    );

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-28 md:py-36 px-6 md:px-12 flex items-center justify-center z-20 bg-transparent"
    >
      <div className="max-w-5xl mx-auto text-center glass-purple rounded-3xl px-8 py-14 md:px-14 md:py-20">
        <span className="font-mono text-[11px] text-purple-200/80 tracking-[0.25em] uppercase block mb-6">
          Design Philosophy
        </span>
        <p className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.2] text-white">
          {statement.split(" ").map((word, idx) => (
            <span key={idx} className="manifesto-word inline-block mr-[0.28em]">
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
