"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  NeuralTopologyVisual,
  ComplexityCurveVisual,
  MerkleChainVisual,
  InteractiveWaveMeshVisual,
} from "./BentoVisuals";

gsap.registerPlugin(ScrollTrigger);

const bentoItems = [
  {
    id: 1,
    eyebrow: "Applied Intelligence",
    title: "ML & Computer Vision Engine",
    tags: ["PyTorch", "YOLOv8", "MediaPipe", "RAG", "FastAPI"],
    colSpan: "col-span-12 md:col-span-8",
    rowSpan: "row-span-1 md:row-span-2",
    Visual: NeuralTopologyVisual,
  },
  {
    id: 2,
    eyebrow: "Systems & DSA",
    title: "Algorithmic Core",
    tags: ["C++", "400+ CP Solved"],
    colSpan: "col-span-12 md:col-span-4",
    rowSpan: "row-span-1",
    Visual: ComplexityCurveVisual,
  },
  {
    id: 3,
    eyebrow: "Decentralized Security",
    title: "Web3 & Smart Contracts",
    tags: ["Solidity", "EVM", "Polygon", "Foundry", "Slither"],
    colSpan: "col-span-12 md:col-span-4",
    rowSpan: "row-span-1",
    Visual: MerkleChainVisual,
  },
  {
    id: 4,
    eyebrow: "Motion & Product Architecture",
    title: "Creative Web & Full-Stack",
    tags: ["Next.js", "WebGL / R3F", "GSAP", "Spring Boot"],
    colSpan: "col-span-12 md:col-span-12",
    rowSpan: "row-span-1",
    Visual: InteractiveWaveMeshVisual,
  },
];

export default function BentoGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const cards = gridRef.current.querySelectorAll(".bento-card");

    const introTween = gsap.fromTo(
      cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 82%",
        },
      }
    );

    const proxy = { skew: 0 };
    const skewSetter = gsap.quickSetter(cards, "skewY", "deg");
    const clamp = gsap.utils.clamp(-5, 5);

    const st = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const velocity = self.getVelocity();
        const amount = clamp(velocity / -170);

        if (Math.abs(amount) > 0.1) {
          proxy.skew = amount;
          gsap.to(proxy, {
            skew: 0,
            duration: 0.7,
            ease: "power3",
            overwrite: true,
            onUpdate: () => skewSetter(proxy.skew),
          });
        }
      },
    });

    return () => {
      introTween.kill();
      st.kill();
    };
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="relative w-full bg-gradient-to-b from-[#130626]/65 via-[#1c0838]/92 to-[#140629] backdrop-blur-md z-20 px-6 md:px-12 py-24 md:py-32 overflow-hidden border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono text-purple-200/80 tracking-[0.22em] uppercase mb-3">
              Capabilities &amp; Craft
            </p>
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white">
              Engineering{" "}
              <span className="bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent">
                Stack
              </span>
            </h2>
          </div>
          <p className="text-sm text-white/65 max-w-sm leading-relaxed font-sans">
            Combining neural inference, gas-audited smart contracts, and GPU-accelerated web
            interfaces into cohesive production builds.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-12 auto-rows-[235px] gap-4 md:gap-6">
          {bentoItems.map((item) => (
            <div
              key={item.id}
              onMouseMove={handleCardMouseMove}
              data-interactive="true"
              className={`bento-card glass-purple relative rounded-3xl p-7 md:p-8 flex flex-col justify-end group hover:-translate-y-1 border border-white/15 hover:border-white/45 hover:shadow-[0_24px_65px_-15px_rgba(168,85,247,0.35)] transition-all duration-500 overflow-hidden ${item.colSpan} ${item.rowSpan}`}
            >
              {/* Cursor-tracking luminous spotlight */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20"
                style={{
                  background:
                    "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(233, 213, 255, 0.14), transparent 70%)",
                }}
              />

              <item.Visual />

              <div className="z-10 flex flex-col w-full gap-3 mt-auto">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-purple-200/75">
                  {item.eyebrow}
                </span>

                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/10 border border-white/15 rounded-full text-[11px] font-mono text-white/90 group-hover:border-white/25 hover:bg-white hover:text-[#190933] transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {item.id === 2 && (
                  <div className="flex flex-wrap gap-2 pt-0.5 font-mono text-[10px] uppercase">
                    <a
                      href="https://github.com/ayan37365"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white hover:text-[#190933] transition-colors"
                    >
                      GitHub
                    </a>
                    <a
                      href="https://codeforces.com/profile/Ayan_z"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white hover:text-[#190933] transition-colors"
                    >
                      Codeforces (400+)
                    </a>
                    <a
                      href="https://codechef.com/users/fave_ripple_16"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white hover:text-[#190933] transition-colors"
                    >
                      CodeChef
                    </a>
                  </div>
                )}

                <div className="flex justify-between items-end w-full pt-1">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white text-balance">
                    {item.title}
                  </h3>
                  <span className="font-mono text-xs text-purple-200/50 group-hover:text-white transition-colors">
                    0{item.id}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
