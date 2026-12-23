import Image from "next/image";
import { ENGINE_MODULES } from "@/data/cynexisData";
import { TONE_STYLES } from "@/data/toneStyles";
import { BrandMark } from "@/components/BrandMark";
import { SectionNav } from "@/components/SectionNav";
import { HorizontalTrack } from "@/components/HorizontalTrack";
import { CynexisIcon } from "@/components/Icons";

export function TechnologySection() {
  return (
    <section
      id="technology"
      data-section="technology"
      className="min-h-[900px] flex flex-col pt-5 pb-16 bg-[#F9FBFF] border-t border-[#E8EFFA] scroll-mt-24"
    >
      <SectionNav activeId="technology" ariaLabel="Technology Page Navigation" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full pt-14">
        <HorizontalTrack
          leftLabel="Scroll engines left"
          rightLabel="Scroll engines right"
          buttonSize="md"
          buttonBgClass="bg-white"
          headerWrapperClassName="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
          headerSlot={
            <div className="max-w-3xl">
              <BrandMark variant="section" className="mb-4" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[#0F172A]">
                Four Engines.{" "}
                <span className="text-[#0055FD]">One Voice Pipeline.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#475569] mt-3 max-w-2xl">
                Purpose-built local speech, intent, reasoning, and synthesis
                modules working together in real time.
              </p>
            </div>
          }
          trackClassName="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar"
        >
          {ENGINE_MODULES.map((engine) => {
            const style = TONE_STYLES[engine.tone];
            return (
              <div
                key={engine.badge}
                className={`group w-[350px] shrink-0 snap-start rounded-2xl bg-white border border-[#E8EFFA] ${style.cardHoverBorder} shadow-[0_6px_20px_rgba(0,85,253,0.04)] ${style.cardHoverShadow} hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col`}
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#F9FBFF] border-b border-[#E8EFFA]">
                  <Image
                    src={engine.imageSrc}
                    alt={engine.imageAlt}
                    fill
                    sizes="350px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className={`absolute top-3.5 left-3.5 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md border ${style.badgeBorder} flex items-center justify-center ${style.iconText} shadow-sm`}
                  >
                    <CynexisIcon
                      name={engine.icon}
                      className="w-5 h-5"
                      strokeWidth={1.8}
                    />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div
                    className={`text-[11px] font-bold tracking-[0.12em] ${style.badgeText} uppercase`}
                  >
                    {engine.badge}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0F172A] mt-1.5">
                    {engine.title}
                  </h3>
                  <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                    {engine.description}
                  </p>
                </div>
              </div>
            );
          })}
        </HorizontalTrack>
      </div>
    </section>
  );
}
