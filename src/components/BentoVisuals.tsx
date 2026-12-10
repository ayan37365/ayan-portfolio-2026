"use client";

import { useEffect, useRef } from "react";

export function NeuralTopologyVisual() {
  return (
    <div className="absolute inset-x-0 top-0 h-56 pointer-events-none overflow-hidden opacity-75 group-hover:opacity-100 transition-opacity duration-300 ease-crafted">
      <svg
        className="w-full h-full"
        viewBox="0 0 600 260"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="editorialSynapse" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(17,17,16,0.12)" />
            <stop offset="50%" stopColor="#d94b2b" />
            <stop offset="100%" stopColor="rgba(17,17,16,0.22)" />
          </linearGradient>
        </defs>

        {[
          "M 70 60 C 180 60, 195 110, 300 110",
          "M 70 130 C 180 130, 195 110, 300 110",
          "M 70 200 C 180 200, 195 165, 300 165",
          "M 70 130 C 180 130, 195 165, 300 165",
          "M 300 110 C 410 110, 420 82, 530 82",
          "M 300 110 C 410 110, 420 185, 530 185",
          "M 300 165 C 410 165, 420 82, 530 82",
          "M 300 165 C 410 165, 420 185, 530 185",
        ].map((d, idx) => (
          <path
            key={idx}
            d={d}
            stroke="url(#editorialSynapse)"
            strokeWidth="1.4"
            strokeDasharray="6 6"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="24"
              to="0"
              dur={`${2.4 + (idx % 3) * 0.5}s`}
              repeatCount="indefinite"
            />
          </path>
        ))}

        {[60, 130, 200].map((cy, i) => (
          <circle
            key={`in-${i}`}
            cx="70"
            cy={cy}
            r="5"
            fill="#f8f7f2"
            stroke="#111110"
            strokeWidth="1.5"
          />
        ))}

        {[110, 165].map((cy, i) => (
          <g key={`hid-${i}`}>
            <circle cx="300" cy={cy} r="11" fill="#f4eb82" fillOpacity="0.65" />
            <circle cx="300" cy={cy} r="5" fill="#111110" />
          </g>
        ))}

        {[82, 185].map((cy, i) => (
          <g key={`out-${i}`}>
            <circle cx="530" cy={cy} r="13" fill="rgba(217,75,43,0.14)" />
            <circle cx="530" cy={cy} r="6" fill="#d94b2b" stroke="#111110" strokeWidth="1.25" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function ComplexityCurveVisual() {
  return (
    <div className="absolute right-0 top-0 w-56 h-32 pointer-events-none overflow-hidden opacity-60 group-hover:opacity-95 transition-opacity duration-300 ease-crafted">
      <svg className="w-full h-full" viewBox="0 0 260 150" fill="none">
        <line x1="24" y1="20" x2="24" y2="122" stroke="rgba(17,17,16,0.22)" strokeWidth="1" />
        <line x1="24" y1="122" x2="236" y2="122" stroke="rgba(17,17,16,0.22)" strokeWidth="1" />

        <path
          d="M 24 120 Q 95 112 138 24"
          stroke="rgba(17,17,16,0.28)"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />

        <path
          d="M 24 120 C 80 108, 152 84, 232 54"
          stroke="#111110"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <circle r="4.5" fill="#d94b2b">
          <animateMotion
            dur="3.2s"
            repeatCount="indefinite"
            path="M 24 120 C 80 108, 152 84, 232 54"
          />
        </circle>
      </svg>
    </div>
  );
}

export function MerkleChainVisual() {
  return (
    <div className="absolute right-4 top-3 pointer-events-none overflow-hidden opacity-65 group-hover:opacity-100 transition-opacity duration-300 ease-crafted">
      <svg className="w-44 h-24" viewBox="0 0 220 110" fill="none">
        <line x1="110" y1="22" x2="62" y2="58" stroke="rgba(248,247,242,0.35)" strokeWidth="1.25" />
        <line x1="110" y1="22" x2="158" y2="58" stroke="rgba(248,247,242,0.35)" strokeWidth="1.25" />
        <line x1="62" y1="58" x2="36" y2="92" stroke="rgba(248,247,242,0.22)" strokeWidth="1.25" />
        <line x1="62" y1="58" x2="88" y2="92" stroke="rgba(248,247,242,0.22)" strokeWidth="1.25" />
        <line x1="158" y1="58" x2="132" y2="92" stroke="rgba(248,247,242,0.22)" strokeWidth="1.25" />
        <line x1="158" y1="58" x2="184" y2="92" stroke="rgba(248,247,242,0.22)" strokeWidth="1.25" />

        <rect
          x="98"
          y="10"
          width="24"
          height="24"
          rx="6"
          fill="#f4eb82"
          stroke="#111110"
          strokeWidth="1.25"
        />
        <circle cx="110" cy="22" r="3" fill="#111110" />

        {[62, 158].map((x) => (
          <rect
            key={x}
            x={x - 8}
            y="50"
            width="16"
            height="16"
            rx="4"
            fill="#242320"
            stroke="rgba(248,247,242,0.55)"
            strokeWidth="1.2"
          />
        ))}

        {[36, 88, 132, 184].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="92"
            r="4.5"
            fill="#111110"
            stroke="#f4eb82"
            strokeWidth="1.2"
          />
        ))}
      </svg>
    </div>
  );
}

export function InteractiveWaveMeshVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let t = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;

      ctx.clearRect(0, 0, w, h);

      const lines = 4;
      for (let l = 0; l < lines; l++) {
        ctx.beginPath();
        const amp = 12 + l * 4;
        const freq = 0.008 + l * 0.0018;
        const phase = t * (0.9 + l * 0.15) + l * 0.8;
        const baseY = h * 0.34 + l * 10;

        for (let x = 0; x <= w; x += 12) {
          const y = baseY + Math.sin(x * freq + phase) * amp * Math.cos(x * 0.003 - t * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle =
          l === 0 ? "rgba(217, 75, 43, 0.55)" : `rgba(17, 17, 16, ${0.24 - l * 0.04})`;
        ctx.lineWidth = l === 0 ? 1.6 : 1;
        ctx.stroke();
      }
    };

    resize();
    window.addEventListener("resize", resize);

    if (prefersReduced) {
      drawFrame();
      return () => window.removeEventListener("resize", resize);
    }

    const animate = () => {
      drawFrame();
      t += 0.016;
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none opacity-65 group-hover:opacity-100 transition-opacity duration-300 ease-crafted">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
