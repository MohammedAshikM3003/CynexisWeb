import Image from "next/image";
import { FEATURE_CARDS } from "@/data/cynexisData";
import { TONE_STYLES } from "@/data/toneStyles";
import { BrandMark } from "@/components/BrandMark";
import { SectionNav } from "@/components/SectionNav";
import { HorizontalTrack } from "@/components/HorizontalTrack";
import { CynexisIcon } from "@/components/Icons";

export function FeaturesSection() {
  return (
    <section
      id="features"
      data-section="features"
      className="min-h-[900px] flex flex-col pt-5 pb-16 bg-white border-t border-[#E8EFFA] scroll-mt-24"
    >
      <SectionNav activeId="features" ariaLabel="Features Page Navigation" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full pt-14">
        <HorizontalTrack
          leftLabel="Scroll features left"
          rightLabel="Scroll features right"
          buttonSize="md"
          buttonBgClass="bg-[#F9FBFF]"
          headerWrapperClassName="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
          headerSlot={
            <div className="max-w-3xl">
              <BrandMark variant="section" className="mb-4" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[#0F172A]">
                Built for{" "}
                <span className="text-[#0055FD]">Responsive Voice Control</span>
              </h2>
              <p className="text-base sm:text-lg text-[#475569] mt-3 max-w-2xl">
                Every capability needed for conversational AI, robotic
                execution, and low-latency audio streaming.
              </p>
            </div>
          }
          trackClassName="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar"
        >
          {FEATURE_CARDS.map((feature) => {
            const style = TONE_STYLES[feature.tone];
            return (
              <div
                key={feature.title}
                className={`group w-[300px] shrink-0 snap-start rounded-2xl bg-[#F9FBFF] border border-[#E8EFFA] ${style.cardHoverBorder} hover:bg-white transition-all duration-300 shadow-sm hover:shadow-[0_12px_28px_rgba(0,85,253,0.08)] hover:-translate-y-1 overflow-hidden flex flex-col`}
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-white border-b border-[#E8EFFA]">
                  <Image
                    src={feature.imageSrc}
                    alt={feature.imageAlt}
                    fill
                    sizes="300px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className={`absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md border ${style.badgeBorder} ${style.iconText} flex items-center justify-center shadow-sm`}
                  >
                    <CynexisIcon
                      name={feature.icon}
                      className="w-5 h-5"
                      strokeWidth={1.8}
                    />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                    {feature.description}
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
