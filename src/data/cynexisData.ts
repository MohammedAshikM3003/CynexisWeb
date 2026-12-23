export type SectionId =
  | "home"
  | "about"
  | "technology"
  | "features"
  | "workflow"
  | "telemetry"
  | "contact";

export type AccentTone = "blue" | "indigo" | "emerald";

export type IconName =
  | "mic"
  | "orbit"
  | "shield"
  | "route"
  | "cpu"
  | "speaker"
  | "chat"
  | "bot"
  | "users"
  | "gauge"
  | "waveform"
  | "activity"
  | "clock"
  | "zap";

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface CapabilityCard {
  title: string;
  description: string;
  icon: IconName;
  tone: AccentTone;
}

export interface EngineModule {
  badge: string;
  title: string;
  description: string;
  tone: AccentTone;
  icon: IconName;
  imageSrc: string;
  imageAlt: string;
}

export interface FeatureCard {
  title: string;
  description: string;
  tone: AccentTone;
  icon: IconName;
  imageSrc: string;
  imageAlt: string;
}

export interface WorkflowStage {
  step: string;
  title: string;
  description: string;
  tone: AccentTone;
  icon: IconName;
  imageSrc: string;
  imageAlt: string;
}

export interface TelemetryKpi {
  label: string;
  value: string;
  subtitle: string;
  icon?: IconName;
  tone: AccentTone;
  valueColorClass: string;
  statusDot?: boolean;
  compactValue?: boolean;
}

export interface LatencyStage {
  title: string;
  detail: string;
  latency: string;
  percentWidth: number;
  tone: AccentTone;
}

export interface RuntimeDiagnostic {
  label: string;
  value: string;
  valueClass: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "technology", label: "Technology" },
  { id: "features", label: "Features" },
  { id: "workflow", label: "Workflow" },
  { id: "telemetry", label: "Telemetry" },
  { id: "contact", label: "Contact" },
];

export const HERO_MEDIA = {
  src: "/images/image_1.png",
  alt: "CYNEXIS local neural voice pipeline acoustic core",
  width: 1200,
  height: 896,
};

export const ABOUT_MEDIA = {
  src: "/images/image_2.png",
  alt: "CYNEXIS — Intelligent Systems. Limitless Future.",
  width: 1572,
  height: 1001,
};

export const ABOUT_CAPABILITIES: CapabilityCard[] = [
  {
    title: "Natural Speech Input",
    description: "Low-latency local capture without cloud round-trips.",
    icon: "mic",
    tone: "blue",
  },
  {
    title: "Dynamic Intent Routing",
    description: "Routes spoken intent between replies and robotics.",
    icon: "orbit",
    tone: "indigo",
  },
  {
    title: "100% Offline Privacy",
    description: "All speech, LLM, and TTS runs locally on-device.",
    icon: "shield",
    tone: "emerald",
  },
];

export const ENGINE_MODULES: EngineModule[] = [
  {
    badge: "WHISPER ENGINE",
    title: "Speech Recognition",
    description:
      "Faster-Whisper converts spoken input into text for intelligent processing.",
    tone: "blue",
    icon: "mic",
    imageSrc: "/images/image_3.png",
    imageAlt: "Faster-Whisper speech recognition 3D acoustic core",
  },
  {
    badge: "INTENT ROUTER",
    title: "Intent Recognition",
    description:
      "An intelligent routing system identifies user intent and determines the appropriate response or action.",
    tone: "blue",
    icon: "route",
    imageSrc: "/images/image_4.png",
    imageAlt: "Intent routing neural pathways 3D render",
  },
  {
    badge: "LOCAL LLM",
    title: "Local AI Intelligence",
    description:
      "Local LLM processing generates contextual and intelligent responses.",
    tone: "indigo",
    icon: "cpu",
    imageSrc: "/images/image_5.png",
    imageAlt: "Local LLM crystal neural processor 3D render",
  },
  {
    badge: "KOKORO TTS",
    title: "Natural Voice Synthesis",
    description:
      "Kokoro TTS converts AI-generated responses into natural-sounding speech.",
    tone: "emerald",
    icon: "speaker",
    imageSrc: "/images/image_6.png",
    imageAlt: "Kokoro TTS acoustic wave emitter 3D render",
  },
];

