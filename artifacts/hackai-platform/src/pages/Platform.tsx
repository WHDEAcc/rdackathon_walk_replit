import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import type { Language } from "@/i18n";
import {
  ArrowRight, Zap, Github, Twitter, Linkedin, Star,
  Lightbulb, ArrowUpRight, Minus, Calendar, MapPin
} from "lucide-react";
import { TextFormation } from "@/components/TextFormation";
import { WaveMesh } from "@/components/WaveMesh";
import { InteractiveConstellations } from "@/components/InteractiveConstellations";
import { OrbitalRings } from "@/components/OrbitalRings";
import { ParticleNetwork } from "@/components/ParticleNetwork";
import { ProjectDetailModal, type ProjectDetail } from "@/components/ProjectDetailModal";

const FONT = "'Space Grotesk', sans-serif";

const LANGS: { code: Language; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "zh-CN", label: "简体" },
  { code: "zh-TW", label: "繁體" },
];

const PROJECTS_STATIC: Array<{
  id: number;
  stars: number;
  github: string;
  prize: string;
  teamSize: number;
  buildTime: string;
  stack: { frontend: string[]; backend: string[]; ai: string[]; infra: string[] };
  metrics: { label: string; value: string }[];
}> = [
  {
    id: 1, stars: 2840, github: "https://github.com/MIC-DKFZ/nnUNet", prize: "$20k",
    teamSize: 4, buildTime: "36 hours",
    stack: {
      frontend: ["React", "Tailwind CSS", "Vite", "Chart.js"],
      backend: ["Python", "FastAPI", "SQLite"],
      ai: ["PyTorch", "nnU-Net", "ONNX Runtime", "INT8 Quantization", "TorchVision"],
      infra: ["Raspberry Pi 4", "Docker", "Balena OS"],
    },
    metrics: [
      { label: "Accuracy", value: "99.4%" },
      { label: "Inference", value: "0.3s" },
      { label: "Device Cost", value: "$60" },
      { label: "Model Size", value: "45MB" },
    ],
  },
  {
    id: 2, stars: 1920, github: "https://github.com/google/earthengine-api", prize: "€15k",
    teamSize: 3, buildTime: "48 hours",
    stack: {
      frontend: ["React", "Mapbox GL JS", "D3.js", "React Native"],
      backend: ["Node.js", "Express", "PostgreSQL", "PostGIS"],
      ai: ["TensorFlow", "Google Earth Engine", "Temporal CNN", "NDVI Analysis", "Sentinel-2 API"],
      infra: ["Google Cloud Run", "Firebase", "Cloud Functions", "BigQuery"],
    },
    metrics: [
      { label: "Detection", value: "11 days faster" },
      { label: "Resolution", value: "10m" },
      { label: "Precision", value: "89%" },
      { label: "Coverage", value: "Global" },
    ],
  },
  {
    id: 3, stars: 3150, github: "https://github.com/google-ai-edge/mediapipe", prize: "$25k",
    teamSize: 5, buildTime: "36 hours",
    stack: {
      frontend: ["React", "TypeScript", "Tailwind CSS", "WebRTC", "WebSpeech API"],
      backend: ["Cloudflare Workers", "OpenAI API"],
      ai: ["MediaPipe Hands", "MediaPipe Pose", "LSTM (TensorFlow.js)", "GPT-4o-mini", "WebAssembly"],
      infra: ["Cloudflare Pages", "Cloudflare Workers AI"],
    },
    metrics: [
      { label: "Latency", value: "800ms" },
      { label: "Vocabulary", value: "200 signs" },
      { label: "Accuracy", value: "94.2%" },
      { label: "Client-side", value: "100%" },
    ],
  },
  {
    id: 4, stars: 4200, github: "https://github.com/tree-sitter/tree-sitter", prize: "$50k",
    teamSize: 3, buildTime: "48 hours",
    stack: {
      frontend: ["React", "Next.js", "Tailwind CSS", "Radix UI"],
      backend: ["Rust", "tree-sitter", "Axum", "PostgreSQL", "Redis"],
      ai: ["Claude 3.5 Sonnet", "tree-sitter grammars", "Custom AST analyzers"],
      infra: ["Fly.io", "GitHub App", "Webhooks", "Upstash Redis"],
    },
    metrics: [
      { label: "Parse Speed", value: "12ms" },
      { label: "Issues Found", value: "34/50 PRs" },
      { label: "Languages", value: "12" },
      { label: "False Positive", value: "8%" },
    ],
  },
  {
    id: 5, stars: 980, github: "https://github.com/ultralytics/ultralytics", prize: "$30k",
    teamSize: 4, buildTime: "72 hours",
    stack: {
      frontend: ["React", "Leaflet", "Recharts", "Tailwind CSS"],
      backend: ["Python", "FastAPI", "Celery", "PostgreSQL", "PostGIS"],
      ai: ["YOLOv8-seg", "Ultralytics", "OpenCV", "GDAL", "NDVI/NDRE Analysis"],
      infra: ["AWS EC2 (GPU)", "S3", "OpenDroneMap", "DJI SDK"],
    },
    metrics: [
      { label: "Pesticide", value: "-40%" },
      { label: "Early Detection", value: "7–14 days" },
      { label: "Resolution", value: "5cm/px" },
      { label: "Crop Loss", value: "0%" },
    ],
  },
  {
    id: 6, stars: 1340, github: "https://github.com/neo4j/neo4j", prize: "$40k",
    teamSize: 5, buildTime: "48 hours",
    stack: {
      frontend: ["React", "Mapbox GL JS", "Socket.IO", "Framer Motion"],
      backend: ["Python", "FastAPI", "Neo4j", "Redis Streams"],
      ai: ["Graph Neural Networks (PyG)", "BERT (fine-tuned)", "Twitter API v2", "Spacy NER", "Dijkstra (modified)"],
      infra: ["AWS ECS", "Neo4j AuraDB", "ElastiCache", "CloudFront"],
    },
    metrics: [
      { label: "Evacuation Time", value: "-34%" },
      { label: "Route Updates", value: "60s" },
      { label: "Hazard Detection", value: "15min ahead" },
      { label: "Road Segments", value: "50k" },
    ],
  },
  {
    id: 7, stars: 0, github: "#", prize: "¥200k",
    teamSize: 4, buildTime: "48 hours",
    stack: {
      frontend: ["Color LCD UI", "Chord Diagram Renderer"],
      backend: ["Embedded Firmware (MCU)"],
      ai: ["Gesture Recognition ML", "Capacitive String Sensing"],
      infra: ["Custom PCB", "Nintendo Switch Joystick", "Real Guitar Strings"],
    },
    metrics: [
      { label: "Prize", value: "¥200,000" },
      { label: "Build Time", value: "48 hours" },
      { label: "Lead Dev Age", value: "22 yrs old" },
    ],
  },
  {
    id: 8, stars: 0, github: "#", prize: "¥50k",
    teamSize: 2, buildTime: "48 hours",
    stack: {
      frontend: [],
      backend: ["Embedded C / Python"],
      ai: ["EEG Signal Processing", "EMG Classification Model"],
      infra: ["EEG Headband", "EMG Electrodes", "Motorized Wheelchair"],
    },
    metrics: [
      { label: "Control Actions", value: "3 (forward / turn / stop)" },
      { label: "Signal Sources", value: "EEG + EMG" },
      { label: "Team Size", value: "2 people" },
    ],
  },
  {
    id: 9, stars: 0, github: "#", prize: "¥50k",
    teamSize: 4, buildTime: "48 hours",
    stack: {
      frontend: ["Mobile Swipe Feed (TikTok-style)"],
      backend: ["Face Detection Pipeline", "Image Processing"],
      ai: ["Generative Diffusion Model", "Face Alignment", "Swipe Recommendation Layer"],
      infra: [],
    },
    metrics: [
      { label: "UX Model", value: "Infinite swipe feed" },
      { label: "Personalization", value: "Learns from swipes" },
      { label: "Output", value: "Style on your own face" },
    ],
  },
  {
    id: 10, stars: 0, github: "#", prize: "¥30k",
    teamSize: 3, buildTime: "48 hours",
    stack: {
      frontend: ["Adaptive Overlay UI"],
      backend: ["Intent Inference Engine"],
      ai: ["Intent Recognition Model", "Context Prediction Layer"],
      infra: [],
    },
    metrics: [
      { label: "Paradigm", value: "Features find users" },
      { label: "Integration", value: "Works on existing apps" },
    ],
  },
  {
    id: 11, stars: 0, github: "#", prize: "¥20k",
    teamSize: 2, buildTime: "48 hours",
    stack: {
      frontend: ["Browser-based Editor"],
      backend: ["Linux OS via WebAssembly"],
      ai: ["AI Layout & Content Generator"],
      infra: ["100% local — no cloud"],
    },
    metrics: [
      { label: "Runtime", value: "Linux in browser" },
      { label: "Cloud Deps", value: "Zero" },
      { label: "Team", value: "2 people" },
    ],
  },
  {
    id: 12, stars: 0, github: "#", prize: "¥30k",
    teamSize: 3, buildTime: "48 hours",
    stack: {
      frontend: ["Embedded Display"],
      backend: ["WiFi Embedded System"],
      ai: ["LLM Fortune Generator"],
      infra: ["Thermal Printer Module", "Custom Enclosure"],
    },
    metrics: [
      { label: "Output", value: "Printed fortune cards" },
      { label: "Interaction", value: "Physical buttons + touch" },
    ],
  },
  {
    id: 13, stars: 0, github: "#", prize: "¥20k",
    teamSize: 5, buildTime: "48 hours",
    stack: {
      frontend: [],
      backend: ["Robotics Firmware"],
      ai: ["Computer Vision (head tracking)"],
      infra: ["Robotic Arm", "Tool Heads: blow dryer / shaver / brush"],
    },
    metrics: [
      { label: "Functions", value: "3-in-1 bathroom tasks" },
      { label: "Time Saved", value: "15–30 min daily" },
    ],
  },
  {
    id: 14, stars: 0, github: "#", prize: "Special",
    teamSize: 4, buildTime: "< 24 hours",
    stack: {
      frontend: [],
      backend: ["Multi-agent Coordinator"],
      ai: ["LLM Content Analysis", "Engagement Pattern Recognition", "Multi-agent Architecture"],
      infra: [],
    },
    metrics: [
      { label: "Build Time", value: "< 24 hours" },
      { label: "Avg Team Age", value: "13.5 years old" },
      { label: "Architecture", value: "Multi-agent system" },
    ],
  },
];

