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
  accent: "dark" | "highlight" | "vermilion" | "stone";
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
    accent: "dark",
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
    accent: "highlight",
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
    accent: "vermilion",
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
    accent: "dark",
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
    accent: "stone",
  },
];

const previewTheme: Record<ProjectItem["accent"], string> = {
  dark: "bg-[#111110] text-[#f8f7f2] border-[#111110]",
  highlight: "bg-[#f4eb82] text-[#111110] border-[#d9cf5a]",
  vermilion: "bg-[#d94b2b] text-[#f8f7f2] border-[#b83b1f]",
  stone: "bg-[#efece3] text-[#111110] border-[#ddd9cc]",
};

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
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(slides, {
      xPercent: -activeIndex * 100,
      x: 0,
      duration: reduced ? 0.01 : 0.65,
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
        gsap.to(slides, { x: 0, duration: 0.4, ease: "power3.out" });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [activeIndex, goToIndex, totalSlides]);

  useEffect(() => {
    return () => {
      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
    };
  }, []);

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
      gsap.to(slides, { x: 0, duration: 0.35, ease: "power3.out" });
    }
  };

  return (
    <section className="relative w-full bg-[#efece3] text-[#111110] overflow-hidden py-24 md:py-32 border-b border-[#ddd9cc]">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 mb-10 flex flex-wrap items-end justify-between gap-6 relative z-20">
        <div>
          <p className="text-[11px] font-mono text-[#5c5a52] tracking-[0.22em] uppercase mb-3">
            Selected Work
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-[-0.04em] text-[#111110]">
            Shipped <span className="marker-highlight">Projects</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#f4eb82] border border-[#d9cf5a] font-mono text-[11px] uppercase tracking-wider text-[#111110] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d94b2b]" />
            <span>Scroll Horizontally or Use Arrows ↔</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full border border-[#ddd9cc] bg-white text-[#111110] flex items-center justify-center hover:bg-[#111110] hover:text-[#f8f7f2] hover:border-[#111110] transition-colors duration-200 ease-crafted active:scale-95 disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#111110] cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => goToIndex(activeIndex + 1)}
              disabled={activeIndex === totalSlides - 1}
              aria-label="Next project"
              className="w-10 h-10 rounded-full border border-[#ddd9cc] bg-white text-[#111110] flex items-center justify-center hover:bg-[#111110] hover:text-[#f8f7f2] hover:border-[#111110] transition-colors duration-200 ease-crafted active:scale-95 disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#111110] cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="font-mono text-sm tracking-widest text-[#5c5a52]">
            <span className="text-[#111110] font-bold">0{activeIndex + 1}</span> / 0{totalSlides}
          </div>
        </div>
      </div>

      {/* Horizontal Swipe Carousel with Side Navigation Arrows */}
      <div className="relative w-full">
        <button
          type="button"
          onClick={() => goToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous project slide"
          className="hidden md:flex fixed-side-prev absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full border border-[#111110]/20 bg-white/95 text-[#111110] shadow-[0_12px_30px_rgba(17,17,16,0.14)] items-center justify-center hover:bg-[#111110] hover:text-[#f8f7f2] hover:border-[#111110] transition-colors duration-200 ease-crafted active:scale-95 disabled:opacity-25 disabled:pointer-events-none cursor-pointer backdrop-blur-md"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          type="button"
          onClick={() => goToIndex(activeIndex + 1)}
          disabled={activeIndex === totalSlides - 1}
          aria-label="Next project slide"
          className="hidden md:flex fixed-side-next absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full border border-[#111110]/20 bg-white/95 text-[#111110] shadow-[0_12px_30px_rgba(17,17,16,0.14)] items-center justify-center hover:bg-[#111110] hover:text-[#f8f7f2] hover:border-[#111110] transition-colors duration-200 ease-crafted active:scale-95 disabled:opacity-25 disabled:pointer-events-none cursor-pointer backdrop-blur-md"
        >
          <ChevronRight size={20} />
        </button>

        <div
          ref={viewportRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected projects"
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
              <div key={p.id} className="gallery-item w-full shrink-0 px-5 sm:px-8 md:px-16 lg:px-20">
              <div className="max-w-7xl mx-auto">
                <div
                  data-interactive="true"
                  className="relative min-h-[440px] md:h-[500px] w-full rounded-3xl card-paper p-7 sm:p-10 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-colors duration-300 ease-crafted hover:border-[#111110]"
                >
                  {/* Left Column */}
                  <div className="lg:col-span-7 flex flex-col justify-between h-full">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[11px] tracking-[0.18em] text-[#5c5a52] uppercase">
                        0{p.id} · {p.category}
                      </span>
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lg:hidden px-4 py-2 bg-[#111110] text-[#f8f7f2] rounded-full font-mono text-[11px] uppercase tracking-wider font-semibold inline-flex items-center gap-1.5"
                      >
                        {p.linkText}
                        <ArrowUpRight size={13} />
                      </a>
                    </div>

                    <div className="my-auto py-5">
                      <h3 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] text-[#111110] mb-4">
                        {p.title}
                      </h3>
                      <p className="text-[#5c5a52] font-sans max-w-xl text-sm md:text-base leading-relaxed mb-6">
                        {p.detail}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-[#f8f7f2] border border-[#ddd9cc] rounded-full font-mono text-[11px] text-[#111110]"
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
                        className="group px-6 py-3 bg-[#111110] text-[#f8f7f2] rounded-full font-mono text-xs uppercase tracking-widest hover:bg-[#d94b2b] transition-colors duration-200 ease-crafted inline-flex items-center gap-2 font-semibold active:scale-[0.97]"
                      >
                        {p.linkText}
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Editorial Artboard */}
                  <div
                    className={`hidden lg:flex lg:col-span-5 h-full flex-col justify-between rounded-2xl border p-7 relative overflow-hidden ${previewTheme[p.accent]}`}
                  >
                    <div className="flex items-center justify-between border-b border-current/15 pb-4">
                      <span className="font-mono text-[10px] uppercase tracking-widest opacity-70">
                        {p.metricLabel}
                      </span>
                      <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-current/10">
                        {p.metricValue}
                      </span>
                    </div>

                    <div className="my-auto flex flex-col gap-3 py-6">
                      {p.highlights.map((item, idx) => (
                        <div
                          key={item}
                          className="flex items-center justify-between px-4 py-3 rounded-xl bg-current/5 border border-current/15"
                        >
                          <span className="font-sans text-sm font-medium">{item}</span>
                          <span className="font-mono text-[10px] opacity-65">0{idx + 1}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-current/15 font-mono text-[10px] opacity-60 uppercase tracking-widest">
                      <span>Ayan Saha</span>
                      <span>Case 0{p.id}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Archive Slide */}
          <div className="gallery-item w-full shrink-0 px-5 sm:px-8 md:px-16 lg:px-20">
            <div className="max-w-7xl mx-auto">
              <div className="min-h-[440px] md:h-[500px] w-full rounded-3xl bg-[#111110] text-[#f8f7f2] border border-[#111110] flex flex-col items-center justify-center text-center p-10">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#f4eb82] mb-4">
                  Complete Index
                </p>
                <h3 className="text-3xl md:text-5xl font-bold tracking-[-0.04em] mb-8 text-[#f8f7f2]">
                  Browse Full Project Archive
                </h3>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-archive"))}
                  className="px-7 py-4 bg-[#f4eb82] text-[#111110] hover:bg-white rounded-full font-mono text-xs tracking-widest uppercase font-bold inline-flex items-center gap-2 transition-colors duration-200 ease-crafted active:scale-[0.97] cursor-pointer"
                >
                  Open Project Index
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>

      {/* Bottom Indicator Pills & Hint */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 mt-8 flex flex-wrap items-center justify-between gap-4 relative z-20">
        <div className="flex items-center gap-2">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goToIndex(idx)}
              aria-label={`Go to project ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ease-crafted cursor-pointer ${
                activeIndex === idx ? "w-10 bg-[#111110]" : "w-3 bg-[#111110]/20 hover:bg-[#111110]/45"
              }`}
            />
          ))}
        </div>

        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#5c5a52]">
          Scroll horizontally, swipe, drag, or click side arrows to move through projects
        </span>
      </div>
    </section>
  );
}