export const FEATURE_CARDS: FeatureCard[] = [
  {
    title: "Voice-Based Interaction",
    description:
      "Hands-free spoken input for intuitive control without screens.",
    tone: "blue",
    icon: "mic",
    imageSrc: "/images/image_7.png",
    imageAlt: "Voice-based interaction wireless microphone orb 3D render",
  },
  {
    title: "Conversational AI",
    description:
      "Multi-turn dialogue powered by local language understanding.",
    tone: "blue",
    icon: "chat",
    imageSrc: "/images/image_8.png",
    imageAlt: "Conversational AI glass dialogue spheres 3D render",
  },
  {
    title: "Robotic Voice Commands",
    description:
      "Direct intent mapping to trigger physical or robotic actions directly.",
    tone: "indigo",
    icon: "bot",
    imageSrc: "/images/image_9.png",
    imageAlt: "Robotic arm responding to acoustic voice commands 3D render",
  },
  {
    title: "Multiple Voice Selection",
    description:
      "Select from distinct Kokoro TTS voice profiles for any scenario.",
    tone: "blue",
    icon: "users",
    imageSrc: "/images/image_10.png",
    imageAlt: "Multiple voice profile crystal prisms 3D render",
  },
  {
    title: "Adjustable Speech Speed",
    description:
      "Fine-tune synthesis pacing for brisk instructions or detailed replies.",
    tone: "blue",
    icon: "gauge",
    imageSrc: "/images/image_11.png",
    imageAlt: "Adjustable speech speed glass tempo dial 3D render",
  },
  {
    title: "Real-Time Audio Streaming",
    description:
      "Stream-oriented output enables immediate, natural responses.",
    tone: "indigo",
    icon: "waveform",
    imageSrc: "/images/image_12.png",
    imageAlt: "Real-time audio streaming glass equalizer bars 3D render",
  },
  {
    title: "Offline Speech Recognition",
    description:
      "Transcribe locally with Faster-Whisper without cloud dependency.",
    tone: "emerald",
    icon: "shield",
    imageSrc: "/images/image_13.png",
    imageAlt: "Offline speech recognition crystal security shield 3D render",
  },
  {
    title: "Pipeline Performance Monitoring",
    description:
      "Track stage-by-stage latency across ASR, LLM, and TTS output.",
    tone: "blue",
    icon: "activity",
    imageSrc: "/images/image_14.png",
    imageAlt: "Pipeline performance monitoring glass pulse prism 3D render",
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: "01",
    title: "Voice Input",
    description: "User speaks through a microphone.",
    tone: "blue",
    icon: "mic",
    imageSrc: "/images/image_15.png",
    imageAlt: "Voice input desktop microphone 3D render",
  },
  {
    step: "02",
    title: "Speech Recognition",
    description: "Faster-Whisper converts spoken voice into text.",
    tone: "blue",
    icon: "waveform",
    imageSrc: "/images/image_3.png",
    imageAlt: "Faster-Whisper speech recognition 3D render",
  },
  {
    step: "03",
    title: "Intent Processing",
    description: "The intent router identifies the user's request.",
    tone: "blue",
    icon: "route",
    imageSrc: "/images/image_4.png",
    imageAlt: "Intent processing neural routing 3D render",
  },
  {
    step: "04",
    title: "AI Response",
    description:
      "The local LLM generates an intelligent and contextual response.",
    tone: "indigo",
    icon: "cpu",
    imageSrc: "/images/image_5.png",
    imageAlt: "Local LLM AI response processor 3D render",
  },
  {
    step: "05",
    title: "Voice Output",
    description: "Kokoro TTS generates natural-sounding audio.",
    tone: "emerald",
    icon: "speaker",
    imageSrc: "/images/image_6.png",
    imageAlt: "Kokoro TTS voice output acoustic emitter 3D render",
  },
];

