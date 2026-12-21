"use client";

import { useState, type FormEvent, type MouseEvent as ReactMouseEvent } from "react";

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setIsSubmitted(true);
  }

  function handleMainClick(event: ReactMouseEvent<HTMLElement>) {
    const target = (event.target as HTMLElement).closest<HTMLElement>("[data-scroll-target]");
    if (!target) return;

    const sectionId = target.dataset.scrollTarget;
    const direction = Number(target.dataset.scrollDir) || 1;
    const section = document.getElementById(sectionId || "");
    if (section) section.scrollBy({ left: direction * 340, behavior: "smooth" });
  }

  return (
    <>
<main onClick={handleMainClick}>
{/* 1. HOME PAGE (MacBook Air 1440x900) */}
<section className="relative overflow-hidden bg-gradient-to-b from-[#0B1220] via-[#070B14] to-[#070B14] grid-bg-dark min-h-[900px] flex flex-col pt-5 pb-16" data-section="home" id="home">
<div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none overflow-hidden">
<div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#0055FD]/15 blur-3xl"></div>
<div className="absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#4F46E5]/15 blur-3xl"></div>
</div>
{/* Page Navbar: Home Highlighted (Nav Only) */}
<div className="relative z-20 px-6 md:px-10">
<header className="max-w-fit mx-auto rounded-full bg-[#0B1220]/90 backdrop-blur-xl border border-[#1E293B] shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
<div className="px-2 py-1.5 flex items-center justify-center gap-2">
<nav aria-label="Home Page Navigation" className="hidden lg:flex items-center gap-1">
<a aria-current="page" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0055FD] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(0,85,253,0.45)] whitespace-nowrap" href="#home"><span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]"></span><span>Home</span></a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#about">About</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#technology">Technology</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#features">Features</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#workflow">Workflow</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#telemetry">Telemetry</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#contact">Contact</a>
</nav>
<button aria-label="Toggle Menu" className="lg:hidden px-3 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] inline-flex items-center gap-2 transition-colors" id="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)} type="button">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24"><line x1="3" x2="21" y1="12" y2="12"></line><line x1="3" x2="21" y1="6" y2="6"></line><line x1="3" x2="21" y1="18" y2="18"></line></svg>
<span>Menu</span>
</button>
</div>
<div className={`${isMenuOpen ? "block" : "hidden"} lg:hidden border-t border-[#1E293B] px-5 py-4 space-y-2`} id="mobile-menu">
<a className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0055FD] text-white text-sm font-semibold" href="#home"><span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]"></span><span>Home</span></a>
<a className="block px-3 py-2 rounded-xl text-sm text-[#94A3B8] hover:text-white hover:bg-[#10192D]" href="#about">About</a>
<a className="block px-3 py-2 rounded-xl text-sm text-[#94A3B8] hover:text-white hover:bg-[#10192D]" href="#technology">Technology</a>
<a className="block px-3 py-2 rounded-xl text-sm text-[#94A3B8] hover:text-white hover:bg-[#10192D]" href="#features">Features</a>
<a className="block px-3 py-2 rounded-xl text-sm text-[#94A3B8] hover:text-white hover:bg-[#10192D]" href="#workflow">Workflow</a>
<a className="block px-3 py-2 rounded-xl text-sm text-[#94A3B8] hover:text-white hover:bg-[#10192D]" href="#telemetry">Telemetry</a>
<a className="block px-3 py-2 rounded-xl text-sm text-[#94A3B8] hover:text-white hover:bg-[#10192D]" href="#contact">Contact</a>
</div>
</header>
</div>
<div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-12 w-full">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
<div className="lg:col-span-6 space-y-6">
<a className="inline-flex items-center gap-3 group" href="#home">
<div className="w-11 h-11 rounded-xl bg-white border border-white/20 p-1.5 flex items-center justify-center shadow-[0_2px_12px_rgba(0,85,253,0.28)] group-hover:border-[#0055FD] transition-colors">
<img alt="CYNEXIS Logo" className="w-full h-full object-contain" src="/cynexis-logo.png"/>
</div>
<img alt="CYNEXIS" className="h-[20px] w-auto object-contain brightness-0 invert" src="/cynexis-wordmark.png"/>
</a>
<h1 className="font-display text-5xl sm:text-6xl lg:text-[64px] font-bold leading-[1.05] tracking-[-0.03em] text-[#F8FAFC] text-balance">
              Give Your<br/>
              World a <span className="text-[#3B82F6]">Voice.</span>
</h1>
<p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl text-pretty">
              Experience intelligent voice interaction powered by advanced speech recognition, local AI intelligence and natural speech synthesis.
            </p>