function useScrollY() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return scrollY;
}

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold });
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useInView();
  return (
    <div ref={ref} className={`transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const current = i18n.language as Language;
  return (
    <div className="flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-lg p-1">
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => i18n.changeLanguage(code)}
          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-300 ${
            current === code
              ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/20"
              : "text-slate-500 hover:text-white"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function Platform() {
  const { t, i18n } = useTranslation();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);
  const [textFormed, setTextFormed] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const scrollY = useScrollY();
  const contentTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const translatedProjects = t("projects", { returnObjects: true }) as typeof import("@/i18n/locales/en").default["projects"];

  const PROJECTS: ProjectDetail[] = PROJECTS_STATIC.map((s, i) => ({
    ...s,
    ...translatedProjects[i],
  }));

  const steps = t("learn.steps", { returnObjects: true }) as { num: string; title: string; text: string }[];
  const events = t("events.items", { returnObjects: true }) as { name: string; date: string; location: string; prize: string; format: string }[];
  const stats = [
    { value: "4.5k+", label: t("stats.projects") },
    { value: "120+", label: t("stats.countries") },
    { value: "18k", label: t("stats.learners") },
    { value: "$5M+", label: t("stats.prizes") },
  ];

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setTextFormed(true);
      setShowContent(true);
      return;
    }
    fallbackTimerRef.current = setTimeout(() => {
      setTextFormed(true);
      setShowContent(true);
    }, 14000);
    return () => {
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
      if (contentTimerRef.current) clearTimeout(contentTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (selectedProject) {
      const updated = PROJECTS.find((p) => p.id === selectedProject.id);
      if (updated) setSelectedProject(updated);
    }
  }, [i18n.language]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) { setSubscribed(true); setEmail(""); }
  };

  const handleFormationComplete = () => {
    if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    setTextFormed(true);
    contentTimerRef.current = setTimeout(() => setShowContent(true), 800);
  };

  const navOpacity = Math.min(scrollY / 200, 1);

  return (
    <div className="min-h-screen bg-[#080812] text-slate-300 selection:bg-cyan-500/30 overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* Nav */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-1000 ${textFormed ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
        style={{ backgroundColor: `rgba(8, 8, 18, ${navOpacity * 0.9})`, backdropFilter: navOpacity > 0.1 ? "blur(20px)" : "none", transitionDelay: "300ms" }}>
        <div className="max-w-6xl mx-auto px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
              <Zap className="w-4 h-4 text-cyan-400" />
            </div>
            <span className="font-semibold text-lg tracking-tight text-white" style={{ fontFamily: FONT }}>
              RDathon Walk
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#projects" className="text-slate-500 hover:text-white transition-colors duration-300">{t("nav.projects")}</a>
            <a href="#learn" className="text-slate-500 hover:text-white transition-colors duration-300">{t("nav.learn")}</a>
            <a href="#events" className="text-slate-500 hover:text-white transition-colors duration-300">{t("nav.events")}</a>
            <LanguageSwitcher />
          </div>
          <a href="#subscribe" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1">
            {t("nav.subscribe")} <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <TextFormation className="z-0" onComplete={handleFormationComplete} />
        <div className={`absolute bottom-24 left-0 right-0 z-10 text-center transition-all duration-1500 ${textFormed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDuration: "1500ms", transitionDelay: "600ms" }}>
          <p className="text-slate-500 text-sm md:text-base mb-6 tracking-wide">
            {t("hero.tagline")}
          </p>
          <div className="flex items-center justify-center gap-6">
            <a href="#projects" className="group flex items-center gap-2 text-white/80 hover:text-cyan-400 transition-colors text-sm">
              {t("hero.explore")} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <span className="w-px h-4 bg-slate-800" />
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-700 hover:text-white transition-colors text-sm">
              <Github className="w-4 h-4" /> GitHub
            </a>
          </div>
        </div>
        <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 transition-all duration-1000 ${textFormed ? "opacity-100" : "opacity-0"}`}
          style={{ transitionDelay: "1200ms" }}>
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-cyan-500/30 animate-pulse" />
        </div>
      </section>

      {/* Below-the-fold */}
      <div className={`transition-opacity duration-1000 ${showContent ? "opacity-100" : "opacity-0"}`}>

        {/* Stats */}
        <section className="py-24 border-t border-white/[0.03]">
          <div className="max-w-6xl mx-auto px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {stats.map((stat, i) => (
                <FadeIn key={i} delay={i * 100}>
                  <div className="text-center md:text-left">
                    <div className="text-4xl md:text-5xl font-bold text-white mb-2" style={{ fontFamily: FONT }}>{stat.value}</div>
                    <div className="text-xs text-slate-600 uppercase tracking-[0.2em]">{stat.label}</div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="relative py-32">
          <InteractiveConstellations className="z-0 opacity-40" />
          <div className="max-w-6xl mx-auto px-8 relative z-10">
            <FadeIn>
              <div className="mb-20">
                <div className="flex items-center gap-4 mb-6">
                  <Minus className="w-8 h-[2px] text-cyan-500" style={{ strokeWidth: 4 }} />
                  <span className="text-xs text-slate-600 uppercase tracking-[0.3em]">{t("featuredWork.label")}</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight" style={{ fontFamily: FONT }}>
                  {t("featuredWork.title1")}<br />{t("featuredWork.title2")}
                </h2>
                <p className="text-slate-600 mt-4 max-w-lg text-sm leading-relaxed">
                  {t("featuredWork.desc")}
                </p>
              </div>
            </FadeIn>

            <div className="space-y-0">
              {PROJECTS.map((project, i) => (
                <FadeIn key={project.id} delay={i * 80}>
                  <button
                    className="group block w-full text-left border-t border-white/[0.04] py-8 md:py-10 cursor-pointer"
                    onMouseEnter={() => setHoveredProject(project.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-4 mb-3">
                          <span className="text-xs text-slate-700 font-mono">{String(i + 1).padStart(2, "0")}</span>
                          <h3 className={`text-2xl md:text-3xl font-bold tracking-tight transition-colors duration-500 ${hoveredProject === project.id ? "text-cyan-400" : "text-white"}`}
                            style={{ fontFamily: FONT }}>
                            {project.title}
                          </h3>
                          <span className="text-xs text-slate-700 bg-slate-800/50 px-2 py-0.5 rounded-full border border-white/[0.03]">{project.track}</span>
                        </div>
                        <p className={`text-sm leading-relaxed max-w-2xl transition-colors duration-500 ${hoveredProject === project.id ? "text-slate-400" : "text-slate-600"}`}>
                          {project.tagline}
                        </p>
                        <div className={`flex items-start gap-2 mt-3 transition-all duration-500 ${hoveredProject === project.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}>
                          <Lightbulb className="w-3.5 h-3.5 text-amber-500/60 shrink-0 mt-0.5" />
                          <p className="text-xs text-slate-500 italic">{project.takeaways[0]?.title}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 shrink-0">
                        <div className="hidden md:flex flex-col items-end gap-1">
                          <div className="flex items-center gap-1 text-xs text-slate-700">
                            <Star className="w-3 h-3 text-amber-500/40" />{project.stars.toLocaleString()}
                          </div>
                          <span className="text-xs text-cyan-500/50 font-medium">{project.prize}</span>
                        </div>
                        <div className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-500 ${hoveredProject === project.id ? "border-cyan-500/40 bg-cyan-500/5" : "border-white/[0.05]"}`}>
                          <ArrowUpRight className={`w-4 h-4 transition-all duration-500 ${hoveredProject === project.id ? "text-cyan-400 rotate-0" : "text-slate-700 -rotate-45"}`} />
                        </div>
                      </div>
                    </div>
                  </button>
                </FadeIn>
              ))}
              <div className="border-t border-white/[0.04]" />
            </div>
          </div>
        </section>

        {/* Wave Divider */}
        <section className="relative h-40 md:h-56">
          <WaveMesh className="z-0" color="cyan" />
        </section>

        {/* Learn */}
        <section id="learn" className="relative py-32 overflow-hidden">
          <div className="max-w-6xl mx-auto px-8">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <FadeIn>
                  <div className="flex items-center gap-4 mb-6">
                    <Minus className="w-8 h-[2px] text-violet-500" style={{ strokeWidth: 4 }} />
                    <span className="text-xs text-slate-600 uppercase tracking-[0.3em]">{t("learn.label")}</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-8 leading-[1.05]" style={{ fontFamily: FONT }}>
                    {t("learn.title1")}<br />
                    <span className="text-slate-600">{t("learn.title2")}</span>
                  </h2>
                </FadeIn>
                <FadeIn delay={200}>
                  <p className="text-slate-500 text-lg leading-relaxed mb-12 max-w-md">
                    {t("learn.desc")}
                  </p>
                </FadeIn>
                <div className="space-y-8">
                  {steps.map((step, i) => (
                    <FadeIn key={step.num} delay={300 + i * 100}>
                      <div className="flex gap-6 group">
                        <span className="text-xs font-mono text-slate-700 pt-1.5 group-hover:text-cyan-500 transition-colors duration-500 shrink-0">{step.num}</span>
                        <div>
                          <h3 className="text-white font-semibold mb-1 group-hover:text-cyan-400 transition-colors duration-500">{step.title}</h3>
                          <p className="text-sm text-slate-600 leading-relaxed">{step.text}</p>
                        </div>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
              <div className="relative h-[400px] md:h-[500px] hidden lg:block">
                <OrbitalRings />
              </div>
            </div>
          </div>
        </section>

        {/* Wave Divider 2 */}
        <section className="relative h-40 md:h-56">
          <WaveMesh className="z-0" color="violet" />
        </section>

        {/* Events */}
        <section id="events" className="relative py-32">
          <div className="max-w-6xl mx-auto px-8">
            <FadeIn>
              <div className="flex items-center gap-4 mb-6">
                <Minus className="w-8 h-[2px] text-cyan-500" style={{ strokeWidth: 4 }} />
                <span className="text-xs text-slate-600 uppercase tracking-[0.3em]">{t("events.label")}</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-16" style={{ fontFamily: FONT }}>
                {t("events.title")}
              </h2>
            </FadeIn>
            <div className="grid md:grid-cols-2 gap-4">
              {events.map((event, i) => (
                <FadeIn key={i} delay={i * 100}>
                  <div className="group p-6 md:p-8 border border-white/[0.04] rounded-2xl hover:border-white/[0.08] transition-all duration-500 cursor-pointer bg-white/[0.01] hover:bg-white/[0.02]">
                    <div className="flex items-start justify-between mb-6">
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-500" style={{ fontFamily: FONT }}>
                        {event.name}
                      </h3>
                      <span className="text-xs text-cyan-500/60 bg-cyan-500/5 px-2.5 py-1 rounded-full border border-cyan-500/10">{event.prize}</span>
                    </div>
                    <div className="flex items-center gap-6 text-xs text-slate-600">
                      <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{event.date}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{event.location}</span>
                    </div>
                    <div className="mt-6 flex items-center gap-2 text-xs text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                      {event.format}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="subscribe" className="relative py-32 overflow-hidden">
          <ParticleNetwork className="z-0 opacity-30" />
          <div className="max-w-2xl mx-auto px-8 relative z-10 text-center">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6 leading-[1.05]" style={{ fontFamily: FONT }}>
                {t("subscribe.title")}
              </h2>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="text-slate-600 text-lg mb-12 leading-relaxed">
                {t("subscribe.desc")}
              </p>
            </FadeIn>
            <FadeIn delay={400}>
              {subscribed ? (
                <div className="inline-flex items-center gap-3 text-cyan-400 text-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
                  </span>
                  {t("subscribe.success")}
                </div>
              ) : (
                <form className="flex gap-3 max-w-md mx-auto" onSubmit={handleSubscribe}>
                  <input
                    type="email"
                    placeholder={t("subscribe.placeholder")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 h-12 px-5 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white placeholder:text-slate-700 text-sm focus:outline-none focus:border-cyan-500/30 transition-colors"
                  />
                  <button type="submit" className="h-12 px-6 bg-white text-[#080812] rounded-xl text-sm font-semibold hover:bg-slate-200 transition-colors">
                    {t("subscribe.button")}
                  </button>
                </form>
              )}
            </FadeIn>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/[0.03] py-12">
          <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-slate-700" />
              <span className="text-sm text-slate-700" style={{ fontFamily: FONT }}>RDathon Walk.</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>
              <a href="#" className="text-slate-700 hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="text-slate-700 hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
            </div>
            <p className="text-xs text-slate-800">{t("footer.copyright")}</p>
          </div>
        </footer>
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
