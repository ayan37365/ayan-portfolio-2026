"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, ChevronRight, ChevronLeft } from "lucide-react";

interface ProjectItem {
  id: number;
  title: string;
  category: string;
  detail: string;
  tags: string[];
  metricLabel: string;
  metricValue: string;
  link: string;
  linkText: string;
  highlights: string[];
}

const projects: ProjectItem[] = [
  {
    id: 1,
    title: "The Corner House",
    category: "Hospitality & Editorial Web",
    detail:
      "Bespoke high-conversion hospitality platform featuring curated tasting menus, editorial food storytelling, and seamless table reservation workflows.",
    tags: ["Next.js", "Editorial UI", "Client Work", "Production Live"],
    metricLabel: "Status",
    metricValue: "Live Production",
    link: "https://the-corner-house.vercel.app/",
    linkText: "Visit Live Site",
    highlights: ["Interactive Menu Curation", "Reservation Flow", "Mobile-First Speed"],
  },
  {
    id: 2,
    title: "VeriStream",
    category: "AI Presence & Verification",
    detail:
      "Real-time MediaPipe facial liveness challenges, Typing DNA behavioral tracking, and SHA-256 state proofs anchored directly to Polygon Testnet.",
    tags: ["MediaPipe", "WebRTC", "Polygon", "FastAPI"],
    metricLabel: "Verification",
    metricValue: "On-Chain SHA-256",
    link: "https://github.com/ayan37365",
    linkText: "Case Study & Code",
    highlights: ["60fps Facial Liveness", "Keystroke Dynamics", "Polygon Anchor"],
  },
  {
    id: 3,
    title: "Project Risk Engine",
    category: "Deep Learning & Predictive AI",
    detail:
      "Custom dual-head PyTorch neural network for simultaneous risk regression and feasibility scoring, paired with a RAG vector retrieval pipeline.",
    tags: ["PyTorch", "RAG Pipeline", "FastAPI"],
    metricLabel: "Architecture",
    metricValue: "Dual-Head Net",
    link: "https://github.com/ayan37365",
    linkText: "View on GitHub",
    highlights: ["Risk Regression Head", "Feasibility Classifier", "Vector Retrieval"],
  },
  {
    id: 4,
    title: "Trust Ledger",
    category: "Web3 Governance Protocol",
    detail:
      "Gas-optimized Solidity governance suite delivering 25%+ gas reduction, Slither-audited access control, and a React/Ethers.js interface.",
    tags: ["Solidity", "Foundry", "EVM", "Ethers.js"],
    metricLabel: "Optimization",
    metricValue: "-25% EVM Gas",
    link: "https://github.com/ayan37365",
    linkText: "View Repository",
    highlights: ["Slither Audited", "Foundry Fuzz Tests", "Role Access Control"],
  },
  {
    id: 5,
    title: "Vector Visionary & BOOKZY",
    category: "Computer Vision & Microservices",
    detail:
      "YOLOv8 visual indexing engine connecting frontend clients with FastAPI learning trees, alongside a Spring Boot travel booking architecture.",
    tags: ["YOLOv8", "Spring Boot", "FastAPI", "Full-Stack"],
    metricLabel: "Throughput",
    metricValue: "Multi-Service",
    link: "https://github.com/ayan37365",
    linkText: "View on GitHub",
    highlights: ["YOLOv8 Object Indexing", "Learning Tree Graph", "Spring Boot APIs"],
  },
];

