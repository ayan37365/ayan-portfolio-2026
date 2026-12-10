"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Volume2, VolumeX, ArrowUpRight, FolderOpen } from "lucide-react";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "radar", label: "Stack" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
];

export default function Dock() {
  const dockRef = useRef<HTMLDivElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [muted, setMuted] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  const playSoftChime = () => {
    try {
      const AudioCtx = window.AudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(528, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(792, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.025, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    } catch {
      // Ignore audio context restrictions
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!dockRef.current || reduced) return;

    const items = dockRef.current.querySelectorAll(".dock-item");
    const cleanups: Array<() => void> = [];

    items.forEach((item) => {
      const htmlItem = item as HTMLElement;

      const handleMouseMove = (e: MouseEvent) => {
        const rect = htmlItem.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(htmlItem, {
          x: x * 0.14,
          y: y * 0.14,
          duration: 0.25,
          ease: "power3.out",
        });
      };

      const handleMouseLeave = () => {
        gsap.to(htmlItem, {
          x: 0,
          y: 0,
          duration: 0.35,
          ease: "power3.out",
        });
      };

      htmlItem.addEventListener("mousemove", handleMouseMove);
      htmlItem.addEventListener("mouseleave", handleMouseLeave);

      cleanups.push(() => {
        htmlItem.removeEventListener("mousemove", handleMouseMove);
        htmlItem.removeEventListener("mouseleave", handleMouseLeave);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const chime = () => {
    if (!muted) playSoftChime();
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-[90] max-w-[94vw]"
    >
      <div
        ref={dockRef}
        className="rounded-full px-2 py-1.5 flex items-center gap-0.5 sm:gap-1.5 border border-[#2a2925] shadow-[0_14px_38px_rgba(17,17,16,0.28)] backdrop-blur-xl bg-[#111110]/94 text-[#f8f7f2]"
      >
        {navLinks.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={chime}
              className={`dock-item px-3 sm:px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors duration-200 ease-crafted cursor-pointer ${
                isActive
                  ? "bg-[#f4eb82] text-[#111110] font-bold"
                  : "text-[#f8f7f2]/75 hover:text-white hover:bg-white/10"
              }`}
            >
              {item.label}
            </a>
          );
        })}

        <div className="w-[1px] h-5 bg-white/15 mx-0.5 sm:mx-1" />

        <button
          type="button"
          onClick={() => {
            chime();
            window.dispatchEvent(new CustomEvent("open-archive"));
          }}
          aria-label="Open Project Index"
          title="Project Index"
          className="dock-item p-2 rounded-full text-[#f8f7f2]/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <FolderOpen size={15} />
        </button>

        <a
          href="https://the-corner-house.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={chime}
          aria-label="Live Client Demo"
          title="Live Client Demo"
          className="dock-item hidden sm:flex p-2 rounded-full text-[#f8f7f2]/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <ArrowUpRight size={15} />
        </a>

        <button
          type="button"
          onClick={() => {
            const nextMuted = !muted;
            setMuted(nextMuted);
            if (!nextMuted) playSoftChime();
          }}
          aria-label={muted ? "Enable UI Chimes" : "Mute UI Chimes"}
          title={muted ? "Enable UI Chimes" : "Mute UI Chimes"}
          className="dock-item p-2 rounded-full text-[#f8f7f2]/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      </div>
    </nav>
  );
}
