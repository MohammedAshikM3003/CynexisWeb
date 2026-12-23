import {
  LATENCY_BREAKDOWN,
  RUNTIME_DIAGNOSTICS,
  TELEMETRY_KPIS,
} from "@/data/cynexisData";
import { TONE_STYLES } from "@/data/toneStyles";
import { BrandMark } from "@/components/BrandMark";
import { SectionNav } from "@/components/SectionNav";
import { HorizontalTrack } from "@/components/HorizontalTrack";
import { CynexisIcon } from "@/components/Icons";

export function TelemetrySection() {
  return (
    <section
      id="telemetry"
      data-section="telemetry"
      className="min-h-[900px] flex flex-col pt-5 pb-16 bg-white border-t border-[#E8EFFA] scroll-mt-24"
    >
      <SectionNav activeId="telemetry" ariaLabel="Telemetry Page Navigation" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full pt-14">
        <HorizontalTrack
          leftLabel="Scroll telemetry left"
          rightLabel="Scroll telemetry right"
          buttonSize="md"
          buttonBgClass="bg-[#F9FBFF]"
          headerWrapperClassName="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
          headerSlot={
            <div>
              <BrandMark variant="section" className="mb-4" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[#0F172A]">
                Real-Time Pipeline Monitoring
              </h2>
              <p className="text-base sm:text-lg text-[#475569] mt-2.5">
                Observe every stage of the voice pipeline from speech capture to
                audio playback.
              </p>
            </div>
          }
          trackClassName="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar"
        >
          {TELEMETRY_KPIS.map((kpi) => {
            const style = TONE_STYLES[kpi.tone];
            return (
              <div
                key={kpi.label}
                className="w-[240px] shrink-0 snap-start p-6 rounded-2xl bg-[#F9FBFF] border border-[#E8EFFA] flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-medium text-[#475569] leading-snug">
                    {kpi.label}
                  </span>
                  {kpi.statusDot ? (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#059669] mt-0.5 shrink-0" />
                  ) : (
                    kpi.icon && (
                      <CynexisIcon
                        name={kpi.icon}
                        className={`w-4 h-4 ${style.iconText} shrink-0`}
                      />
                    )
                  )}
                </div>
                <div className="mt-6">
                  <div
                    className={`font-display ${
                      kpi.compactValue ? "text-2xl" : "text-3xl tabular-nums"
                    } font-bold ${kpi.valueColorClass}`}
                  >
                    {kpi.value}
                  </div>
                  <div
                    className={`text-[10px] font-bold tracking-[0.14em] text-[#64748B] uppercase ${
                      kpi.compactValue ? "mt-2" : "mt-1.5"
                    }`}
                  >
                    {kpi.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </HorizontalTrack>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-[#F9FBFF] border border-[#E8EFFA] flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  Stage-by-Stage Latency Breakdown
                </h3>
                <p className="text-xs text-[#475569] mt-1">
                  End-to-end local voice turn timing from microphone capture to
                  first audio frame.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-[#EEF4FF] text-[11px] font-bold text-[#0055FD] uppercase tracking-wider shrink-0">
                415 ms Total
              </span>
            </div>
            <div className="space-y-4">
              {LATENCY_BREAKDOWN.map((stage) => {
                const style = TONE_STYLES[stage.tone];
                return (
                  <div key={stage.title}>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-[#0F172A]">
                        {stage.title}{" "}
                        <span className="font-normal text-[#64748B]">
                          {stage.detail}
                        </span>
                      </span>
                      <span
                        className={`font-display font-bold ${style.iconText} tabular-nums`}
                      >
                        {stage.latency}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#E8EFFA] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${style.barBg}`}
                        style={{ width: `${stage.percentWidth}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-[#F9FBFF] border border-[#E8EFFA] flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  Runtime Diagnostics
                </h3>
                <p className="text-xs text-[#475569] mt-1">
                  Local execution health and hardware bridge status.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#ECFDF5] text-[11px] font-bold text-[#059669] uppercase tracking-wider shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                Healthy
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {RUNTIME_DIAGNOSTICS.map((diag) => (
                <div
                  key={diag.label}
                  className="p-3.5 rounded-xl bg-white border border-[#E8EFFA] flex items-center justify-between gap-3"
                >
                  <span className="text-xs font-medium text-[#475569]">
                    {diag.label}
                  </span>
                  <span className={`text-xs font-bold ${diag.valueClass}`}>
                    {diag.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
