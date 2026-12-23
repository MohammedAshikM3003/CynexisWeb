import Image from "next/image";

interface BrandMarkProps {
  variant?: "hero" | "section" | "footer";
  className?: string;
}

export function BrandMark({
  variant = "section",
  className = "",
}: BrandMarkProps) {
  if (variant === "hero") {
    return (
      <a
        href="#home"
        className={`inline-flex items-center gap-3 group ${className}`}
      >
        <div className="w-11 h-11 rounded-xl bg-[#F4F8FF] border border-[#E8EFFA] p-1.5 flex items-center justify-center shadow-[0_2px_10px_rgba(0,85,253,0.08)] group-hover:border-[#0055FD]/40 transition-colors">
          <Image
            src="/images/cynexis-logo.png"
            alt="CYNEXIS Logo"
            width={425}
            height={425}
            preload
            className="w-full h-full object-contain"
          />
        </div>
        <Image
          src="/images/cynexis-wordmark.png"
          alt="CYNEXIS"
          width={1023}
          height={134}
          preload
          className="h-[20px] w-auto object-contain"
        />
      </a>
    );
  }

  if (variant === "footer") {
    return (
      <a
        href="#home"
        className={`inline-flex items-center gap-2.5 ${className}`}
      >
        <span className="w-8 h-8 rounded-lg bg-[#F4F8FF] border border-[#E8EFFA] p-1 flex items-center justify-center shadow-sm">
          <Image
            src="/images/cynexis-logo.png"
            alt="CYNEXIS Logo"
            width={425}
            height={425}
            className="w-full h-full object-contain"
          />
        </span>
        <Image
          src="/images/cynexis-wordmark.png"
          alt="CYNEXIS"
          width={1023}
          height={134}
          className="h-[15px] w-auto object-contain"
        />
      </a>
    );
  }

  return (
    <a
      href="#home"
      className={`inline-flex items-center gap-2.5 group ${className}`}
    >
      <div className="w-9 h-9 rounded-xl bg-[#F4F8FF] border border-[#E8EFFA] p-1.5 flex items-center justify-center shadow-[0_2px_10px_rgba(0,85,253,0.08)] group-hover:border-[#0055FD]/40 transition-colors">
        <Image
          src="/images/cynexis-logo.png"
          alt="CYNEXIS Logo"
          width={425}
          height={425}
          className="w-full h-full object-contain"
        />
      </div>
      <Image
        src="/images/cynexis-wordmark.png"
        alt="CYNEXIS"
        width={1023}
        height={134}
        className="h-[16px] w-auto object-contain"
      />
    </a>
  );
}
