"use client";

import { useCallback, useEffect, useState } from "react";
import { X, ArrowUpRight } from "lucide-react";
import gsap from "gsap";

const archiveProjects = [
  {
    title: "The Corner House",
    category: "Hospitality & Editorial Web",
    tech: "Next.js, Tailwind CSS",
    link: "https://the-corner-house.vercel.app/",
  },
  {
    title: "VeriStream",
    category: "AI Presence & Verification",
    tech: "MediaPipe, WebRTC, Polygon, FastAPI",
    link: "https://github.com/ayan37365",
  },
  {
    title: "Project Risk Engine",
    category: "Deep Learning & RAG",
    tech: "PyTorch, RAG, FastAPI",
    link: "https://github.com/ayan37365",
  },
  {
    title: "Trust Ledger",
    category: "Web3 & Governance",
    tech: "Solidity, Foundry, Ethers.js",
    link: "https://github.com/ayan37365",
  },
  {
    title: "Vector Visionary & BOOKZY",
    category: "Computer Vision & Microservices",
    tech: "YOLOv8, Spring Boot, Next.js",
    link: "https://github.com/ayan37365",
  },
];

export default function ProjectArchiveModal() {
  const [isOpen, setIsOpen] = useState(false);

  const close = useCallback(() => {
    gsap.to(".archive-overlay", { opacity: 0, duration: 0.25 });
    gsap.to(".archive-drawer", {
      x: "100%",
      duration: 0.35,
      ease: "power3.in",
      onComplete: () => setIsOpen(false),
    });
  }, []);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-archive", handleOpen);
    return () => window.removeEventListener("open-archive", handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    gsap.fromTo(".archive-overlay", { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo(".archive-drawer", { x: "100%" }, { x: "0%", duration: 0.5, ease: "power3.out" });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-modal-title"
    >
      <div
        className="archive-overlay absolute inset-0 bg-[#0d031c]/70 backdrop-blur-sm cursor-pointer"
        onClick={close}
      />

      <div className="archive-drawer relative w-full md:w-[580px] h-full bg-gradient-to-b from-[#17072f] to-[#230b47] text-white border-l border-white/15 p-8 md:p-12 overflow-y-auto shadow-2xl">
        <button
          type="button"
          onClick={close}
          aria-label="Close archive drawer"
          className="absolute top-8 right-8 w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white hover:text-[#190933] transition-colors flex items-center justify-center cursor-pointer"
        >
          <X size={20} />
        </button>

        <h2
          id="archive-modal-title"
          className="text-3xl font-bold uppercase tracking-tighter mb-2"
        >
          Project Archive
        </h2>
        <p className="font-mono text-xs text-purple-200 mb-10 uppercase tracking-widest">
          Complete Index
        </p>

        <div className="flex flex-col gap-5">
          {archiveProjects.map((p, i) => (
            <a
              key={i}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 glass-purple rounded-2xl hover:border-white/50 hover:shadow-[0_14px_35px_rgba(168,85,247,0.25)] transition-all"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-white group-hover:text-purple-200 transition-colors">
                  {p.title}
                </h3>
                <ArrowUpRight size={17} className="text-purple-200/60 group-hover:text-white" />
              </div>
              <p className="font-mono text-xs text-white/60 mb-4">{p.category}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.split(", ").map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 bg-white/10 border border-white/10 rounded-full text-[10px] font-mono text-white/90"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
