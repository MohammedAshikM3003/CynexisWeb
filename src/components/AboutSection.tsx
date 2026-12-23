import Image from "next/image";
import { ABOUT_CAPABILITIES, ABOUT_MEDIA } from "@/data/cynexisData";
import { TONE_STYLES } from "@/data/toneStyles";
import { BrandMark } from "@/components/BrandMark";
import { SectionNav } from "@/components/SectionNav";
import { HorizontalTrack } from "@/components/HorizontalTrack";
import { CynexisIcon } from "@/components/Icons";

export function AboutSection() {
  return (
    <section
      id="about"
      data-section="about"
      className="min-h-[900px] flex flex-col pt-5 pb-16 bg-white border-t border-[#E8EFFA] scroll-mt-24"
    >
      <SectionNav activeId="about" ariaLabel="About Page Navigation" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <BrandMark variant="section" />

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0F172A] text-balance">
              Intelligence That Listens.
              <br />
              <span className="text-[#0055FD]">Technology That Responds.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#475569] leading-relaxed text-pretty">
              CYNEXIS connects natural human speech with local artificial
              intelligence and precision robotics to create seamless
              voice-driven control. By combining Faster-Whisper transcription,
              dynamic intent routing, local LLM reasoning, and Kokoro TTS
              synthesis, every spoken command is understood privately and
              executed in real time.
            </p>

            <HorizontalTrack
              leftLabel="Scroll capabilities left"
              rightLabel="Scroll capabilities right"
              buttonSize="sm"
              buttonBgClass="bg-[#F9FBFF]"
              headerWrapperClassName="flex items-center justify-between pt-2"
              headerSlot={
                <span className="text-xs font-bold tracking-[0.12em] text-[#0055FD] uppercase">
                  Core Capabilities
                </span>
              }
              trackClassName="flex gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 no-scrollbar"
            >
              {ABOUT_CAPABILITIES.map((cap) => {
                const style = TONE_STYLES[cap.tone];
                return (
                  <div
                    key={cap.title}
                    className="w-[260px] shrink-0 snap-start flex items-start gap-3 p-4 rounded-xl bg-[#F9FBFF] border border-[#E8EFFA]"
                  >
                    <div
                      className={`w-8 h-8 rounded-lg ${style.capabilityBg} ${style.iconText} flex items-center justify-center shrink-0`}
                    >
                      <CynexisIcon name={cap.icon} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#0F172A]">
                        {cap.title}
                      </div>
                      <div className="text-xs text-[#475569] mt-0.5 leading-relaxed">
                        {cap.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </HorizontalTrack>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl p-5 bg-white border border-[#E8EFFA] shadow-[0_20px_50px_rgba(0,85,253,0.08)]">
              <Image
                src={ABOUT_MEDIA.src}
                alt={ABOUT_MEDIA.alt}
                width={ABOUT_MEDIA.width}
                height={ABOUT_MEDIA.height}
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
