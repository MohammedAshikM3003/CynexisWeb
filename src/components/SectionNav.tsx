"use client";

import { useState } from "react";
import { NAV_ITEMS, type SectionId } from "@/data/cynexisData";

interface SectionNavProps {
  activeId: SectionId;
  ariaLabel: string;
  showMobileMenu?: boolean;
}

export function SectionNav({
  activeId,
  ariaLabel,
  showMobileMenu = false,
}: SectionNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  if (showMobileMenu) {
    return (
      <div className="relative z-20 px-6 md:px-10">
        <header className="max-w-fit mx-auto rounded-full bg-white/95 backdrop-blur-xl border border-[#E8EFFA] shadow-[0_8px_28px_rgba(0,85,253,0.06)]">
          <div className="px-2 py-1.5 flex items-center justify-center gap-2">
            <nav aria-label={ariaLabel} className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = item.id === activeId;
                return isActive ? (
                  <a
                    key={item.id}
                    aria-current="page"
                    href={`#${item.id}`}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0055FD] text-white text-sm font-semibold shadow-[0_4px_12px_rgba(0,85,253,0.25)] whitespace-nowrap"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]" />
                    <span>{item.label}</span>
                  </a>
                ) : (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#475569] hover:text-[#0055FD] hover:bg-[#F4F8FF] transition-all whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden px-3 py-1.5 rounded-full text-sm font-medium text-[#334155] hover:text-[#0055FD] hover:bg-[#F4F8FF] inline-flex items-center gap-2 transition-colors"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
              <span>Menu</span>
            </button>
          </div>

          {mobileOpen && (
            <div className="lg:hidden border-t border-[#E8EFFA] px-5 py-4 space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive = item.id === activeId;
                return isActive ? (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0055FD] text-white text-sm font-semibold"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]" />
                    <span>{item.label}</span>
                  </a>
                ) : (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-xl text-sm text-[#475569] hover:text-[#0055FD] hover:bg-[#F4F8FF]"
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          )}
        </header>
      </div>
    );
  }

  return (
    <div className="px-6 md:px-10">
      <header className="max-w-fit mx-auto rounded-full bg-white/95 backdrop-blur-xl border border-[#E8EFFA] shadow-[0_8px_28px_rgba(0,85,253,0.06)]">
        <div className="px-2 py-1.5 flex items-center justify-center">
          <nav
            aria-label={ariaLabel}
            className="hidden lg:flex items-center gap-1 bg-[#F4F8FF] border border-[#E8EFFA] rounded-full p-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeId;
              return isActive ? (
                <a
                  key={item.id}
                  aria-current="page"
                  href={`#${item.id}`}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0055FD] text-white text-sm font-semibold shadow-[0_4px_12px_rgba(0,85,253,0.25)] whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]" />
                  <span>{item.label}</span>
                </a>
              ) : (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#475569] hover:text-[#0055FD] hover:bg-white transition-all whitespace-nowrap"
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </header>
    </div>
  );
}
