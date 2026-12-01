"use client";

import { useEffect, useRef } from "react";

export function NeuralTopologyVisual() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-45 group-hover:opacity-85 transition-opacity duration-500">
      <svg
        className="w-full h-full"
        viewBox="0 0 600 320"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="synapseGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(233,213,255,0.12)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.65)" />
            <stop offset="100%" stopColor="rgba(192,132,252,0.18)" />
          </linearGradient>
        </defs>

        {[
          "M 70 70 C 180 70, 190 130, 300 130",
          "M 70 140 C 180 140, 190 130, 300 130",
          "M 70 210 C 180 210, 190 190, 300 190",
          "M 70 140 C 180 140, 190 190, 300 190",
          "M 300 130 C 410 130, 420 95, 530 95",
          "M 300 130 C 410 130, 420 205, 530 205",
          "M 300 190 C 410 190, 420 95, 530 95",
          "M 300 190 C 410 190, 420 205, 530 205",
        ].map((d, idx) => (
          <path
            key={idx}
            d={d}
            stroke="url(#synapseGrad)"
            strokeWidth="1.25"
            strokeDasharray="6 6"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="24"
              to="0"
              dur={`${2.2 + (idx % 3) * 0.6}s`}
              repeatCount="indefinite"
            />
          </path>
        ))}

        {[70, 140, 210].map((cy, i) => (
          <circle
            key={`in-${i}`}
            cx="70"
            cy={cy}
            r="5"
            fill="#1e093c"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="1.5"
          />
        ))}

        {[130, 190].map((cy, i) => (
          <g key={`hid-${i}`}>
            <circle cx="300" cy={cy} r="12" fill="rgba(196,181,253,0.12)" />
            <circle cx="300" cy={cy} r="5.5" fill="#ffffff" className="animate-pulse" />
          </g>
        ))}

        {[95, 205].map((cy, i) => (
          <g key={`out-${i}`}>
            <circle cx="530" cy={cy} r="14" fill="rgba(255,255,255,0.08)" />
            <circle
              cx="530"
              cy={cy}
              r="6"
              fill="#e9d5ff"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function ComplexityCurveVisual() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40 group-hover:opacity-80 transition-opacity duration-500">
      <svg className="w-full h-full" viewBox="0 0 360 220" fill="none">
        <line x1="36" y1="28" x2="36" y2="152" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        <line x1="36" y1="152" x2="324" y2="152" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />

        <path
          d="M 36 150 Q 130 142 185 32"
          stroke="rgba(233,213,255,0.22)"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />

        <path
          d="M 36 150 C 110 135, 210 105, 320 68"
          stroke="rgba(255,255,255,0.8)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <circle r="4.5" fill="#ffffff">
          <animateMotion
            dur="3.4s"
            repeatCount="indefinite"
            path="M 36 150 C 110 135, 210 105, 320 68"
          />
        </circle>
      </svg>
    </div>
  );
}

export function MerkleChainVisual() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40 group-hover:opacity-80 transition-opacity duration-500 flex items-start justify-center pt-7">
      <svg className="w-64 h-28" viewBox="0 0 260 110" fill="none">
        <line x1="130" y1="22" x2="72" y2="58" stroke="rgba(255,255,255,0.35)" strokeWidth="1.25" />
        <line x1="130" y1="22" x2="188" y2="58" stroke="rgba(255,255,255,0.35)" strokeWidth="1.25" />
        <line x1="72" y1="58" x2="42" y2="92" stroke="rgba(233,213,255,0.25)" strokeWidth="1.25" />
        <line x1="72" y1="58" x2="102" y2="92" stroke="rgba(233,213,255,0.25)" strokeWidth="1.25" />
        <line x1="188" y1="58" x2="158" y2="92" stroke="rgba(233,213,255,0.25)" strokeWidth="1.25" />
        <line x1="188" y1="58" x2="218" y2="92" stroke="rgba(233,213,255,0.25)" strokeWidth="1.25" />

        <rect x="118" y="10" width="24" height="24" rx="6" fill="rgba(255,255,255,0.16)" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="130" cy="22" r="3" fill="#ffffff" className="animate-pulse" />

        {[72, 188].map((x) => (
          <rect
            key={x}
            x={x - 9}
            y="49"
            width="18"
            height="18"
            rx="5"
            fill="rgba(233,213,255,0.14)"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.25"
          />
        ))}

        {[42, 102, 158, 218].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="92"
            r="5"
            fill="#1e093c"
            stroke="rgba(233,213,255,0.65)"
            strokeWidth="1.25"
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

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;

      ctx.clearRect(0, 0, w, h);

      const lines = 4;
      for (let l = 0; l < lines; l++) {
        ctx.beginPath();
        const amp = 14 + l * 4;
        const freq = 0.008 + l * 0.0018;
        const phase = t * (0.9 + l * 0.15) + l * 0.8;
        const baseY = h * 0.34 + l * 10;

        for (let x = 0; x <= w; x += 12) {
          const y = baseY + Math.sin(x * freq + phase) * amp * Math.cos(x * 0.003 - t * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle =
          l === 0 ? "rgba(255, 255, 255, 0.38)" : `rgba(233, 213, 255, ${0.26 - l * 0.05})`;
        ctx.lineWidth = l === 0 ? 1.5 : 1;
        ctx.stroke();
      }

      t += 0.018;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none opacity-65 group-hover:opacity-100 transition-opacity duration-500">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
