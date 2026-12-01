"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroHeadline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!containerRef.current || !textRef.current) return;

    const chars = textRef.current.querySelectorAll(".char");
    gsap.fromTo(
      chars,
      { opacity: 0, y: 46, rotateX: -80 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1.15,
        stagger: 0.04,
        ease: "power4.out",
        delay: 0.25,
      }
    );

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xPos = (clientX / innerWidth - 0.5) * 14;
      const yPos = (clientY / innerHeight - 0.5) * -14;

      gsap.to(containerRef.current, {
        rotateX: yPos,
        rotateY: xPos,
        duration: 0.6,
        ease: "power2.out",
        transformPerspective: 1100,
        transformOrigin: "center center",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(containerRef.current, {
        rotateX: 0,
        rotateY: 0,
        duration: 1,
        ease: "elastic.out(1, 0.35)",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const headline = "DESIGNED TO SCALE";

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center group relative w-full max-w-4xl mx-auto mb-2 z-20"
    >
      <h1
        ref={textRef}
        className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-tight flex justify-center text-center cursor-default relative z-10 whitespace-nowrap"
      >
        {headline.split("").map((char, i) => (
          <span
            key={i}
            className="char inline-block bg-gradient-to-br from-white via-[#f3e8ff] to-[#c4b5fd] animate-white-shimmer bg-clip-text text-transparent transition-transform duration-300 hover:scale-110 hover:-translate-y-1.5"
            style={{
              filter: "drop-shadow(0 8px 28px rgba(196, 181, 253, 0.35))",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h1>
    </div>
  );
}
