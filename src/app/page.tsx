import HeroStage from "@/components/HeroStage";
import ManifestoReveal from "@/components/ManifestoReveal";
import BentoGrid from "@/components/BentoGrid";
import HorizontalGallery from "@/components/HorizontalGallery";
import Marquee from "@/components/Marquee";
import ClientShowcase from "@/components/ClientShowcase";
import ContactTerminal from "@/components/ContactTerminal";
import Dock from "@/components/Dock";
import ProjectArchiveModal from "@/components/ProjectArchiveModal";

export default function Home() {
  return (
    <main className="relative w-full overflow-hidden bg-[#f8f7f2] text-[#111110]" id="home">
      {/* Minimal Editorial Top Header */}
      <header className="absolute top-0 inset-x-0 z-50 px-5 sm:px-8 md:px-12 py-5 flex items-center justify-between gap-4 border-b border-[#ddd9cc]/80 bg-[#f8f7f2]/80 backdrop-blur-md">
        <a
          href="#home"
          className="font-sans text-sm sm:text-base font-bold tracking-[-0.03em] text-[#111110] flex items-center gap-2"
        >
          <span>Ayan Saha</span>
          <span className="font-mono text-[10px] px-2 py-0.5 bg-[#f4eb82] text-[#111110] rounded-xs font-semibold">
            &apos;26
          </span>
        </a>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#5c5a52]">
            <span className="w-2 h-2 rounded-full bg-[#d94b2b]" />
            <span>Open for Select Builds</span>
          </div>

          <a
            href="#contact"
            className="px-4 py-2 rounded-full bg-[#111110] text-[#f8f7f2] font-mono text-[11px] uppercase tracking-wider font-semibold hover:bg-[#d94b2b] transition-colors duration-200 ease-crafted"
          >
            Book a Sprint
          </a>
        </div>
      </header>

      <HeroStage />
      <ManifestoReveal />
      <div id="radar">
        <BentoGrid />
      </div>
      <div id="projects">
        <HorizontalGallery />
      </div>
      <Marquee />
      <ClientShowcase />
      <div id="contact">
        <ContactTerminal />
      </div>

      <Dock />
      <ProjectArchiveModal />
    </main>
  );
}
