import Scene from "@/components/Scene";
import BentoGrid from "@/components/BentoGrid";
import HorizontalGallery from "@/components/HorizontalGallery";
import Marquee from "@/components/Marquee";
import ManifestoReveal from "@/components/ManifestoReveal";
import ContactTerminal from "@/components/ContactTerminal";
import Dock from "@/components/Dock";
import ClientShowcase from "@/components/ClientShowcase";
import HeroHeadline from "@/components/HeroHeadline";
import ProjectArchiveModal from "@/components/ProjectArchiveModal";

export default function Home() {
  return (
    <main className="relative w-full overflow-hidden mesh-purple-royal text-white" id="home">
      {/* Top Editorial Header */}
      <header className="absolute top-6 md:top-8 left-6 md:left-10 right-6 md:right-10 z-50 pointer-events-auto flex flex-wrap items-center justify-between gap-4">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/80 bg-white/10 backdrop-blur-xl px-4 py-2 rounded-full border border-white/15">
          Ayan Saha <span className="text-purple-300 mx-1.5">·</span>{" "}
          <span className="text-white font-semibold">Portfolio &apos;26</span>
        </span>

        <div className="flex items-center gap-2.5 bg-white/10 border border-purple-200/30 text-white px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest backdrop-blur-xl shadow-[0_8px_30px_rgba(168,85,247,0.28)]">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse shadow-[0_0_10px_#ffffff]" />
          Available for Freelance Builds
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <Scene />

        {/* Soft Parallax Orchid & Pearl Ambient Orbs */}
        <div
          aria-hidden="true"
          className="absolute top-20 -left-24 w-96 h-96 rounded-full bg-purple-500/30 blur-[130px] pointer-events-none animate-float-orb"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-24 -right-24 w-[440px] h-[440px] rounded-full bg-fuchsia-400/20 blur-[140px] pointer-events-none animate-float-orb-delayed"
        />

        <div className="z-10 flex flex-col items-center justify-center pointer-events-auto px-6 text-center max-w-4xl mx-auto pb-20 mt-14">
          <HeroHeadline />

          <p className="font-mono text-xs sm:text-sm text-purple-100/90 tracking-[0.22em] uppercase mt-4 mb-8 py-3 px-6 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.25)]">
            Full-Stack · Creative WebGL · Smart Contracts
          </p>

          <div className="flex flex-col sm:flex-row gap-5 mt-2 my-6">
            <a
              href="#projects"
              className="group relative px-8 py-4 bg-white/10 overflow-hidden rounded-full border border-white/30 hover:border-white transition-all duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.22)] hover:shadow-[0_16px_40px_rgba(255,255,255,0.16)] backdrop-blur-xl"
            >
              <div className="absolute inset-0 bg-white/15 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10 flex items-center justify-center gap-2 font-mono text-sm tracking-widest uppercase text-white font-semibold">
                Explore Work
              </span>
            </a>

            <a
              href="#contact"
              className="group relative px-8 py-4 bg-white text-[#190933] rounded-full overflow-hidden transition-all duration-300 shadow-[0_14px_40px_rgba(255,255,255,0.26)] hover:shadow-[0_18px_52px_rgba(233,213,255,0.48)] hover:-translate-y-0.5"
            >
              <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(147,51,234,0.2),transparent)] -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
              <span className="relative z-10 flex items-center justify-center gap-2 font-mono text-sm tracking-widest uppercase font-bold">
                Start a Project
              </span>
            </a>
          </div>
        </div>

        {/* Minimalist Animated Scroll Cue */}
        <div
          aria-hidden="true"
          className="absolute bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 text-white/60 z-10 font-mono text-[10px] tracking-[0.28em] uppercase pointer-events-none"
        >
          <span>Scroll</span>
          <span className="w-[1px] h-7 bg-gradient-to-b from-white/80 to-transparent animate-pulse" />
        </div>
      </section>

      <div id="radar">
        <BentoGrid />
      </div>
      <div id="projects">
        <HorizontalGallery />
      </div>
      <Marquee />
      <ManifestoReveal />
      <ClientShowcase />
      <div id="contact">
        <ContactTerminal />
      </div>

      <Dock />
      <ProjectArchiveModal />
    </main>
  );
}
