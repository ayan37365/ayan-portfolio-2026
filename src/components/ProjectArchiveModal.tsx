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
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setIsOpen(false);
      return;
    }
    gsap.to(".archive-overlay", { opacity: 0, duration: 0.2 });
    gsap.to(".archive-drawer", {
      x: "100%",
      duration: 0.28,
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

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";

    if (!reduced) {
      gsap.fromTo(".archive-overlay", { opacity: 0 }, { opacity: 1, duration: 0.25 });
      gsap.fromTo(".archive-drawer", { x: "100%" }, { x: "0%", duration: 0.4, ease: "power3.out" });
    }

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
        className="archive-overlay absolute inset-0 bg-[#111110]/55 backdrop-blur-xs cursor-pointer"
        onClick={close}
      />

      <div className="archive-drawer relative w-full md:w-[560px] h-full bg-[#f8f7f2] text-[#111110] border-l border-[#ddd9cc] p-7 sm:p-10 md:p-12 overflow-y-auto shadow-2xl">
        <button
          type="button"
          onClick={close}
          aria-label="Close archive drawer"
          className="absolute top-7 right-7 w-10 h-10 rounded-full bg-[#efece3] border border-[#ddd9cc] text-[#111110] hover:bg-[#111110] hover:text-[#f8f7f2] transition-colors flex items-center justify-center cursor-pointer"
        >
          <X size={18} />
        </button>

        <h2
          id="archive-modal-title"
          className="text-3xl font-bold tracking-[-0.04em] mb-2 text-[#111110]"
        >
          Project Archive
        </h2>
        <p className="font-mono text-xs text-[#5c5a52] mb-10 uppercase tracking-widest">
          Complete Index · 05 Builds
        </p>

        <div className="flex flex-col gap-4">
          {archiveProjects.map((p, i) => (
            <a
              key={i}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 card-paper rounded-2xl hover:border-[#111110] transition-colors duration-200 ease-crafted"
            >
              <div className="flex justify-between items-start mb-1.5">
                <h3 className="text-xl font-bold text-[#111110] group-hover:text-[#d94b2b] transition-colors">
                  {p.title}
                </h3>
                <ArrowUpRight
                  size={17}
                  className="text-[#5c5a52] group-hover:text-[#111110] transition-colors"
                />
              </div>
              <p className="font-mono text-xs text-[#5c5a52] mb-4">{p.category}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tech.split(", ").map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 bg-[#f8f7f2] border border-[#ddd9cc] rounded-full text-[10px] font-mono text-[#111110]"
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