export const TELEMETRY_KPIS: TelemetryKpi[] = [
  {
    label: "Speech Recognition Latency",
    value: "~140 ms",
    subtitle: "ILLUSTRATIVE",
    icon: "activity",
    tone: "blue",
    valueColorClass: "text-[#0F172A]",
  },
  {
    label: "LLM First Token Time",
    value: "~180 ms",
    subtitle: "ILLUSTRATIVE",
    icon: "clock",
    tone: "blue",
    valueColorClass: "text-[#0F172A]",
  },
  {
    label: "TTS Generation Time",
    value: "~95 ms",
    subtitle: "ILLUSTRATIVE",
    icon: "speaker",
    tone: "indigo",
    valueColorClass: "text-[#0F172A]",
  },
  {
    label: "Time to First Audio",
    value: "~415 ms",
    subtitle: "ILLUSTRATIVE",
    icon: "zap",
    tone: "blue",
    valueColorClass: "text-[#0055FD]",
  },
  {
    label: "Audio Streaming Status",
    value: "Streaming",
    subtitle: "ILLUSTRATIVE",
    tone: "emerald",
    valueColorClass: "text-[#059669]",
    statusDot: true,
    compactValue: true,
  },
];

export const LATENCY_BREAKDOWN: LatencyStage[] = [
  {
    title: "01 · Faster-Whisper ASR",
    detail: "(VAD + local transcription)",
    latency: "~140 ms",
    percentWidth: 34,
    tone: "blue",
  },
  {
    title: "02 · Intent Routing Engine",
    detail: "(Command vs. dialogue)",
    latency: "~18 ms",
    percentWidth: 10,
    tone: "blue",
  },
  {
    title: "03 · Local LLM Inference",
    detail: "(First token generation)",
    latency: "~180 ms",
    percentWidth: 44,
    tone: "indigo",
  },
  {
    title: "04 · Kokoro TTS Synthesis",
    detail: "(24 kHz PCM stream)",
    latency: "~95 ms",
    percentWidth: 24,
    tone: "emerald",
  },
];

export const RUNTIME_DIAGNOSTICS: RuntimeDiagnostic[] = [
  {
    label: "Execution Mode",
    value: "100% Offline Local",
    valueClass: "text-[#0F172A]",
  },
  {
    label: "Audio Stream Format",
    value: "24 kHz PCM · 20 ms",
    valueClass: "text-[#0F172A]",
  },
  {
    label: "Robotic Command Bridge",
    value: "Serial / UART Ready",
    valueClass: "text-[#0055FD]",
  },
  {
    label: "Intent Accuracy",
    value: "99.4% Matched",
    valueClass: "text-[#059669]",
  },
];

export const INQUIRY_TOPICS = [
  {
    value: "voice-pipeline",
    label: "Voice Intelligence Pipeline (ASR / LLM / TTS)",
  },
  {
    value: "robotics",
    label: "Robotic Arm & Hardware Integration",
  },
  {
    value: "research",
    label: "Research & Academic Collaboration",
  },
  {
    value: "demo",
    label: "Live Architecture Walkthrough",
  },
];

export const TECHNOLOGY_HIGHLIGHTS = [
  { label: "Faster-Whisper Speech Recognition", dotClass: "bg-[#0055FD]" },
  { label: "Intent Routing Engine", dotClass: "bg-[#0055FD]" },
  { label: "Local LLM Intelligence", dotClass: "bg-[#4F46E5]" },
  { label: "Kokoro TTS Voice Synthesis", dotClass: "bg-[#059669]" },
];
