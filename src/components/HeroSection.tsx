import Image from "next/image";
import { HERO_MEDIA } from "@/data/cynexisData";
import { BrandMark } from "@/components/BrandMark";
import { SectionNav } from "@/components/SectionNav";
import { ArrowRightIcon, CynexisIcon } from "@/components/Icons";

const WAVE_BARS = [
  { heightClass: "h-3", colorClass: "bg-[#0055FD]", delay: "0s" },
  { heightClass: "h-5", colorClass: "bg-[#0055FD]", delay: "0.15s" },
  { heightClass: "h-6", colorClass: "bg-[#4F46E5]", delay: "0.3s" },
  { heightClass: "h-4", colorClass: "bg-[#0055FD]", delay: "0.45s" },
  { heightClass: "h-5", colorClass: "bg-[#0055FD]", delay: "0.6s" },
];

export function HeroSection() {
  return (
    <section
      id="home"
      data-section="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F9FBFF] via-white to-white grid-bg-light min-h-[900px] flex flex-col pt-5 pb-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#0055FD]/6 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#4F46E5]/5 blur-3xl" />
      </div>

      <SectionNav
        activeId="home"
        ariaLabel="Home Page Navigation"
        showMobileMenu
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <BrandMark variant="hero" />

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[64px] font-bold leading-[1.05] tracking-[-0.03em] text-[#0F172A] text-balance">
              Give Your
              <br />
              World a <span className="text-[#0055FD]">Voice.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl text-pretty">
              Experience intelligent voice interaction powered by advanced speech
              recognition, local AI intelligence and natural speech synthesis.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#technology"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0055FD] hover:bg-[#0041C7] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(0,85,253,0.28)] active:scale-95 transition-all"
              >
                <span>Explore CYNEXIS</span>
                <ArrowRightIcon />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl p-2.5 bg-white border border-[#E8EFFA] shadow-[0_24px_56px_rgba(0,85,253,0.1)]">
              <div className="relative rounded-xl overflow-hidden bg-[#F9FBFF]">
                <Image
                  src={HERO_MEDIA.src}
                  alt={HERO_MEDIA.alt}
                  width={HERO_MEDIA.width}
                  height={HERO_MEDIA.height}
                  preload
                  className="w-full h-auto object-cover rounded-xl"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/95 backdrop-blur-md border border-[#E8EFFA] shadow-[0_8px_24px_rgba(15,23,42,0.08)] px-4 py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#EEF4FF] border border-[#0055FD]/20 flex items-center justify-center text-[#0055FD]">
                      <CynexisIcon name="mic" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#0F172A]">
                        Local Neural Pipeline
                      </div>
                      <div className="text-[10px] font-bold tracking-[0.14em] text-[#0055FD] uppercase">
                        REAL-TIME AUDIO ENGINE
                      </div>
                    </div>
                  </div>
                  <div className="flex items-end gap-1 h-6" aria-hidden="true">
                    {WAVE_BARS.map((bar, idx) => (
                      <span
                        key={idx}
                        className={`w-1 ${bar.heightClass} rounded-full ${bar.colorClass} wave-bar`}
                        style={{ animationDelay: bar.delay }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
