"use client";

import { useRef, type ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";

interface HorizontalTrackHeaderProps {
  leftLabel: string;
  rightLabel: string;
  onScroll: (dir: -1 | 1) => void;
  buttonSize?: "sm" | "md";
  buttonBgClass?: string;
}

function ScrollButtons({
  leftLabel,
  rightLabel,
  onScroll,
  buttonSize = "md",
  buttonBgClass = "bg-white",
}: HorizontalTrackHeaderProps) {
  const sizeClass = buttonSize === "sm" ? "w-8 h-8" : "w-10 h-10";
  const iconClass = buttonSize === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  const extraShadow = buttonSize === "sm" ? "" : " shadow-sm active:scale-95";

  return (
    <div className="flex items-center gap-2 shrink-0">
      <button
        type="button"
        onClick={() => onScroll(-1)}
        aria-label={leftLabel}
        className={`${sizeClass} rounded-full ${buttonBgClass} border border-[#E8EFFA] hover:border-[#0055FD] text-[#0F172A] hover:text-[#0055FD] flex items-center justify-center transition-all${extraShadow}`}
      >
        <ArrowLeftIcon className={iconClass} />
      </button>
      <button
        type="button"
        onClick={() => onScroll(1)}
        aria-label={rightLabel}
        className={`${sizeClass} rounded-full ${buttonBgClass} border border-[#E8EFFA] hover:border-[#0055FD] text-[#0F172A] hover:text-[#0055FD] flex items-center justify-center transition-all${extraShadow}`}
      >
        <ArrowRightIcon className={iconClass} />
      </button>
    </div>
  );
}

interface ControlledTrackProps {
  leftLabel: string;
  rightLabel: string;
  buttonSize?: "sm" | "md";
  buttonBgClass?: string;
  trackClassName: string;
  headerSlot?: ReactNode;
  headerWrapperClassName?: string;
  betweenHeaderAndTrack?: ReactNode;
  children: ReactNode;
}

export function HorizontalTrack({
  leftLabel,
  rightLabel,
  buttonSize = "md",
  buttonBgClass = "bg-white",
  trackClassName,
  headerSlot,
  headerWrapperClassName = "",
  betweenHeaderAndTrack,
  children,
}: ControlledTrackProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const handleScroll = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <>
      <div className={headerWrapperClassName}>
        {headerSlot}
        <ScrollButtons
          leftLabel={leftLabel}
          rightLabel={rightLabel}
          onScroll={handleScroll}
          buttonSize={buttonSize}
          buttonBgClass={buttonBgClass}
        />
      </div>
      {betweenHeaderAndTrack}
      <div ref={trackRef} className={trackClassName}>
        {children}
      </div>
    </>
  );
}
