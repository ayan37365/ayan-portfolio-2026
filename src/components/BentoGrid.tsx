"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import {
  NeuralTopologyVisual,
  ComplexityCurveVisual,
  MerkleChainVisual,
  InteractiveWaveMeshVisual,
} from "./BentoVisuals";

gsap.registerPlugin(ScrollTrigger);

export default function BentoGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!gridRef.current || prefersReduced) return;

    const cards = gridRef.current.querySelectorAll(".bento-card");

    const introTween = gsap.fromTo(
      cards,
      { y: 36, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 82%",
        },
      }
    );

    return () => {
      introTween.kill();
    };
  }, []);

  return (
    <section className="relative w-full bg-[#f8f7f2] z-20 px-5 sm:px-8 md:px-12 py-24 md:py-32 border-b border-[#ddd9cc] text-[#111110]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-mono text-[#5c5a52] tracking-[0.22em] uppercase mb-3">
              Capabilities &amp; Stack
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-[-0.04em] text-[#111110]">
              Built across <span className="marker-highlight">four layers</span>
            </h2>
          </div>
          <p className="text-sm text-[#5c5a52] max-w-sm leading-relaxed font-sans">
            Not three identical feature boxes — each layer has its own architecture, verification
            rigor, and shipped proof.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div ref={gridRef} className="grid grid-cols-12 gap-5 md:gap-6">
          {/* 01 — Tall Lead Feature */}
          <div
            data-interactive="true"
            className="bento-card col-span-12 lg:col-span-7 min-h-[360px] lg:min-h-[440px] card-paper rounded-3xl p-7 md:p-9 flex flex-col justify-end relative overflow-hidden group transition-[border-color,transform] duration-300 ease-crafted hover:border-[#111110]"
          >
            <NeuralTopologyVisual />

            <div className="relative z-10 flex flex-col gap-4 mt-auto pt-40">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d94b2b] font-semibold">
                01 · Applied Intelligence
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#111110]">
                ML &amp; Computer Vision Engine
              </h3>
              <p className="text-sm text-[#5c5a52] max-w-lg leading-relaxed">
                Dual-head PyTorch risk &amp; feasibility networks, YOLOv8 visual indexing, MediaPipe
                biometric liveness, and RAG pipelines served cleanly via FastAPI.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {["PyTorch", "YOLOv8", "MediaPipe", "RAG", "FastAPI"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#f8f7f2] border border-[#ddd9cc] font-mono text-[11px] text-[#111110]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Stacked Asymmetric Pair */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-5 md:gap-6">
            {/* 02 — Warm Stone Algorithmic Card */}
            <div
              data-interactive="true"
              className="bento-card flex-1 min-h-[210px] rounded-3xl p-7 bg-[#efece3] border border-[#ddd9cc] flex flex-col justify-between relative overflow-hidden group transition-colors duration-300 ease-crafted hover:border-[#111110]"
            >
              <ComplexityCurveVisual />

              <div className="relative z-10 flex flex-col gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5c5a52]">
                  02 · Systems &amp; DSA
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-[#111110]">
                  Algorithmic Core
                </h3>
                <p className="text-xs sm:text-sm text-[#5c5a52] max-w-[260px]">
                  C++ problem solving with 400+ verified competitive programming solutions.
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap gap-2 pt-4 font-mono text-[11px]">
                <a
                  href="https://github.com/ayan37365"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-[#ddd9cc] text-[#111110] hover:bg-[#111110] hover:text-[#f8f7f2] transition-colors ease-crafted"
                >
                  GitHub <ArrowUpRight size={12} />
                </a>
                <a
                  href="https://codeforces.com/profile/Ayan_z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#f4eb82] border border-[#d9cf5a] text-[#111110] font-semibold hover:bg-[#111110] hover:text-[#f8f7f2] hover:border-[#111110] transition-colors ease-crafted"
                >
                  Codeforces 400+ <ArrowUpRight size={12} />
                </a>
                <a
                  href="https://codechef.com/users/fave_ripple_16"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-[#ddd9cc] text-[#111110] hover:bg-[#111110] hover:text-[#f8f7f2] transition-colors ease-crafted"
                >
                  CodeChef <ArrowUpRight size={12} />
                </a>
              </div>
            </div>

            {/* 03 — Dark Obsidian Contrast Card */}
            <div
              data-interactive="true"
              className="bento-card flex-1 min-h-[210px] rounded-3xl p-7 bg-[#111110] text-[#f8f7f2] border border-[#111110] flex flex-col justify-between relative overflow-hidden group"
            >
              <MerkleChainVisual />

              <div className="relative z-10 flex flex-col gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f4eb82]">
                  03 · Decentralized Security
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-[#f8f7f2]">
                  Web3 &amp; Smart Contracts
                </h3>
                <p className="text-xs sm:text-sm text-[#b8b4a8] max-w-[260px]">
                  Solidity governance with 25%+ gas reduction, Slither audits, and Foundry fuzzing.
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap gap-1.5 pt-4">
                {["Solidity", "Foundry", "Polygon", "Slither", "Ethers.js"].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[10px] text-[#f8f7f2]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 04 — Full-Width Motion Canvas Strip */}
          <div
            data-interactive="true"
            className="bento-card col-span-12 min-h-[200px] card-paper rounded-3xl p-7 md:p-9 flex flex-col md:flex-row md:items-end justify-between gap-6 relative overflow-hidden group transition-colors duration-300 ease-crafted hover:border-[#111110]"
          >
            <InteractiveWaveMeshVisual />

            <div className="relative z-10 flex flex-col gap-2 max-w-xl">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d94b2b] font-semibold">
                04 · Motion &amp; Product Architecture
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110]">
                Creative Web &amp; Full-Stack
              </h3>
              <p className="text-sm text-[#5c5a52]">
                App Router frontends, custom GLSL shaders, GSAP scroll choreography, and Spring Boot
                microservices designed for 60fps across desktop and mobile.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-2">
              {["Next.js", "Three.js / R3F", "GSAP", "Spring Boot"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-[#f8f7f2] border border-[#ddd9cc] font-mono text-[11px] text-[#111110]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