export default function HorizontalGallery() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const totalSlides = projects.length + 1;
  const wheelLockRef = useRef(false);
  const wheelTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    deltaX: 0,
  });
  const touchStateRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    deltaX: 0,
    lockedAxis: null as "x" | "y" | null,
  });

  const goToIndex = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, next));
      setActiveIndex(clamped);
    },
    [totalSlides]
  );

  useEffect(() => {
    if (!viewportRef.current) return;
    const slides = viewportRef.current.querySelectorAll(".gallery-item");
    gsap.to(slides, {
      xPercent: -activeIndex * 100,
      x: 0,
      duration: 0.72,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, [activeIndex]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!dragStateRef.current.active || !viewportRef.current) return;
      const dx = e.clientX - dragStateRef.current.startX;
      dragStateRef.current.deltaX = dx;
      const slides = viewportRef.current.querySelectorAll(".gallery-item");
      gsap.set(slides, { x: dx * 0.45 });
    };

    const handleMouseUp = () => {
      if (!dragStateRef.current.active) return;
      const dx = dragStateRef.current.deltaX;
      dragStateRef.current.active = false;
      dragStateRef.current.deltaX = 0;
      setIsDragging(false);

      if (dx < -65 && activeIndex < totalSlides - 1) {
        goToIndex(activeIndex + 1);
      } else if (dx > 65 && activeIndex > 0) {
        goToIndex(activeIndex - 1);
      } else if (viewportRef.current) {
        const slides = viewportRef.current.querySelectorAll(".gallery-item");
        gsap.to(slides, { x: 0, duration: 0.45, ease: "power3.out" });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [activeIndex, goToIndex, totalSlides]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragStateRef.current.active = true;
    dragStateRef.current.startX = e.clientX;
    dragStateRef.current.deltaX = 0;
    setIsDragging(true);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 18) {
      return;
    }

    if (wheelLockRef.current) return;
    wheelLockRef.current = true;

    if (e.deltaX > 0) {
      goToIndex(activeIndex + 1);
    } else {
      goToIndex(activeIndex - 1);
    }

    wheelTimerRef.current = setTimeout(() => {
      wheelLockRef.current = false;
    }, 450);
  };

  useEffect(() => {
    return () => {
      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToIndex(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToIndex(activeIndex - 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    touchStateRef.current = {
      active: true,
      startX: touch.clientX,
      startY: touch.clientY,
      deltaX: 0,
      lockedAxis: null,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStateRef.current.active || !viewportRef.current) return;
    const touch = e.touches[0];
    const dx = touch.clientX - touchStateRef.current.startX;
    const dy = touch.clientY - touchStateRef.current.startY;

    if (!touchStateRef.current.lockedAxis) {
      if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
        touchStateRef.current.lockedAxis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      }
    }

    if (touchStateRef.current.lockedAxis === "x") {
      touchStateRef.current.deltaX = dx;
      const slides = viewportRef.current.querySelectorAll(".gallery-item");
      gsap.set(slides, { x: dx * 0.45 });
    }
  };

  const handleTouchEnd = () => {
    if (!touchStateRef.current.active) return;
    const { deltaX, lockedAxis } = touchStateRef.current;
    touchStateRef.current.active = false;

    if (lockedAxis === "x") {
      if (deltaX < -50 && activeIndex < totalSlides - 1) {
        goToIndex(activeIndex + 1);
        return;
      }
      if (deltaX > 50 && activeIndex > 0) {
        goToIndex(activeIndex - 1);
        return;
      }
    }

    if (viewportRef.current) {
      const slides = viewportRef.current.querySelectorAll(".gallery-item");
      gsap.to(slides, { x: 0, duration: 0.4, ease: "power3.out" });
    }
  };

  return (
    <section className="relative w-full bg-gradient-to-br from-[#110422] via-[#210945] to-[#15062b] text-white overflow-hidden py-24 md:py-32 border-y border-white/10">
      <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-purple-500/20 blur-[140px] pointer-events-none animate-float-orb" />
      <div className="absolute -bottom-32 right-0 w-[460px] h-[460px] rounded-full bg-fuchsia-400/15 blur-[130px] pointer-events-none animate-float-orb-delayed" />

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10 flex flex-wrap items-end justify-between gap-6 relative z-20">
        <div>
          <p className="text-xs font-mono text-purple-200/80 tracking-[0.22em] uppercase mb-3">
            Selected Work
          </p>
          <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white">
            Featured{" "}
            <span className="bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/10 border border-purple-200/25 backdrop-blur-md font-mono text-[11px] uppercase tracking-widest text-purple-100/90">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>Scroll Horizontally to Slide</span>
            <span className="text-purple-200">↔</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full border border-white/25 bg-white/10 flex items-center justify-center hover:bg-white hover:text-[#190933] hover:border-white transition-all duration-300 active:scale-90 disabled:opacity-30 disabled:hover:bg-white/10 disabled:hover:text-white backdrop-blur-md cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => goToIndex(activeIndex + 1)}
              disabled={activeIndex === totalSlides - 1}
              aria-label="Next project"
              className="w-10 h-10 rounded-full border border-white/25 bg-white/10 flex items-center justify-center hover:bg-white hover:text-[#190933] hover:border-white transition-all duration-300 active:scale-90 disabled:opacity-30 disabled:hover:bg-white/10 disabled:hover:text-white backdrop-blur-md cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>
          <div className="font-mono text-sm tracking-widest text-white/60">
            <span className="text-white font-semibold">0{activeIndex + 1}</span> / 0{totalSlides}
          </div>
        </div>
      </div>

      {/* Horizontal Swipe Carousel */}
      <div
        ref={viewportRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects"
        onKeyDown={handleKeyDown}
        onMouseDown={handleMouseDown}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: "pan-y" }}
        className={`relative w-full overflow-hidden select-none z-10 focus:outline-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div className="flex w-full">
          {projects.map((p) => (
            <div key={p.id} className="gallery-item w-full shrink-0 px-6 md:px-12">
              <div className="max-w-7xl mx-auto">
                <div
                  data-interactive="true"
                  className="relative min-h-[460px] md:h-[520px] w-full rounded-3xl border border-white/20 overflow-hidden group glass-purple transition-all duration-500 hover:border-white/50 hover:shadow-[0_24px_70px_rgba(168,85,247,0.28)] p-7 sm:p-10 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  {/* Left Column */}
                  <div className="lg:col-span-7 flex flex-col justify-between h-full z-10">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[11px] tracking-[0.2em] text-purple-200 uppercase">
                        0{p.id} · {p.category}
                      </span>
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lg:hidden px-4 py-2 bg-white text-[#190933] rounded-full font-mono text-[11px] uppercase tracking-wider font-semibold inline-flex items-center gap-1.5"
                      >
                        {p.linkText}
                        <ArrowUpRight size={13} />
                      </a>
                    </div>

                    <div className="my-auto py-4">
                      <h3 className="text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tighter text-white mb-4">
                        {p.title}
                      </h3>
                      <p className="text-white/80 font-sans max-w-xl text-sm md:text-base leading-relaxed mb-6">
                        {p.detail}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-white/10 border border-white/15 rounded-full font-mono text-[11px] text-white/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="hidden lg:flex items-center gap-4">
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-white text-[#190933] rounded-full font-mono text-xs uppercase tracking-widest hover:bg-purple-200 transition-all inline-flex items-center gap-2 font-bold shadow-lg"
                      >
                        {p.linkText}
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="hidden lg:flex lg:col-span-5 h-full flex-col justify-between rounded-2xl border border-white/15 bg-gradient-to-br from-[#2b0f56]/75 via-[#1a0736]/85 to-[#120424]/95 p-7 relative overflow-hidden">
                    <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-purple-400/20 blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-purple-200/75">
                        {p.metricLabel}
                      </span>
                      <span className="font-mono text-xs font-semibold text-white bg-white/10 px-3 py-1 rounded-full border border-white/15">
                        {p.metricValue}
                      </span>
                    </div>

                    <div className="my-auto flex flex-col gap-3 py-6">
                      {p.highlights.map((item, idx) => (
                        <div
                          key={item}
                          className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-white/25 transition-colors"
                        >
                          <span className="font-sans text-sm text-white/90 font-medium">
                            {item}
                          </span>
                          <span className="font-mono text-[10px] text-purple-200/70">
                            0{idx + 1}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10 font-mono text-[10px] text-white/50 uppercase tracking-widest">
                      <span>Ayan Saha</span>
                      <span>Case 0{p.id}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Archive Slide */}
          <div className="gallery-item w-full shrink-0 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
              <div className="min-h-[460px] md:h-[520px] w-full rounded-3xl border border-white/20 glass-purple flex flex-col items-center justify-center text-center p-10">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-purple-200/70 mb-4">
                  Complete Index
                </p>
                <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-8 text-white">
                  Explore Full Archive
                </h3>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-archive"))}
                  className="group relative px-8 py-4 bg-white text-[#190933] overflow-hidden rounded-full shadow-[0_12px_40px_rgba(255,255,255,0.28)] hover:shadow-[0_16px_50px_rgba(255,255,255,0.45)] transition-all cursor-pointer"
                >
                  <div className="absolute inset-0 bg-purple-200 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                  <span className="relative z-10 flex items-center gap-2 font-mono text-sm tracking-widest uppercase font-bold">
                    Open Project Index
                    <ArrowUpRight size={16} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Slide Indicator Pills */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-8 flex items-center justify-between gap-4 relative z-20">
        <div className="flex items-center gap-2">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goToIndex(idx)}
              aria-label={`Go to project ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx ? "w-10 bg-white" : "w-3 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-purple-200/65">
          Scroll horizontally, swipe, or drag to explore
        </span>
      </div>
    </section>
  );
}