<div className="flex flex-wrap items-center gap-4 pt-2">
<a className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0055FD] hover:bg-[#1A68FF] text-white text-sm font-semibold shadow-[0_8px_28px_rgba(0,85,253,0.45)] active:scale-95 transition-all" href="#technology">
<span>Explore CYNEXIS</span>
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
</a>
</div>
</div>
<div className="lg:col-span-6 relative">
<div className="relative rounded-2xl p-2.5 bg-[#10192D] border border-[#1E293B] shadow-[0_24px_64px_rgba(0,85,253,0.22)]">
<div className="relative rounded-xl overflow-hidden bg-[#0B1220]">
<img alt="CYNEXIS local neural voice pipeline acoustic core" className="w-full h-auto object-cover rounded-xl" src="https://lh3.googleusercontent.com/aida/ALJJyrBJJiup3Unc2iLjHLIHtYP4dg08onWguRIL0Bk5loYRBB0qHLNXrcIwNM8RaZpTxbKKqbpUixOIB8Tt_Qvudbgv1rqOxKrGOeBsv6SKjYOiQMUfr5ZZVHPFLrO455o1c2sxtXw2KFSn1-kE2u6jlafMO7jVlzoYd16yrRQAFxfA9lmQSrJ9Ri0RlRmbq8Rwkge9VvCTiaZxFLc0OmdpSyR2ey6JgHGAe_sUbkP37R2OawD8K2u8bxZattM"/>
<div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-[#1E293B] shadow-[0_8px_24px_rgba(0,0,0,0.4)] px-4 py-3 flex items-center justify-between gap-4">
<div className="flex items-center gap-3">
<div className="w-9 h-9 rounded-lg bg-[#0055FD]/20 border border-[#0055FD]/40 flex items-center justify-center text-[#60A5FA]">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path></svg>
</div>
<div>
<div className="text-sm font-semibold text-[#F8FAFC]">Local Neural Pipeline</div>
<div className="text-[10px] font-bold tracking-[0.14em] text-[#60A5FA] uppercase">REAL-TIME AUDIO ENGINE</div>
</div>
</div>
<div aria-hidden="true" className="flex items-end gap-1 h-6">
<span className="w-1 h-3 rounded-full bg-[#3B82F6] wave-bar" style={{'animationDelay': '0s'}}></span>
<span className="w-1 h-5 rounded-full bg-[#0055FD] wave-bar" style={{'animationDelay': '0.15s'}}></span>
<span className="w-1 h-6 rounded-full bg-[#818CF8] wave-bar" style={{'animationDelay': '0.3s'}}></span>
<span className="w-1 h-4 rounded-full bg-[#0055FD] wave-bar" style={{'animationDelay': '0.45s'}}></span>
<span className="w-1 h-5 rounded-full bg-[#3B82F6] wave-bar" style={{'animationDelay': '0.6s'}}></span>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
{/* 2. ABOUT PAGE (MacBook Air 1440x900) */}
<section className="min-h-[900px] flex flex-col pt-5 pb-16 bg-[#0B1220] border-t border-[#1E293B] scroll-mt-24" data-section="about" id="about">
<div className="px-6 md:px-10">
<header className="max-w-fit mx-auto rounded-full bg-[#070B14]/90 backdrop-blur-xl border border-[#1E293B] shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
<div className="px-2 py-1.5 flex items-center justify-center">
<nav aria-label="About Page Navigation" className="hidden lg:flex items-center gap-1 bg-[#0B1220] border border-[#1E293B] rounded-full p-1">
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#home">Home</a>
<a aria-current="page" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0055FD] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(0,85,253,0.45)] whitespace-nowrap" href="#about"><span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]"></span><span>About</span></a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#technology">Technology</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#features">Features</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#workflow">Workflow</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#telemetry">Telemetry</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#contact">Contact</a>
</nav>
</div>
</header>
</div>
<div className="max-w-7xl mx-auto px-6 md:px-10 w-full pt-14">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
<div className="lg:col-span-6 space-y-6">
<a className="inline-flex items-center gap-2.5 group" href="#home">
<div className="w-9 h-9 rounded-xl bg-white border border-white/20 p-1.5 flex items-center justify-center shadow-[0_2px_12px_rgba(0,85,253,0.28)] group-hover:border-[#0055FD] transition-colors">
<img alt="CYNEXIS Logo" className="w-full h-full object-contain" src="/cynexis-logo.png"/>
</div>
<img alt="CYNEXIS" className="h-[16px] w-auto object-contain brightness-0 invert" src="/cynexis-wordmark.png"/>
</a>
<h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-[#F8FAFC] text-balance">
              Intelligence That Listens.<br/>
<span className="text-[#3B82F6]">Technology That Responds.</span>
</h2>
<p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed text-pretty">
              CYNEXIS connects natural human speech with local artificial intelligence and precision robotics to create seamless voice-driven control. By combining Faster-Whisper transcription, dynamic intent routing, local LLM reasoning, and Kokoro TTS synthesis, every spoken command is understood offline and translated into immediate, reliable action.
            </p>
{/* Horizontal Scroll Capability Strip */}
<div className="flex items-center justify-between pt-2">
<span className="text-xs font-bold tracking-[0.12em] text-[#60A5FA] uppercase">Core Capabilities</span>
<div className="flex items-center gap-2">
<button aria-label="Scroll capabilities left" className="w-8 h-8 rounded-full bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD] text-[#F8FAFC] hover:text-[#60A5FA] flex items-center justify-center transition-all" data-scroll-dir="-1" data-scroll-target="about-track" type="button">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"></path></svg>
</button>
<button aria-label="Scroll capabilities right" className="w-8 h-8 rounded-full bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD] text-[#F8FAFC] hover:text-[#60A5FA] flex items-center justify-center transition-all" data-scroll-dir="1" data-scroll-target="about-track" type="button">
<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
</button>
</div>
</div>
<div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 no-scrollbar" id="about-track">
<div className="w-[260px] shrink-0 snap-start flex items-start gap-3 p-4 rounded-xl bg-[#10192D] border border-[#1E293B]">
<div className="w-8 h-8 rounded-lg bg-[#0055FD]/20 text-[#60A5FA] flex items-center justify-center shrink-0">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path></svg>
</div>
<div>
<div className="text-sm font-semibold text-[#F8FAFC]">Natural Speech Input</div>
<div className="text-xs text-[#94A3B8] mt-0.5 leading-relaxed">Low-latency local capture without cloud round-trips.</div>
</div>
</div>
<div className="w-[260px] shrink-0 snap-start flex items-start gap-3 p-4 rounded-xl bg-[#10192D] border border-[#1E293B]">
<div className="w-8 h-8 rounded-lg bg-[#4F46E5]/20 text-[#818CF8] flex items-center justify-center shrink-0">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83"></path></svg>
</div>
<div>
<div className="text-sm font-semibold text-[#F8FAFC]">Dynamic Intent Routing</div>
<div className="text-xs text-[#94A3B8] mt-0.5 leading-relaxed">Routes spoken intent between replies and robotics.</div>
</div>
</div>
<div className="w-[260px] shrink-0 snap-start flex items-start gap-3 p-4 rounded-xl bg-[#10192D] border border-[#1E293B]">
<div className="w-8 h-8 rounded-lg bg-[#059669]/20 text-[#34D399] flex items-center justify-center shrink-0">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
</div>
<div>
<div className="text-sm font-semibold text-[#F8FAFC]">100% Offline Privacy</div>
<div className="text-xs text-[#94A3B8] mt-0.5 leading-relaxed">All speech, LLM, and TTS runs locally on-device.</div>
</div>
</div>
</div>
</div>
<div className="lg:col-span-6">
<div className="rounded-2xl p-5 bg-white border border-[#1E293B] shadow-[0_24px_64px_rgba(0,85,253,0.2)]">
<img alt="CYNEXIS — Intelligent Systems. Limitless Future." className="w-full h-auto object-contain rounded-xl" src="/banners/Cynexis%20Banner.jpeg"/>
</div>
</div>
</div>
</div>
</section>
{/* 3. TECHNOLOGY PAGE (MacBook Air 1440x900) */}
<section className="min-h-[900px] flex flex-col pt-5 pb-16 bg-[#070B14] border-t border-[#1E293B] scroll-mt-24" data-section="technology" id="technology">
<div className="px-6 md:px-10">
<header className="max-w-fit mx-auto rounded-full bg-[#0B1220]/90 backdrop-blur-xl border border-[#1E293B] shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
<div className="px-2 py-1.5 flex items-center justify-center">
<nav aria-label="Technology Page Navigation" className="hidden lg:flex items-center gap-1 bg-[#070B14]/80 border border-[#1E293B] rounded-full p-1">
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#home">Home</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#about">About</a>
<a aria-current="page" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0055FD] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(0,85,253,0.45)] whitespace-nowrap" href="#technology"><span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]"></span><span>Technology</span></a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#features">Features</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#workflow">Workflow</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#telemetry">Telemetry</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#contact">Contact</a>
</nav>
</div>
</header>
</div>
<div className="max-w-7xl mx-auto px-6 md:px-10 w-full pt-14">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
<div className="max-w-3xl">
<a className="inline-flex items-center gap-2.5 mb-4 group" href="#home">
<div className="w-9 h-9 rounded-xl bg-white border border-white/20 p-1.5 flex items-center justify-center shadow-[0_2px_12px_rgba(0,85,253,0.28)] group-hover:border-[#0055FD] transition-colors">
<img alt="CYNEXIS Logo" className="w-full h-full object-contain" src="/cynexis-logo.png"/>
</div>
<img alt="CYNEXIS" className="h-[16px] w-auto object-contain brightness-0 invert" src="/cynexis-wordmark.png"/>
</a>
<h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[#F8FAFC]">
              Four Engines. <span className="text-[#3B82F6]">One Voice Pipeline.</span>
</h2>
<p className="text-base sm:text-lg text-[#94A3B8] mt-3 max-w-2xl">
              Purpose-built local speech, intent, reasoning, and synthesis modules working together in real time.
            </p>
</div>
<div className="flex items-center gap-2.5 shrink-0">
<button aria-label="Scroll engines left" className="w-10 h-10 rounded-full bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD] text-[#F8FAFC] hover:text-[#60A5FA] flex items-center justify-center shadow-sm active:scale-95 transition-all" data-scroll-dir="-1" data-scroll-target="engines-track" type="button">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"></path></svg>
</button>
<button aria-label="Scroll engines right" className="w-10 h-10 rounded-full bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD] text-[#F8FAFC] hover:text-[#60A5FA] flex items-center justify-center shadow-sm active:scale-95 transition-all" data-scroll-dir="1" data-scroll-target="engines-track" type="button">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
</button>
</div>
</div>
<div className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar" id="engines-track">
<div className="group w-[350px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD]/70 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_16px_40px_rgba(0,85,253,0.22)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#0B1220] border-b border-[#1E293B]">
<img alt="Faster-Whisper speech recognition 3D acoustic core" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrDffSxmkhTytidRJT4AbnFPHT0iuNtR4slxvguVGBGfsiLPQpZydbzuiFdyo6F13EzGnatfYFiHz7H25G_L42WCEY6ACbA5jZRqS8IO0iC-pJYphoT29c1oTBmaq8fjlBbq1NrZolsPlVWpEGEGOJimapI36G2hOa0yXVYfgixr3StZH7CYl3bPexV9RFr1bHv8oX-v7PF86PPkXvD5zYM9H9UkeJdYgUnhJQrcKKVZIxWvW1arKOTWkh5PVdU"/>
<div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-[#0055FD]/40 flex items-center justify-center text-[#60A5FA] shadow-sm">
<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<div className="text-[11px] font-bold tracking-[0.12em] text-[#60A5FA] uppercase">WHISPER ENGINE</div>
<h3 className="font-display text-xl font-bold text-[#F8FAFC] mt-1.5">Speech Recognition</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">Faster-Whisper converts spoken input into text for intelligent processing.</p>
</div>
</div>
<div className="group w-[350px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD]/70 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_16px_40px_rgba(0,85,253,0.22)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#0B1220] border-b border-[#1E293B]">
<img alt="Intent routing neural pathways 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrCHFowy_YvztlvuZiRenrArJc5gNVdE6VR_TA-2lMBq5CDF2XL4t2YtNbWUdgCDX_E1kEQfm0dYS1UCDHFCQQwv3iz5oQLqD3TNnxc6xj4tG_QwfdhEXuTEH7gogrWDsckoPcRTJif9zyq7pX6pNlTwDmPBatffjBFnwycLeIga9bxEAffRPouhHsXjIVrhRGySzkB-n6eiVkL8fdhSXldq-dH7OBqprjxzHhc091uqnIe3hcmPEQ3jPDgmDUo"/>
<div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-[#0055FD]/40 flex items-center justify-center text-[#60A5FA] shadow-sm">
<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="18" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><path d="M13 6h3a2 2 0 0 1 2 2v7"></path><line x1="6" x2="6" y1="9" y2="21"></line></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<div className="text-[11px] font-bold tracking-[0.12em] text-[#60A5FA] uppercase">INTENT ROUTER</div>
<h3 className="font-display text-xl font-bold text-[#F8FAFC] mt-1.5">Intent Recognition</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">An intelligent routing system identifies user intent and determines the appropriate response or action.</p>
</div>
</div>
<div className="group w-[350px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#818CF8]/70 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_16px_40px_rgba(79,70,229,0.22)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#0B1220] border-b border-[#1E293B]">
<img alt="Local LLM crystal neural processor 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrCmTP_oaHxfbN0xezMU9h-xj3EFgcj6o1EP5F5HRP6fshq7wZhnblr0Tk-g1A5SchIxLkac79yxwGf8vPWkTukScqLBhl8jjdntdnxSepw_vrZmjb1Mky6aLargbBwsPdZIsnzk7qTP7dOzDVg1FuCHzat9OIcLZnfq7x4ur3AUKUZDNK1CP9dF7d0kspShXu55l6t32bdIm3dgnXUyOIXgKhnX3szEwg7Id3fh5ZSVyQd6faTEZisRWA"/>
<div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-[#818CF8]/40 flex items-center justify-center text-[#818CF8] shadow-sm">
<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect height="16" rx="2" width="16" x="4" y="4"></rect><rect height="6" width="6" x="9" y="9"></rect></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<div className="text-[11px] font-bold tracking-[0.12em] text-[#818CF8] uppercase">LOCAL LLM</div>
<h3 className="font-display text-xl font-bold text-[#F8FAFC] mt-1.5">Local AI Intelligence</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">Local LLM processing generates contextual and intelligent responses.</p>
</div>
</div>
<div className="group w-[350px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#34D399]/70 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_16px_40px_rgba(5,150,105,0.22)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#0B1220] border-b border-[#1E293B]">
<img alt="Kokoro TTS acoustic wave emitter 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrAq9ln19Jh6DXjpY6Rel3HQ0y5k0XO5WGeeRIihBzRq_4Os7XxG0-ceojJkoRg3NSomtKb-XvRAgkLx3qbguTS21UIiP8D7rp1pxg_yWKlf_soJCqJATSVtSpJ88Ct78pUi07Aw5FyXCJ8CpP7K2VtVJghs8V1skzTSxfrjjxCD-XlNsPmKbd-wMjnfJWFNalQ_oXyH4AO0o7AmDL9PkQpIAe0Gwmz0ebL62po0DP4OLsOrzmRPizrbiBw"/>
<div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-[#34D399]/40 flex items-center justify-center text-[#34D399] shadow-sm">
<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<div className="text-[11px] font-bold tracking-[0.12em] text-[#34D399] uppercase">KOKORO TTS</div>
<h3 className="font-display text-xl font-bold text-[#F8FAFC] mt-1.5">Natural Voice Synthesis</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">Kokoro TTS converts AI-generated responses into natural-sounding speech.</p>
</div>
</div>
</div>
</div>
</section>
{/* 4. FEATURES PAGE (MacBook Air 1440x900) */}
<section className="min-h-[900px] flex flex-col pt-5 pb-16 bg-[#0B1220] border-t border-[#1E293B] scroll-mt-24" data-section="features" id="features">
<div className="px-6 md:px-10">
<header className="max-w-fit mx-auto rounded-full bg-[#070B14]/90 backdrop-blur-xl border border-[#1E293B] shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
<div className="px-2 py-1.5 flex items-center justify-center">
<nav aria-label="Features Page Navigation" className="hidden lg:flex items-center gap-1 bg-[#0B1220] border border-[#1E293B] rounded-full p-1">
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#home">Home</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#about">About</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#technology">Technology</a>
<a aria-current="page" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0055FD] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(0,85,253,0.45)] whitespace-nowrap" href="#features"><span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]"></span><span>Features</span></a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#workflow">Workflow</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#telemetry">Telemetry</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#contact">Contact</a>
</nav>
</div>
</header>
</div>
<div className="max-w-7xl mx-auto px-6 md:px-10 w-full pt-14">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
<div className="max-w-3xl">
<a className="inline-flex items-center gap-2.5 mb-4 group" href="#home">
<div className="w-9 h-9 rounded-xl bg-white border border-white/20 p-1.5 flex items-center justify-center shadow-[0_2px_12px_rgba(0,85,253,0.28)] group-hover:border-[#0055FD] transition-colors">
<img alt="CYNEXIS Logo" className="w-full h-full object-contain" src="/cynexis-logo.png"/>
</div>
<img alt="CYNEXIS" className="h-[16px] w-auto object-contain brightness-0 invert" src="/cynexis-wordmark.png"/>
</a>
<h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[#F8FAFC]">
              Built for <span className="text-[#3B82F6]">Responsive Voice Control</span>
</h2>
<p className="text-base sm:text-lg text-[#94A3B8] mt-3 max-w-2xl">
              Every capability needed for conversational AI, robotic execution, and low-latency audio streaming.
            </p>
</div>
<div className="flex items-center gap-2.5 shrink-0">
<button aria-label="Scroll features left" className="w-10 h-10 rounded-full bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD] text-[#F8FAFC] hover:text-[#60A5FA] flex items-center justify-center shadow-sm active:scale-95 transition-all" data-scroll-dir="-1" data-scroll-target="features-track" type="button">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"></path></svg>
</button>
<button aria-label="Scroll features right" className="w-10 h-10 rounded-full bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD] text-[#F8FAFC] hover:text-[#60A5FA] flex items-center justify-center shadow-sm active:scale-95 transition-all" data-scroll-dir="1" data-scroll-target="features-track" type="button">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
</button>
</div>
</div>
<div className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar" id="features-track">
<div className="group w-[300px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD]/70 hover:bg-[#152038] transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(0,85,253,0.2)] hover:-translate-y-1 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#070B14] border-b border-[#1E293B]">
<img alt="Voice-based interaction wireless microphone orb 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrDEaeivfTvrzeVJu4zQ2P-fU3092pJFJsGBM-ZlyRfYfTUX72Jg4vahxgqR62azg40Rn4s3sm63MNuNIL65BMK7DadoJ7r6YNzFtZflng0-ELzdxF_Xg1MB9NxKCJsj0s0Mo-LbQNHlk7oQ9FyhU-DA2TUwylw4v3-qgD8VlIVZ9kAys_FZxw3HBzb7c6NajefWQpx4mr7htWA3y7TvW_k-eCJL53E6A2W2VM0QInxMXb2JYGD7mVZIib4ZwVXJ8iOGu1Pit6cotyOG"/>
<div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-[#0055FD]/40 text-[#60A5FA] flex items-center justify-center shadow-sm">
<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<h3 className="font-display text-lg font-bold text-[#F8FAFC]">Voice-Based Interaction</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">Hands-free spoken input for intuitive control without screens.</p>
</div>
</div>
<div className="group w-[300px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD]/70 hover:bg-[#152038] transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(0,85,253,0.2)] hover:-translate-y-1 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#070B14] border-b border-[#1E293B]">
<img alt="Conversational AI glass dialogue spheres 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrAeqm_ixYfBkDPuVd-01GZukqW1RYklxxlftmoiOMAofOpIoIYHEYjoAOK8VxqM-xB4XrfNxLtQzXP5B__7kW31jWMduGhUg8RTjAf5qWtmxPfQaHV_ToJBWSWrAhYRCeQLj9ivlAAVUMX1FfzIXhmL-ctN_GdN_nQGARfmB2ufHbXE87ZYXTiIhtH9tC5O6A5cuu1JVoTC6OHt02tIRA9ydFy3PaQ4x8OphpnE0fMk5ShJHA70APaBSY7-nzljPUBkWyUpR7YYhMw"/>
<div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-[#0055FD]/40 text-[#60A5FA] flex items-center justify-center shadow-sm">
<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<h3 className="font-display text-lg font-bold text-[#F8FAFC]">Conversational AI</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">Multi-turn dialogue powered by local language understanding.</p>
</div>
</div>
<div className="group w-[300px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#818CF8]/70 hover:bg-[#152038] transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(79,70,229,0.2)] hover:-translate-y-1 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#070B14] border-b border-[#1E293B]">
<img alt="Robotic arm responding to acoustic voice commands 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrCXZlNoXQSS1rWDCY1Fst-W8Ydp4MF4TuMy7RgHpzs7pooiWXfnDTR66rNlhkaMdynZAbjbI--Po1qRQfSm5St0WgLlmD60WL79n9jjk-jHwIT3VeQ9llpEZTH3eSDLIk3RSYXevzekuXeiBIblKOBCreCeTbi47FQrflwecrj4Q7CP6Bw8kGolr5D97VQKLF5FatT9KKJb8pTTlD-guEmHhP5f5FVDrkFa2LkFGwyGx36f22htoJULXAPM4W86KwoPiicEECxOfQ"/>
<div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-[#818CF8]/40 text-[#818CF8] flex items-center justify-center shadow-sm">
<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 8V4H8"></path><rect height="12" rx="2" width="16" x="4" y="8"></rect><path d="M2 14h2M20 14h2M15 13v2M9 13v2"></path></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<h3 className="font-display text-lg font-bold text-[#F8FAFC]">Robotic Voice Commands</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">Direct intent mapping to trigger physical or robotic actions directly.</p>
</div>
</div>
<div className="group w-[300px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD]/70 hover:bg-[#152038] transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(0,85,253,0.2)] hover:-translate-y-1 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#070B14] border-b border-[#1E293B]">
<img alt="Multiple voice profile crystal prisms 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrAIZ9kmQGgkCxI8_iGFAr7TGk17ou5oSsQ_DppJ-2cjKZ6wGT1fcqZkidljTWN8OoECVCa_9WJXYRCJlkvDL4oen-OgA6GyWXnrbM5o-skCbJwpux1AJ4_3q-IYSlH3RSqIT_7ps19qrmhVz22uU1Doxqd6VKF-6JdJFYSebHNZIzEOPr8469Y8FVF_qHgMYKOUVlOcBvs0OwQULYJECTMc4ZRk4WhtwZYSFJ04Wx1pn-zzkwyJKCTUC0EutZ9OUXQjKn8dgF4v"/>
<div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-[#0055FD]/40 text-[#60A5FA] flex items-center justify-center shadow-sm">
<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<h3 className="font-display text-lg font-bold text-[#F8FAFC]">Multiple Voice Selection</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">Select from distinct Kokoro TTS voice profiles for any scenario.</p>
</div>
</div>
<div className="group w-[300px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD]/70 hover:bg-[#152038] transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(0,85,253,0.2)] hover:-translate-y-1 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#070B14] border-b border-[#1E293B]">
<img alt="Adjustable speech speed glass tempo dial 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrBLqNEXw0GepqbH3ipwkzax807DhExdCLy4kT6CNc6INavWy89mXWiGcnBZRp6CJGHGBMheoIWwFnLFbNqycBTIiFhd7XRcbIVBQ35m32EBhInJMFYOUXQUc4acDIw3AFaozQT5UUOWt1Ol_p6X8XfGdVzdymnP17VPlqt1sYWbTp2s-Zmjxr_-kCqjbj_wA58TCEnEK1iFtOwjlr5SQ8F1EMpuRkAkaQ9v_D03C010I5uJWPCmwwg5bL0aLvfIaCDhbn22"/>
<div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-[#0055FD]/40 text-[#60A5FA] flex items-center justify-center shadow-sm">
<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="m12 14 4-4"></path><path d="M3.34 19a10 10 0 1 1 17.32 0"></path></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<h3 className="font-display text-lg font-bold text-[#F8FAFC]">Adjustable Speech Speed</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">Fine-tune synthesis pacing for brisk instructions or detailed replies.</p>
</div>
</div>
<div className="group w-[300px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#818CF8]/70 hover:bg-[#152038] transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(79,70,229,0.2)] hover:-translate-y-1 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#070B14] border-b border-[#1E293B]">
<img alt="Real-time audio streaming glass equalizer bars 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrCD_i76terVMSRD20QIv4EDOA33pavrrVmNmO-mnbPa4rW5KLDFU9A-W-Zi2bwDaYckBDFLU1fTZM45dbmy_dCdvcMKOfUdtL-HiTTvH38d1HG60oMl9-B87vK1U7BmrpofGOg3ynLm52GfLUnU_1CPB28rval-IAttrsiC6DUEFFw6LJw2Do3mJiATM9VF62xf4JFUg-MGzPdDlP9RJQfx3A92rPhoWmwanp-4cpot7n7iHuplg0GI2-NTojE5KsycGYyhkGlH"/>
<div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-[#818CF8]/40 text-[#818CF8] flex items-center justify-center shadow-sm">
<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3"></path></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<h3 className="font-display text-lg font-bold text-[#F8FAFC]">Real-Time Audio Streaming</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">Stream-oriented output enables immediate, natural responses.</p>
</div>
</div>
<div className="group w-[300px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#34D399]/70 hover:bg-[#152038] transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(5,150,105,0.2)] hover:-translate-y-1 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#070B14] border-b border-[#1E293B]">
<img alt="Offline speech recognition crystal security shield 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrDBpAYBVowj-JudqwY6D3Z21pKC60sea3kFFZsVGe6471uWi8eLWEr9xqtIH6x3USc3S4hFJs0I3Hv1BiHS9byxIOSomj9i6c1IeuLUFDc8J0l-BFEcgzBDFTTXM0fog2X2wToWnuQaLFjZMS66WTraVEfkOWtJkhuK39_z1eZWfNeGC07NihhUxCIUhz7eDXSAUJqgnKxYEoNoCI9gHIlOGAg3lcdMvNhZJwoMRMf5P4UDiWAO5RSgAQwJdDG2TL1flj8"/>
<div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-[#34D399]/40 text-[#34D399] flex items-center justify-center shadow-sm">
<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<h3 className="font-display text-lg font-bold text-[#F8FAFC]">Offline Speech Recognition</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">Transcribe locally with Faster-Whisper without cloud dependency.</p>
</div>
</div>
<div className="group w-[300px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD]/70 hover:bg-[#152038] transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(0,85,253,0.2)] hover:-translate-y-1 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#070B14] border-b border-[#1E293B]">
<img alt="Pipeline performance monitoring glass pulse prism 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrB03VWEBTIiV21GHcMpf_tkpdPumnfZBFps8tysdVDYWqKOhML6wvRuthbDsfA_AH2WVoWGXFEBkMaiDev-AkZTzUqwV9wFl8HLBoekDY9OfkbnwRMFvaRO5QbpIOW5JFgwedhbRrPsccfyGlYdPrx-u9DJYts7rVumaygd3b3jfXI0AyppNi1HG7G6trCF1TbcO0N7GP3iirlnWQLzuj3uCiNtTiuIv2gPmE6xRyxQplNOZqO3slCBkQR3zgj442Vu4J6r6hNvec5HvEU"/>
<div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-[#0B1220]/90 backdrop-blur-md border border-[#0055FD]/40 text-[#60A5FA] flex items-center justify-center shadow-sm">
<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<h3 className="font-display text-lg font-bold text-[#F8FAFC]">Pipeline Performance Monitoring</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">Track stage-by-stage latency across ASR, LLM, and TTS output.</p>
</div>
</div>
</div>
</div>
</section>
{/* 5. WORKFLOW PAGE (MacBook Air 1440x900) */}
<section className="min-h-[900px] flex flex-col pt-5 pb-16 bg-[#070B14] border-t border-[#1E293B] dot-bg-dark relative overflow-hidden scroll-mt-24" data-section="workflow" id="workflow">
<div className="relative z-10 px-6 md:px-10">
<header className="max-w-fit mx-auto rounded-full bg-[#0B1220]/90 backdrop-blur-xl border border-[#1E293B] shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
<div className="px-2 py-1.5 flex items-center justify-center">
<nav aria-label="Workflow Page Navigation" className="hidden lg:flex items-center gap-1 bg-[#070B14]/80 border border-[#1E293B] rounded-full p-1">
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#home">Home</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#about">About</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#technology">Technology</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#features">Features</a>
<a aria-current="page" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0055FD] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(0,85,253,0.45)] whitespace-nowrap" href="#workflow"><span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]"></span><span>Workflow</span></a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#telemetry">Telemetry</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#contact">Contact</a>
</nav>
</div>
</header>
</div>
<div className="max-w-7xl mx-auto px-6 md:px-10 relative w-full pt-14">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
<div className="max-w-3xl">
<a className="inline-flex items-center gap-2.5 mb-4 group" href="#home">
<div className="w-9 h-9 rounded-xl bg-white border border-white/20 p-1.5 flex items-center justify-center shadow-[0_2px_12px_rgba(0,85,253,0.28)] group-hover:border-[#0055FD] transition-colors">
<img alt="CYNEXIS Logo" className="w-full h-full object-contain" src="/cynexis-logo.png"/>
</div>
<img alt="CYNEXIS" className="h-[16px] w-auto object-contain brightness-0 invert" src="/cynexis-wordmark.png"/>
</a>
<h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[#F8FAFC]">
              From Spoken Word <span className="text-[#3B82F6]">to Intelligent Action</span>
</h2>
<p className="text-base sm:text-lg text-[#94A3B8] mt-3 max-w-2xl">
              Five synchronized pipeline stages process voice input and stream natural audio back in sequence.
            </p>
</div>
<div className="flex items-center gap-2.5 shrink-0">
<button aria-label="Scroll workflow left" className="w-10 h-10 rounded-full bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD] text-[#F8FAFC] hover:text-[#60A5FA] flex items-center justify-center shadow-sm active:scale-95 transition-all" data-scroll-dir="-1" data-scroll-target="workflow-track" type="button">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"></path></svg>
</button>
<button aria-label="Scroll workflow right" className="w-10 h-10 rounded-full bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD] text-[#F8FAFC] hover:text-[#60A5FA] flex items-center justify-center shadow-sm active:scale-95 transition-all" data-scroll-dir="1" data-scroll-target="workflow-track" type="button">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
</button>
</div>
</div>
<div aria-hidden="true" className="hidden lg:block relative">
<svg className="w-full h-8 -mb-4 text-[#3B82F6]/40" fill="none" preserveAspectRatio="none" viewBox="0 0 1200 32">
<path className="circuit-flow" d="M80 16 H1120" stroke="currentColor" strokeWidth="1.5"></path>
</svg>
</div>
<div className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar relative" id="workflow-track">
<div className="group w-[290px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD]/70 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(0,85,253,0.2)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#0B1220] border-b border-[#1E293B]">
<img alt="Voice input desktop microphone 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrDhX0BFdG6B1TzVZHxfinqwnf7dd6c_dP1jMZwLADlT2ebxySolMqPTaqO_eWAVbPM3y2oJqp_j7L-U-J6aEsndYfI0wPdXVKcBv9uo443fIh4UH2_KxydKn10IXR3OYghNUoeraf6kYwTWFsLl7TASO5NpL12NIkZgiaDl6_FDVyi6XSe_xMkmXL48sQxJ_u7aob-a4TJByImMGUUwV8ftELPc7McrSEARXqa2bmz7_n8n2zkftwTOamd53Sn6BFvB5MRH"/>
<span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#0B1220]/90 backdrop-blur-md border border-[#0055FD]/40 font-display text-xs font-bold text-[#60A5FA] shadow-sm">01</span>
<div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#0B1220]/90 backdrop-blur-md border border-[#0055FD]/40 text-[#60A5FA] flex items-center justify-center shadow-sm">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<h3 className="font-display text-base font-bold text-[#F8FAFC]">Voice Input</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">User speaks through a microphone.</p>
</div>
</div>
<div className="group w-[290px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD]/70 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(0,85,253,0.2)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#0B1220] border-b border-[#1E293B]">
<img alt="Faster-Whisper speech recognition 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrDffSxmkhTytidRJT4AbnFPHT0iuNtR4slxvguVGBGfsiLPQpZydbzuiFdyo6F13EzGnatfYFiHz7H25G_L42WCEY6ACbA5jZRqS8IO0iC-pJYphoT29c1oTBmaq8fjlBbq1NrZolsPlVWpEGEGOJimapI36G2hOa0yXVYfgixr3StZH7CYl3bPexV9RFr1bHv8oX-v7PF86PPkXvD5zYM9H9UkeJdYgUnhJQrcKKVZIxWvW1arKOTWkh5PVdU"/>
<span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#0B1220]/90 backdrop-blur-md border border-[#0055FD]/40 font-display text-xs font-bold text-[#60A5FA] shadow-sm">02</span>
<div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#0B1220]/90 backdrop-blur-md border border-[#0055FD]/40 text-[#60A5FA] flex items-center justify-center shadow-sm">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3"></path></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<h3 className="font-display text-base font-bold text-[#F8FAFC]">Speech Recognition</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">Faster-Whisper converts spoken voice into text.</p>
</div>
</div>
<div className="group w-[290px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD]/70 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(0,85,253,0.2)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#0B1220] border-b border-[#1E293B]">
<img alt="Intent processing neural routing 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrCHFowy_YvztlvuZiRenrArJc5gNVdE6VR_TA-2lMBq5CDF2XL4t2YtNbWUdgCDX_E1kEQfm0dYS1UCDHFCQQwv3iz5oQLqD3TNnxc6xj4tG_QwfdhEXuTEH7gogrWDsckoPcRTJif9zyq7pX6pNlTwDmPBatffjBFnwycLeIga9bxEAffRPouhHsXjIVrhRGySzkB-n6eiVkL8fdhSXldq-dH7OBqprjxzHhc091uqnIe3hcmPEQ3jPDgmDUo"/>
<span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#0B1220]/90 backdrop-blur-md border border-[#0055FD]/40 font-display text-xs font-bold text-[#60A5FA] shadow-sm">03</span>
<div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#0B1220]/90 backdrop-blur-md border border-[#0055FD]/40 text-[#60A5FA] flex items-center justify-center shadow-sm">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="18" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><path d="M13 6h3a2 2 0 0 1 2 2v7"></path><line x1="6" x2="6" y1="9" y2="21"></line></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<h3 className="font-display text-base font-bold text-[#F8FAFC]">Intent Processing</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">The intent router identifies the user's request.</p>
</div>
</div>
<div className="group w-[290px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#818CF8]/70 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(79,70,229,0.2)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#0B1220] border-b border-[#1E293B]">
<img alt="Local LLM AI response processor 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrCmTP_oaHxfbN0xezMU9h-xj3EFgcj6o1EP5F5HRP6fshq7wZhnblr0Tk-g1A5SchIxLkac79yxwGf8vPWkTukScqLBhl8jjdntdnxSepw_vrZmjb1Mky6aLargbBwsPdZIsnzk7qTP7dOzDVg1FuCHzat9OIcLZnfq7x4ur3AUKUZDNK1CP9dF7d0kspShXu55l6t32bdIm3dgnXUyOIXgKhnX3szEwg7Id3fh5ZSVyQd6faTEZisRWA"/>
<span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#0B1220]/90 backdrop-blur-md border border-[#818CF8]/40 font-display text-xs font-bold text-[#818CF8] shadow-sm">04</span>
<div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#0B1220]/90 backdrop-blur-md border border-[#818CF8]/40 text-[#818CF8] flex items-center justify-center shadow-sm">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect height="16" rx="2" width="16" x="4" y="4"></rect><rect height="6" width="6" x="9" y="9"></rect></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<h3 className="font-display text-base font-bold text-[#F8FAFC]">AI Response</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">The local LLM generates an intelligent and contextual response.</p>
</div>
</div>
<div className="group w-[290px] shrink-0 snap-start rounded-2xl bg-[#10192D] border border-[#1E293B] hover:border-[#34D399]/70 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_34px_rgba(5,150,105,0.2)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
<div className="relative aspect-[16/9] overflow-hidden bg-[#0B1220] border-b border-[#1E293B]">
<img alt="Kokoro TTS voice output acoustic emitter 3D render" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/ALJJyrAq9ln19Jh6DXjpY6Rel3HQ0y5k0XO5WGeeRIihBzRq_4Os7XxG0-ceojJkoRg3NSomtKb-XvRAgkLx3qbguTS21UIiP8D7rp1pxg_yWKlf_soJCqJATSVtSpJ88Ct78pUi07Aw5FyXCJ8CpP7K2VtVJghs8V1skzTSxfrjjxCD-XlNsPmKbd-wMjnfJWFNalQ_oXyH4AO0o7AmDL9PkQpIAe0Gwmz0ebL62po0DP4OLsOrzmRPizrbiBw"/>
<span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#0B1220]/90 backdrop-blur-md border border-[#34D399]/40 font-display text-xs font-bold text-[#34D399] shadow-sm">05</span>
<div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#0B1220]/90 backdrop-blur-md border border-[#34D399]/40 text-[#34D399] flex items-center justify-center shadow-sm">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
</div>
</div>
<div className="p-6 flex-1 flex flex-col">
<h3 className="font-display text-base font-bold text-[#F8FAFC]">Voice Output</h3>
<p className="text-sm text-[#94A3B8] mt-2 leading-relaxed">Kokoro TTS generates natural-sounding audio.</p>
</div>
</div>
</div>
</div>
</section>
{/* 6. TELEMETRY PAGE (MacBook Air 1440x900) */}
<section className="min-h-[900px] flex flex-col pt-5 pb-16 bg-[#0B1220] border-t border-[#1E293B] scroll-mt-24" data-section="telemetry" id="telemetry">
<div className="px-6 md:px-10">
<header className="max-w-fit mx-auto rounded-full bg-[#070B14]/90 backdrop-blur-xl border border-[#1E293B] shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
<div className="px-2 py-1.5 flex items-center justify-center">
<nav aria-label="Telemetry Page Navigation" className="hidden lg:flex items-center gap-1 bg-[#0B1220] border border-[#1E293B] rounded-full p-1">
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#home">Home</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#about">About</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#technology">Technology</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#features">Features</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#workflow">Workflow</a>
<a aria-current="page" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0055FD] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(0,85,253,0.45)] whitespace-nowrap" href="#telemetry"><span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]"></span><span>Telemetry</span></a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#contact">Contact</a>
</nav>
</div>
</header>
</div>
<div className="max-w-7xl mx-auto px-6 md:px-10 w-full pt-14">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
<div>
<a className="inline-flex items-center gap-2.5 mb-4 group" href="#home">
<div className="w-9 h-9 rounded-xl bg-white border border-white/20 p-1.5 flex items-center justify-center shadow-[0_2px_12px_rgba(0,85,253,0.28)] group-hover:border-[#0055FD] transition-colors">
<img alt="CYNEXIS Logo" className="w-full h-full object-contain" src="/cynexis-logo.png"/>
</div>
<img alt="CYNEXIS" className="h-[16px] w-auto object-contain brightness-0 invert" src="/cynexis-wordmark.png"/>
</a>
<h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[#F8FAFC]">
              Real-Time Pipeline Monitoring
            </h2>
<p className="text-base sm:text-lg text-[#94A3B8] mt-2.5">
              Observe every stage of the voice pipeline from speech capture to audio playback.
            </p>
</div>
<div className="flex items-center gap-2.5 shrink-0">
<button aria-label="Scroll telemetry left" className="w-10 h-10 rounded-full bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD] text-[#F8FAFC] hover:text-[#60A5FA] flex items-center justify-center shadow-sm active:scale-95 transition-all" data-scroll-dir="-1" data-scroll-target="telemetry-track" type="button">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"></path></svg>
</button>
<button aria-label="Scroll telemetry right" className="w-10 h-10 rounded-full bg-[#10192D] border border-[#1E293B] hover:border-[#0055FD] text-[#F8FAFC] hover:text-[#60A5FA] flex items-center justify-center shadow-sm active:scale-95 transition-all" data-scroll-dir="1" data-scroll-target="telemetry-track" type="button">
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
</button>
</div>
</div>
{/* Horizontal Scroll Telemetry KPI Track */}
<div className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar" id="telemetry-track">
<div className="w-[240px] shrink-0 snap-start p-6 rounded-2xl bg-[#10192D] border border-[#1E293B] flex flex-col justify-between">
<div className="flex items-start justify-between gap-2">
<span className="text-xs font-medium text-[#94A3B8] leading-snug">Speech Recognition Latency</span>
<svg className="w-4 h-4 text-[#60A5FA] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
</div>
<div className="mt-6">
<div className="font-display text-3xl font-bold text-[#F8FAFC] tabular-nums">~140 ms</div>
<div className="text-[10px] font-bold tracking-[0.14em] text-[#64748B] uppercase mt-1.5">ILLUSTRATIVE</div>
</div>
</div>
<div className="w-[240px] shrink-0 snap-start p-6 rounded-2xl bg-[#10192D] border border-[#1E293B] flex flex-col justify-between">
<div className="flex items-start justify-between gap-2">
<span className="text-xs font-medium text-[#94A3B8] leading-snug">LLM First Token Time</span>
<svg className="w-4 h-4 text-[#60A5FA] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
</div>
<div className="mt-6">
<div className="font-display text-3xl font-bold text-[#F8FAFC] tabular-nums">~180 ms</div>
<div className="text-[10px] font-bold tracking-[0.14em] text-[#64748B] uppercase mt-1.5">ILLUSTRATIVE</div>
</div>
</div>
<div className="w-[240px] shrink-0 snap-start p-6 rounded-2xl bg-[#10192D] border border-[#1E293B] flex flex-col justify-between">
<div className="flex items-start justify-between gap-2">
<span className="text-xs font-medium text-[#94A3B8] leading-snug">TTS Generation Time</span>
<svg className="w-4 h-4 text-[#818CF8] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
</div>
<div className="mt-6">
<div className="font-display text-3xl font-bold text-[#F8FAFC] tabular-nums">~95 ms</div>
<div className="text-[10px] font-bold tracking-[0.14em] text-[#64748B] uppercase mt-1.5">ILLUSTRATIVE</div>
</div>
</div>
<div className="w-[240px] shrink-0 snap-start p-6 rounded-2xl bg-[#10192D] border border-[#1E293B] flex flex-col justify-between">
<div className="flex items-start justify-between gap-2">
<span className="text-xs font-medium text-[#94A3B8] leading-snug">Time to First Audio</span>
<svg className="w-4 h-4 text-[#60A5FA] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
</div>
<div className="mt-6">
<div className="font-display text-3xl font-bold text-[#3B82F6] tabular-nums">~415 ms</div>
<div className="text-[10px] font-bold tracking-[0.14em] text-[#64748B] uppercase mt-1.5">ILLUSTRATIVE</div>
</div>
</div>
<div className="w-[240px] shrink-0 snap-start p-6 rounded-2xl bg-[#10192D] border border-[#1E293B] flex flex-col justify-between">
<div className="flex items-start justify-between gap-2">
<span className="text-xs font-medium text-[#94A3B8] leading-snug">Audio Streaming Status</span>
<span className="w-2.5 h-2.5 rounded-full bg-[#34D399] mt-0.5 shrink-0"></span>
</div>
<div className="mt-6">
<div className="font-display text-2xl font-bold text-[#34D399]">Streaming</div>
<div className="text-[10px] font-bold tracking-[0.14em] text-[#64748B] uppercase mt-2">ILLUSTRATIVE</div>
</div>
</div>
</div>
<div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
<div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-[#10192D] border border-[#1E293B] flex flex-col justify-between">
<div className="flex items-center justify-between gap-4 mb-5">
<div>
<h3 className="font-display text-lg font-bold text-[#F8FAFC]">Stage-by-Stage Latency Breakdown</h3>
<p className="text-xs text-[#94A3B8] mt-1">End-to-end local voice turn timing from microphone capture to first audio frame.</p>
</div>
<span className="px-2.5 py-1 rounded-lg bg-[#0055FD]/20 border border-[#0055FD]/40 text-[11px] font-bold text-[#60A5FA] uppercase tracking-wider shrink-0">415 ms Total</span>
</div>
<div className="space-y-4">
<div>
<div className="flex items-center justify-between text-xs mb-1.5">
<span className="font-semibold text-[#F8FAFC]">01 · Faster-Whisper ASR <span className="font-normal text-[#64748B]">(VAD + local transcription)</span></span>
<span className="font-display font-bold text-[#60A5FA] tabular-nums">~140 ms</span>
</div>
<div className="h-2 rounded-full bg-[#070B14] overflow-hidden"><div className="h-full rounded-full bg-[#0055FD]" style={{'width': '34%'}}></div></div>
</div>
<div>
<div className="flex items-center justify-between text-xs mb-1.5">
<span className="font-semibold text-[#F8FAFC]">02 · Intent Routing Engine <span className="font-normal text-[#64748B]">(Command vs. dialogue)</span></span>
<span className="font-display font-bold text-[#60A5FA] tabular-nums">~18 ms</span>
</div>
<div className="h-2 rounded-full bg-[#070B14] overflow-hidden"><div className="h-full rounded-full bg-[#3B82F6]" style={{'width': '10%'}}></div></div>
</div>
<div>
<div className="flex items-center justify-between text-xs mb-1.5">
<span className="font-semibold text-[#F8FAFC]">03 · Local LLM Inference <span className="font-normal text-[#64748B]">(First token generation)</span></span>
<span className="font-display font-bold text-[#818CF8] tabular-nums">~180 ms</span>
</div>
<div className="h-2 rounded-full bg-[#070B14] overflow-hidden"><div className="h-full rounded-full bg-[#818CF8]" style={{'width': '44%'}}></div></div>
</div>
<div>
<div className="flex items-center justify-between text-xs mb-1.5">
<span className="font-semibold text-[#F8FAFC]">04 · Kokoro TTS Synthesis <span className="font-normal text-[#64748B]">(24 kHz PCM stream)</span></span>
<span className="font-display font-bold text-[#34D399] tabular-nums">~95 ms</span>
</div>
<div className="h-2 rounded-full bg-[#070B14] overflow-hidden"><div className="h-full rounded-full bg-[#34D399]" style={{'width': '24%'}}></div></div>
</div>
</div>
</div>
<div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-[#10192D] border border-[#1E293B] flex flex-col justify-between">
<div className="flex items-center justify-between gap-4 mb-5">
<div>
<h3 className="font-display text-lg font-bold text-[#F8FAFC]">Runtime Diagnostics</h3>
<p className="text-xs text-[#94A3B8] mt-1">Local execution health and hardware bridge status.</p>
</div>
<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#059669]/20 border border-[#34D399]/30 text-[11px] font-bold text-[#34D399] uppercase tracking-wider shrink-0">
<span className="w-1.5 h-1.5 rounded-full bg-[#34D399]"></span>Healthy
              </span>
</div>
<div className="grid grid-cols-1 gap-3">
<div className="p-3.5 rounded-xl bg-[#070B14] border border-[#1E293B] flex items-center justify-between gap-3">
<span className="text-xs font-medium text-[#94A3B8]">Execution Mode</span>
<span className="text-xs font-bold text-[#F8FAFC]">100% Offline Local</span>
</div>
<div className="p-3.5 rounded-xl bg-[#070B14] border border-[#1E293B] flex items-center justify-between gap-3">
<span className="text-xs font-medium text-[#94A3B8]">Audio Stream Format</span>
<span className="text-xs font-bold text-[#F8FAFC]">24 kHz PCM · 20 ms</span>
</div>
<div className="p-3.5 rounded-xl bg-[#070B14] border border-[#1E293B] flex items-center justify-between gap-3">
<span className="text-xs font-medium text-[#94A3B8]">Robotic Command Bridge</span>
<span className="text-xs font-bold text-[#60A5FA]">Serial / UART Ready</span>
</div>
<div className="p-3.5 rounded-xl bg-[#070B14] border border-[#1E293B] flex items-center justify-between gap-3">
<span className="text-xs font-medium text-[#94A3B8]">Intent Accuracy</span>
<span className="text-xs font-bold text-[#34D399]">99.4% Matched</span>
</div>
</div>
</div>
</div>
</div>
</section>
{/* 7. CONTACT PAGE — INQUIRY CONTAINER ONLY (MacBook Air 1440x900) */}
<section className="min-h-[900px] flex flex-col pt-5 pb-16 bg-[#070B14] border-t border-[#1E293B] scroll-mt-24" data-section="contact" id="contact">
<div className="px-6 md:px-10">
<header className="max-w-fit mx-auto rounded-full bg-[#0B1220]/90 backdrop-blur-xl border border-[#1E293B] shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
<div className="px-2 py-1.5 flex items-center justify-center">
<nav aria-label="Contact Page Navigation" className="hidden lg:flex items-center gap-1 bg-[#070B14]/80 border border-[#1E293B] rounded-full p-1">
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#home">Home</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#about">About</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#technology">Technology</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#features">Features</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#workflow">Workflow</a>
<a className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#94A3B8] hover:text-white hover:bg-[#10192D] transition-all whitespace-nowrap" href="#telemetry">Telemetry</a>
<a aria-current="page" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0055FD] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(0,85,253,0.45)] whitespace-nowrap" href="#contact"><span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]"></span><span>Contact</span></a>
</nav>
</div>
</header>
</div>
<div className="max-w-3xl mx-auto px-6 md:px-10 w-full pt-14">
<div className="text-center mb-10">
<a className="inline-flex items-center gap-2.5 mb-4 group" href="#home">
<div className="w-9 h-9 rounded-xl bg-white border border-white/20 p-1.5 flex items-center justify-center shadow-[0_2px_12px_rgba(0,85,253,0.28)] group-hover:border-[#0055FD] transition-colors">
<img alt="CYNEXIS Logo" className="w-full h-full object-contain" src="/cynexis-logo.png"/>
</div>
<img alt="CYNEXIS" className="h-[16px] w-auto object-contain brightness-0 invert" src="/cynexis-wordmark.png"/>
</a>
<h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-[#F8FAFC]">
            Send an <span className="text-[#3B82F6]">Inquiry</span>
</h2>
</div>
<form className="p-7 sm:p-10 rounded-3xl bg-[#0B1220] border border-[#1E293B] shadow-[0_20px_56px_rgba(0,0,0,0.45)] space-y-5" id="cynexis-contact-form" onSubmit={handleSubmit}>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
<div>
<label className="block text-xs font-bold tracking-wide text-[#F8FAFC] uppercase mb-2" htmlFor="contact-name">Full Name</label>
<input className="w-full rounded-xl border border-[#1E293B] bg-[#10192D] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#0055FD] focus:bg-[#0B1220] focus:ring-2 focus:ring-[#0055FD]/25 outline-none transition-all" id="contact-name" placeholder="Alex Rivera" required type="text"/>
</div>
<div>
<label className="block text-xs font-bold tracking-wide text-[#F8FAFC] uppercase mb-2" htmlFor="contact-email">Work or Academic Email</label>
<input className="w-full rounded-xl border border-[#1E293B] bg-[#10192D] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#0055FD] focus:bg-[#0B1220] focus:ring-2 focus:ring-[#0055FD]/25 outline-none transition-all" id="contact-email" placeholder="alex@roboticslab.org" required type="email"/>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
<div>
<label className="block text-xs font-bold tracking-wide text-[#F8FAFC] uppercase mb-2" htmlFor="contact-org">Organization / Team</label>
<input className="w-full rounded-xl border border-[#1E293B] bg-[#10192D] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#0055FD] focus:bg-[#0B1220] focus:ring-2 focus:ring-[#0055FD]/25 outline-none transition-all" id="contact-org" placeholder="Autonomous Systems Lab" type="text"/>
</div>
<div>
<label className="block text-xs font-bold tracking-wide text-[#F8FAFC] uppercase mb-2" htmlFor="contact-topic">Inquiry Topic</label>
<select className="w-full rounded-xl border border-[#1E293B] bg-[#10192D] px-4 py-3 text-sm text-[#F8FAFC] focus:border-[#0055FD] focus:bg-[#0B1220] focus:ring-2 focus:ring-[#0055FD]/25 outline-none transition-all" id="contact-topic">
<option value="voice-pipeline">Voice Intelligence Pipeline (ASR / LLM / TTS)</option>
<option value="robotics">Robotic Arm &amp; Hardware Integration</option>
<option value="research">Research &amp; Academic Collaboration</option>
<option value="demo">Live Architecture Walkthrough</option>
</select>
</div>
</div>
<div>
<label className="block text-xs font-bold tracking-wide text-[#F8FAFC] uppercase mb-2" htmlFor="contact-message">Project Details &amp; Requirements</label>
<textarea className="w-full rounded-xl border border-[#1E293B] bg-[#10192D] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#0055FD] focus:bg-[#0B1220] focus:ring-2 focus:ring-[#0055FD]/25 outline-none transition-all resize-none" id="contact-message" placeholder="Tell us about your voice control use case, target hardware, or latency goals..." required rows={4}></textarea>
</div>
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
<p className="text-xs text-[#94A3B8]">All inquiries are reviewed directly by the CYNEXIS engineering team.</p>
<button className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#0055FD] hover:bg-[#1A68FF] text-white text-sm font-semibold shadow-[0_8px_28px_rgba(0,85,253,0.45)] active:scale-95 transition-all whitespace-nowrap" type="submit">
<span>Send Inquiry</span>
<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
</button>
</div>
<div className={`${isSubmitted ? "block" : "hidden"} rounded-xl bg-[#059669]/20 border border-[#34D399]/30 px-4 py-3 text-sm font-medium text-[#34D399]`} id="contact-success">
            Thank you! Your CYNEXIS inquiry has been recorded. We will respond within 24 hours.
          </div>
</form>
</div>
</section>
</main>
{/* FOOTER */}
<footer className="bg-[#0B1220] border-t border-[#1E293B]">
<div className="max-w-7xl mx-auto px-6 md:px-10 py-14">
<div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#1E293B]">
<div className="md:col-span-5 space-y-3">
<a className="inline-flex items-center gap-2.5" href="#home">
<span className="w-8 h-8 rounded-lg bg-white border border-white/20 p-1 flex items-center justify-center shadow-sm">
<img alt="CYNEXIS Logo" className="w-full h-full object-contain" src="/cynexis-logo.png"/>
</span>
<img alt="CYNEXIS" className="h-[15px] w-auto object-contain brightness-0 invert" src="/cynexis-wordmark.png"/>
</a>
<p className="text-sm text-[#94A3B8] leading-relaxed max-w-sm">
            AI-Powered Voice Intelligence System combining speech recognition, intent routing, local language models, and natural voice synthesis.
          </p>
</div>
<div className="md:col-span-3 space-y-3">
<div className="text-xs font-bold tracking-[0.12em] text-[#F8FAFC] uppercase">Quick Navigation</div>
<nav aria-label="Footer Quick Navigation" className="flex flex-col gap-2 text-sm text-[#94A3B8]">
<a className="hover:text-[#60A5FA] transition-colors" href="#home">Home</a>
<a className="hover:text-[#60A5FA] transition-colors" href="#about">About</a>
<a className="hover:text-[#60A5FA] transition-colors" href="#technology">Technology</a>
<a className="hover:text-[#60A5FA] transition-colors" href="#features">Features</a>
<a className="hover:text-[#60A5FA] transition-colors" href="#workflow">Workflow</a>
<a className="hover:text-[#60A5FA] transition-colors" href="#telemetry">Telemetry</a>
<a className="hover:text-[#60A5FA] transition-colors" href="#contact">Contact</a>
</nav>
</div>
<div className="md:col-span-4 space-y-3">
<div className="text-xs font-bold tracking-[0.12em] text-[#F8FAFC] uppercase">Technology Highlights</div>
<ul className="space-y-2 text-sm text-[#94A3B8]">
<li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]"></span>Faster-Whisper Speech Recognition</li>
<li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]"></span>Intent Routing Engine</li>
<li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#818CF8]"></span>Local LLM Intelligence</li>
<li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#34D399]"></span>Kokoro TTS Voice Synthesis</li>
</ul>
</div>
</div>
<div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
<p>© 2026 CYNEXIS. All rights reserved.</p>
<p className="font-semibold tracking-[0.12em] uppercase">AI-POWERED VOICE INTELLIGENCE SYSTEM</p>
</div>
</div>
</footer>
    </>
  );
}
