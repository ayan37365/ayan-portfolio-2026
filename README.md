# Ayan Saha — Creative Engineer & Full-Stack Architect

An editorial, motion-driven portfolio and client studio built with Next.js 16, React Three Fiber, GSAP, Lenis, and Tailwind CSS v4.

## Architecture & Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Typography & Colour:** `Space Grotesk` + `JetBrains Mono` across warm ivory (`#F8F7F2`), obsidian ink (`#111110`), warm stone (`#EFECE3`), marker highlight (`#F4EB82`), and vermilion (`#D94B2B`)
- **3D Spatial Hero:** React Three Fiber (`@react-three/fiber`) sculptural wireframe lattice in `Scene.tsx` paired with an interactive spatial card cluster in `HeroStage.tsx`
- **Motion & Scroll:** GSAP (`ScrollTrigger`) word-by-word reveals and multi-speed parallax in `ManifestoReveal.tsx`, crafted `cubic-bezier(0.22, 1, 0.36, 1)` UI transitions, and `prefers-reduced-motion` support across every animated component
- **Horizontal-Only Work Carousel:** Natural vertical page flow paired with horizontal swipe, trackpad gesture, mouse drag, and keyboard navigation in `HorizontalGallery.tsx`
- **Security Headers:** Configured CSP, `X-Frame-Options`, `nosniff`, `Permissions-Policy`, HSTS, and stripped `X-Powered-By` in `next.config.ts`

## Local Development

```bash
npm install
npm run lint && npm run build
npm run dev
```

Open `http://localhost:3000` to view locally.
