import Image from "next/image";
import { WORKFLOW_STAGES } from "@/data/cynexisData";
import { TONE_STYLES } from "@/data/toneStyles";
import { BrandMark } from "@/components/BrandMark";
import { SectionNav } from "@/components/SectionNav";
import { HorizontalTrack } from "@/components/HorizontalTrack";
import { CynexisIcon } from "@/components/Icons";

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      data-section="workflow"
      className="min-h-[900px] flex flex-col pt-5 pb-16 bg-[#F9FBFF] border-t border-[#E8EFFA] dot-bg-light relative overflow-hidden scroll-mt-24"
    >
      <div className="relative z-10">
        <SectionNav activeId="workflow" ariaLabel="Workflow Page Navigation" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative w-full pt-14">
        <HorizontalTrack
          leftLabel="Scroll workflow left"
          rightLabel="Scroll workflow right"
          buttonSize="md"
          buttonBgClass="bg-white"
          headerWrapperClassName="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
          headerSlot={
            <div className="max-w-3xl">
              <BrandMark variant="section" className="mb-4" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[#0F172A]">
                From Spoken Word{" "}
                <span className="text-[#0055FD]">to Intelligent Action</span>
              </h2>
              <p className="text-base sm:text-lg text-[#475569] mt-3 max-w-2xl">
                Five synchronized pipeline stages process voice input and
                stream natural audio back in sequence.
              </p>
            </div>
          }
          betweenHeaderAndTrack={
            <div aria-hidden="true" className="hidden lg:block relative">
              <svg
                className="w-full h-8 -mb-4 text-[#0055FD]/30"
                fill="none"
                viewBox="0 0 1200 32"
                preserveAspectRatio="none"
              >
                <path
                  className="circuit-flow"
                  d="M80 16 H1120"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          }
          trackClassName="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar relative"
        >
          {WORKFLOW_STAGES.map((stage) => {
            const style = TONE_STYLES[stage.tone];
            return (
              <div
                key={stage.step}
                className={`group w-[290px] shrink-0 snap-start rounded-2xl bg-white border border-[#E8EFFA] ${style.cardHoverBorder} shadow-[0_6px_20px_rgba(0,85,253,0.04)] hover:shadow-[0_14px_32px_rgba(0,85,253,0.09)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col`}
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#F9FBFF] border-b border-[#E8EFFA]">
                  <Image
                    src={stage.imageSrc}
                    alt={stage.imageAlt}
                    fill
                    sizes="290px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md border ${style.badgeBorder} font-display text-xs font-bold ${style.badgeText} shadow-sm`}
                  >
                    {stage.step}
                  </span>
                  <div
                    className={`absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/95 backdrop-blur-md border border-[#0055FD]/20 ${style.iconText} flex items-center justify-center shadow-sm`}
                  >
                    <CynexisIcon name={stage.icon} />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                    {stage.description}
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
