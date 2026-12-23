import type { AccentTone } from "@/data/cynexisData";

export const TONE_STYLES: Record<
  AccentTone,
  {
    capabilityBg: string;
    iconText: string;
    cardHoverBorder: string;
    cardHoverShadow: string;
    badgeBorder: string;
    badgeText: string;
    stepBg: string;
    barBg: string;
  }
> = {
  blue: {
    capabilityBg: "bg-[#EEF4FF]",
    iconText: "text-[#0055FD]",
    cardHoverBorder: "hover:border-[#0055FD]/50",
    cardHoverShadow: "hover:shadow-[0_16px_36px_rgba(0,85,253,0.1)]",
    badgeBorder: "border-[#0055FD]/25",
    badgeText: "text-[#0055FD]",
    stepBg: "bg-[#0055FD]",
    barBg: "bg-[#0055FD]",
  },
  indigo: {
    capabilityBg: "bg-[#EEF2FF]",
    iconText: "text-[#4F46E5]",
    cardHoverBorder: "hover:border-[#4F46E5]/50",
    cardHoverShadow: "hover:shadow-[0_16px_36px_rgba(79,70,229,0.1)]",
    badgeBorder: "border-[#4F46E5]/25",
    badgeText: "text-[#4F46E5]",
    stepBg: "bg-[#4F46E5]",
    barBg: "bg-[#4F46E5]",
  },
  emerald: {
    capabilityBg: "bg-[#ECFDF5]",
    iconText: "text-[#059669]",
    cardHoverBorder: "hover:border-[#059669]/50",
    cardHoverShadow: "hover:shadow-[0_16px_36px_rgba(5,150,105,0.1)]",
    badgeBorder: "border-[#059669]/25",
    badgeText: "text-[#059669]",
    stepBg: "bg-[#059669]",
    barBg: "bg-[#059669]",
  },
};
