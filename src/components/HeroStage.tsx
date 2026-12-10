"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Scene from "./Scene";

interface ArtifactTile {
  id: string;
  label: string;
  title: string;
  meta: string;
  href: string;
  external?: boolean;
  tone: "paper" | "dark" | "highlight" | "vermilion";
  desktopPos: string;
  desktopTilt: string;
}

const artifactTiles: ArtifactTile[] = [
  {
    id: "01",
    label: "Hospitality",
    title: "The Corner House",
    meta: "Next.js · Live",
    href: "https://the-corner-house.vercel.app/",
    external: true,
    tone: "dark",
    desktopPos: "lg:left-[5%] lg:top-[20%]",
    desktopTilt: "lg:-rotate-6",
  },
  {
    id: "02",
    label: "Biometrics & Web3",
    title: "VeriStream",
    meta: "MediaPipe · Polygon",
    href: "#projects",
    tone: "paper",
    desktopPos: "lg:right-[6%] lg:top-[14%]",
    desktopTilt: "lg:rotate-6",
  },
  {
    id: "03",
    label: "Predictive ML",
    title: "Project Risk Engine",
    meta: "Dual-Head PyTorch",
    href: "#projects",
    tone: "highlight",
    desktopPos: "lg:left-[14%] lg:bottom-[14%]",
    desktopTilt: "lg:rotate-3",
  },
  {
    id: "04",
    label: "Smart Contracts",
    title: "Trust Ledger",
    meta: "-25% EVM Gas",
    href: "#projects",
    tone: "vermilion",
    desktopPos: "lg:right-[14%] lg:bottom-[12%]",
    desktopTilt: "lg:-rotate-3",
  },
  {
    id: "05",
    label: "Vision & API",
    title: "Vector Visionary",
    meta: "YOLOv8 · FastAPI",
    href: "#projects",
    tone: "paper",
    desktopPos: "lg:left-1/2 lg:-translate-x-1/2 lg:top-[52%] lg:-translate-y-1/2",
    desktopTilt: "lg:rotate-0",
  },
];

const toneStyles: Record<ArtifactTile["tone"], string> = {
  paper: "bg-white text-[#111110] border-[#ddd9cc]",
  dark: "bg-[#111110] text-[#f8f7f2] border-[#111110]",
  highlight: "bg-[#f4eb82] text-[#111110] border-[#d9cf5a]",
  vermilion: "bg-[#d94b2b] text-[#f8f7f2] border-[#b83b1f]",
};

export default function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const clusterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!stageRef.current || prefersReduced) return;

    const lines = stageRef.current.querySelectorAll(".hero-reveal");
    const cards = stageRef.current.querySelectorAll(".hero-tile");

    const intro = gsap.timeline({ delay: 0.45 });
    intro
      .fromTo(
        lines,
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.08, ease: "power3.out" }
      )
      .fromTo(
        cards,
        { y: 24, opacity: 0, scale: 0.94 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
        },
        "-=0.4"
      );

    const handleMouseMove = (e: MouseEvent) => {
      if (!clusterRef.current || window.innerWidth < 1024) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      gsap.to(clusterRef.current, {
        rotateY: nx * 10,
        rotateX: -ny * 8,
        x: nx * 16,
        y: ny * 12,
        duration: 0.65,
        ease: "power3.out",
        transformPerspective: 1200,
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      intro.kill();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section
      ref={stageRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-24 pb-20 md:pb-14 px-5 sm:px-8 md:px-12 overflow-hidden paper-grid border-b border-[#ddd9cc]"
    >
      <Scene />

      {/* Asymmetric Split Editorial Headline */}
      <div className="relative z-20 max-w-7xl w-full mx-auto pt-4 sm:pt-8">
        <div className="hero-reveal flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#5c5a52] mb-5">
          <span>
            <strong className="text-[#111110] font-semibold">Ayan Saha</strong> · Creative
            Engineer · Full-Stack &amp; Applied AI
          </span>
          <span className="hidden sm:inline">Scroll &amp; Explore</span>
        </div>

        <h1 className="font-sans font-bold tracking-[-0.045em] leading-[0.94] text-[#111110]">
          <span className="hero-reveal block text-[clamp(2.8rem,8.4vw,7.4rem)] text-left">
            Engineered
          </span>
          <span className="hero-reveal block text-[clamp(2.5rem,7.8vw,6.8rem)] text-right mt-1 sm:mt-2">
            to <span className="marker-highlight">ship &amp; move</span>
          </span>
        </h1>
      </div>

      {/* Signature Moment: Spatial Flying Artifact Deck (Desktop lg+) / Thumb Snap Strip (Mobile & Tablet) */}
      <div className="relative z-20 max-w-7xl w-full mx-auto my-6 lg:my-0 lg:h-[320px]">
        <div
          ref={clusterRef}
          className="flex lg:block gap-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-3 lg:pb-0 w-full lg:h-full lg:relative no-scrollbar"
        >
          {artifactTiles.map((tile) => (
            <a
              key={tile.id}
              href={tile.href}
              target={tile.external ? "_blank" : undefined}
              rel={tile.external ? "noopener noreferrer" : undefined}
              data-interactive="true"
              className={`hero-tile snap-start shrink-0 w-[220px] sm:w-[240px] lg:w-[235px] rounded-2xl border p-4 lg:p-5 flex flex-col justify-between gap-5 shadow-[0_18px_40px_-20px_rgba(17,17,16,0.28)] transition-[transform,box-shadow] duration-300 ease-crafted hover:-translate-y-1.5 hover:scale-[1.03] hover:z-30 lg:absolute ${tile.desktopPos} ${tile.desktopTilt} ${toneStyles[tile.tone]}`}
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest opacity-70">
                <span>{tile.id}</span>
                <ArrowUpRight size={14} />
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider opacity-70 mb-1">
                  {tile.label}
                </p>
                <p className="font-sans text-lg font-bold tracking-tight leading-snug">
                  {tile.title}
                </p>
              </div>

              <div className="pt-2 border-t border-current/15 font-mono text-[10px] uppercase tracking-wider opacity-80">
                {tile.meta}
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Bottom Editorial Action Strip */}
      <div className="relative z-20 max-w-7xl w-full mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 pt-4 border-t border-[#ddd9cc]">
        <p className="hero-reveal font-sans text-sm sm:text-base text-[#5c5a52] max-w-md leading-relaxed">
          I build responsive web platforms, PyTorch ML pipelines, and gas-audited EVM contracts
          with tactile motion and measurable speed.
        </p>

        <div className="hero-reveal flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#111110] text-[#f8f7f2] font-mono text-xs uppercase tracking-widest font-semibold overflow-hidden transition-transform duration-200 ease-crafted active:scale-[0.97] hover:bg-[#d94b2b]"
          >
            <span>Start a Project</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 ease-crafted group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#ddd9cc] text-[#111110] font-mono text-xs uppercase tracking-widest font-semibold transition-colors duration-200 ease-crafted hover:border-[#111110] active:scale-[0.97]"
          >
            <span>Selected Work</span>
            <ArrowDownRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
