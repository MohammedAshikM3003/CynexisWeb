import { NAV_ITEMS, TECHNOLOGY_HIGHLIGHTS } from "@/data/cynexisData";
import { BrandMark } from "@/components/BrandMark";

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#E8EFFA]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E8EFFA]">
          <div className="md:col-span-5 space-y-3">
            <BrandMark variant="footer" />
            <p className="text-sm text-[#475569] leading-relaxed max-w-sm">
              AI-Powered Voice Intelligence System combining speech recognition,
              intent routing, local language models, and natural voice
              synthesis.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-bold tracking-[0.12em] text-[#0F172A] uppercase">
              Quick Navigation
            </div>
            <nav
              aria-label="Footer Quick Navigation"
              className="flex flex-col gap-2 text-sm text-[#475569]"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="hover:text-[#0055FD] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-bold tracking-[0.12em] text-[#0F172A] uppercase">
              Technology Highlights
            </div>
            <ul className="space-y-2 text-sm text-[#475569]">
              {TECHNOLOGY_HIGHLIGHTS.map((highlight) => (
                <li key={highlight.label} className="flex items-center gap-2">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${highlight.dotClass}`}
                  />
                  {highlight.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>© 2026 CYNEXIS. All rights reserved.</p>
          <p className="font-semibold tracking-[0.12em] uppercase">
            AI-POWERED VOICE INTELLIGENCE SYSTEM
          </p>
        </div>
      </div>
    </footer>
  );
}
