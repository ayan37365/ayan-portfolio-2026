"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const deliverables = [
  {
    index: "01",
    badge: "Live Production",
    domain: "Hospitality & Brand Flagships",
    project: "The Corner House",
    link: "https://the-corner-house.vercel.app/",
    description:
      "Editorial food storytelling, curated menu navigation, and responsive reservation workflows.",
  },
  {
    index: "02",
    badge: "Protocol & Audit",
    domain: "Web3 & Governance Suites",
    project: "Trust Ledger",
    link: "https://github.com/ayan37365",
    description:
      "Gas-optimized EVM governance contracts (-25%+ gas), Slither static analysis, and Ethers.js UI.",
  },
  {
    index: "03",
    badge: "ML & Real-Time",
    domain: "AI Verification & Risk Engines",
    project: "VeriStream & Risk Net",
    link: "https://github.com/ayan37365",
    description:
      "MediaPipe liveness detection, dual-head PyTorch inference, and RAG retrieval over FastAPI.",
  },
  {
    index: "04",
    badge: "Full-Stack Systems",
    domain: "Vision Indexing & Booking",
    project: "Vector Visionary & BOOKZY",
    link: "https://github.com/ayan37365",
    description:
      "YOLOv8 visual knowledge trees paired with Spring Boot and Next.js microservice architecture.",
  },
];

export default function ClientShowcase() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!listRef.current || prefersReduced) return;

    const rows = listRef.current.querySelectorAll(".deliverable-row");
    const tween = gsap.fromTo(
      rows,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 84%",
        },
      }
    );

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section className="relative w-full bg-[#f8f7f2] z-20 px-5 sm:px-8 md:px-12 py-24 md:py-32 border-b border-[#ddd9cc] text-[#111110]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono text-[#5c5a52] tracking-[0.22em] uppercase mb-3">
              Domain Index
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-[-0.04em] text-[#111110]">
              Client <span className="marker-highlight">Deliverables</span>
            </h2>
          </div>
          <span className="font-mono text-xs text-[#5c5a52] uppercase tracking-widest">
            04 Core Practice Areas
          </span>
        </div>

        {/* Typographic Swiss Index Rows */}
        <div ref={listRef} className="border-t border-[#111110]">
          {deliverables.map((item) => (
            <a
              key={item.index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="deliverable-row group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start md:items-center py-7 md:py-8 border-b border-[#ddd9cc] hover:border-[#111110] transition-colors duration-200 ease-crafted px-2 sm:px-4 hover:bg-white/80"
            >
              <div className="md:col-span-1 font-mono text-xs text-[#5c5a52] group-hover:text-[#d94b2b] transition-colors">
                {item.index}
              </div>

              <div className="md:col-span-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#5c5a52] mb-1">
                  {item.domain}
                </p>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-[#111110] group-hover:translate-x-1 transition-transform duration-200 ease-crafted">
                  {item.project}
                </h3>
              </div>

              <p className="md:col-span-5 text-sm text-[#5c5a52] leading-relaxed">
                {item.description}
              </p>

              <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3">
                <span className="px-3 py-1 rounded-full bg-[#efece3] border border-[#ddd9cc] font-mono text-[10px] uppercase tracking-wider text-[#111110] group-hover:bg-[#f4eb82] group-hover:border-[#d9cf5a] transition-colors">
                  {item.badge}
                </span>
                <span className="w-9 h-9 rounded-full border border-[#ddd9cc] flex items-center justify-center text-[#111110] group-hover:bg-[#111110] group-hover:text-[#f8f7f2] group-hover:border-[#111110] transition-colors duration-200 ease-crafted">
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
