# Ayan Saha | Creative Developer & Systems Architect

An interactive, WebGL-powered portfolio and client operations studio engineered with Next.js 16, React Three Fiber, GSAP, and Tailwind CSS v4.

## Architecture & Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Styling:** Tailwind CSS v4 (`@theme inline`)
- **WebGL / 3D:** React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), Custom GLSL Shaders
- **Motion Engine:** GSAP (`ScrollTrigger`) & Lenis Smooth Scroll
- **Icons:** Lucide React

## Core Engineering Highlights

- **Custom GLSL Liquid-Silk Shader:** Interactive vertex and fragment shaders in `Scene.tsx` reacting to pointer ripples and cached scroll depth without forced layout reflows.
- **Horizontal-Only Project Carousel:** Unlocks vertical scrolling while supporting touch swipes, trackpad horizontal gestures, mouse drag, keyboard arrows, and indicator pills in `HorizontalGallery.tsx`.
- **Interactive Engineering Stack:** Domain-specific animated SVG topologies, asymptotic complexity curves, Merkle lattices, and a live HTML5 `<canvas>` harmonic mesh in `BentoVisuals.tsx`.
- **Hardened Configuration:** Security headers (CSP, `X-Frame-Options`, `nosniff`, `Permissions-Policy`, HSTS) and stripped server fingerprinting in `next.config.ts`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to inspect locally.
