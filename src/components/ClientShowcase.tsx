"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const domains = [
  {
    index: "01",
    badge: "Live Production",
    title: "Hospitality & Brand Flagships",
    project: "The Corner House",
    link: "https://the-corner-house.vercel.app/",
    description:
      "Immersive food storytelling, editorial typography, dynamic menu exploration, and frictionless reservation flows.",
  },
  {
    index: "02",
    badge: "Protocol & Audit",
    title: "Web3 & Governance Suites",
    project: "Trust Ledger",
    link: "https://github.com/ayan37365",
    description:
      "Gas-optimized EVM smart contracts, Slither static security verification, and crisp React/Ethers.js dashboards.",
  },
  {
    index: "03",
    badge: "ML & Real-Time",
    title: "AI Verification & Risk Engines",
    project: "VeriStream & Risk Net",
    link: "https://github.com/ayan37365",
    description:
      "MediaPipe liveness detection, dual-head PyTorch inference pipelines, and RAG retrieval exposed via FastAPI.",
  },
  {
    index: "04",
    badge: "Full-Stack Systems",
    title: "Vision Indexing & Booking",
    project: "Vector Visionary & BOOKZY",
    link: "https://github.com/ayan37365",
    description:
      "YOLOv8 visual knowledge graphs paired with scalable Spring Boot and Next.js microservice architectures.",
  },
];

export default function ClientShowcase() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    const cards = cardsRef.current.querySelectorAll(".domain-card");

    const tween = gsap.fromTo(
      cards,
      { y: 48, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 82%",
        },
      }
    );

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section className="relative w-full bg-[#15062b]/95 backdrop-blur-md z-20 px-6 md:px-12 py-28 md:py-32 overflow-hidden border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-xs font-mono text-purple-200/80 tracking-[0.22em] uppercase mb-3">
            Domain Expertise
          </p>
          <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white">
            Client{" "}
            <span className="bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent">
              Deliverables
            </span>
          </h2>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {domains.map((domain) => (
            <a
              key={domain.index}
              href={domain.link}
              target="_blank"
              rel="noopener noreferrer"
              className="domain-card glass-purple relative p-8 rounded-3xl border border-white/15 hover:border-white/50 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-15px_rgba(168,85,247,0.3)] transition-all duration-500 group block overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-purple-300 via-white to-purple-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="font-mono text-[11px] tracking-[0.18em] text-purple-200 uppercase">
                  {domain.index} · {domain.title}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[10px] text-white/85 uppercase">
                  {domain.badge}
                </span>
              </div>

              <div className="flex justify-between items-start mb-4 gap-4">
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white group-hover:text-purple-200 transition-colors">
                  {domain.project}
                </h3>
                <span className="w-10 h-10 shrink-0 rounded-full bg-white/10 text-white flex items-center justify-center group-hover:bg-white group-hover:text-[#190933] group-hover:rotate-12 transition-all duration-300">
                  <ArrowUpRight size={17} />
                </span>
              </div>

              <p className="text-white/75 text-sm leading-relaxed">{domain.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
