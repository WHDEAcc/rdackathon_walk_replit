import { useState, useEffect, useRef } from "react";
import {
  ArrowRight, Zap, Github, Twitter, Linkedin, Star,
  Lightbulb, ArrowUpRight, Minus, Calendar, MapPin, Mail
} from "lucide-react";
import { TextFormation } from "@/components/TextFormation";
import { WaveMesh } from "@/components/WaveMesh";
import { InteractiveConstellations } from "@/components/InteractiveConstellations";
import { OrbitalRings } from "@/components/OrbitalRings";
import { ParticleNetwork } from "@/components/ParticleNetwork";

const FONT = "'Space Grotesk', sans-serif";

interface Project {
  id: number;
  title: string;
  description: string;
  track: string;
  winner: string;
  stars: number;
  github: string;
  takeaway: string;
  prize: string;
}

const PROJECTS: Project[] = [
  { id: 1, title: "MedVision AI", description: "Real-time medical imaging on edge devices. 99.4% tumor detection accuracy on a $60 Raspberry Pi.", track: "Health", winner: "HackMIT 2025", stars: 2840, github: "https://github.com/MIC-DKFZ/nnUNet", takeaway: "Model quantization (INT8) cuts inference time 4× with < 0.5% accuracy loss.", prize: "$20k" },
  { id: 2, title: "ClimateOS", description: "Satellite-powered deforestation monitoring. Detects clearing events 11 days faster than existing tools.", track: "Climate", winner: "ETH Zurich 2025", stars: 1920, github: "https://github.com/google/earthengine-api", takeaway: "Change detection outperforms static classification for time-sensitive environmental monitoring.", prize: "€15k" },
  { id: 3, title: "LinguaFlow", description: "Sign language to speech in 800ms. Bridging communication with pose estimation and LLM grammar.", track: "Accessibility", winner: "MLH Global 2025", stars: 3150, github: "https://github.com/google-ai-edge/mediapipe", takeaway: "Landmark-based gesture recognition generalizes far better than raw pixel approaches.", prize: "$25k" },
  { id: 4, title: "CodeMentor Pro", description: "Code review that teaches, not just fixes. AST analysis meets pedagogical LLM output.", track: "DevTools", winner: "CodeHack 2026", stars: 4200, github: "https://github.com/tree-sitter/tree-sitter", takeaway: "AST-based analysis catches architectural issues that LLMs alone miss.", prize: "$50k" },
  { id: 5, title: "NeuralFarm", description: "Drone-powered crop disease detection. 40% pesticide reduction using edge ML on multispectral imagery.", track: "Agriculture", winner: "AgriHack 2026", stars: 980, github: "https://github.com/ultralytics/ultralytics", takeaway: "Near-infrared imaging detects plant stress 7–14 days before visible symptoms.", prize: "$30k" },
  { id: 6, title: "SafeRoute", description: "Real-time disaster evacuation. Graph neural networks meet social media hazard detection.", track: "Safety", winner: "Crisis Tech 2026", stars: 1340, github: "https://github.com/neo4j/neo4j", takeaway: "Social media signals detect new hazards 15–30 minutes before official feeds.", prize: "$40k" },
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

export function Platform() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [textFormed, setTextFormed] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const scrollY = useScrollY();
  const contentTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

      {/* Nav — appears after text forms */}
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
          <div className="hidden md:flex items-center gap-10 text-sm">
            <a href="#projects" className="text-slate-500 hover:text-white transition-colors duration-300">Projects</a>
            <a href="#learn" className="text-slate-500 hover:text-white transition-colors duration-300">Learn</a>
            <a href="#events" className="text-slate-500 hover:text-white transition-colors duration-300">Events</a>
          </div>
          <a href="#subscribe" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1">
            Subscribe <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </nav>

      {/* ========== HERO — Text Formation ========== */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <TextFormation className="z-0" onComplete={handleFormationComplete} />

        {/* Subtitle + CTA fade in after text forms */}
        <div className={`absolute bottom-24 left-0 right-0 z-10 text-center transition-all duration-1500 ${textFormed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDuration: "1500ms", transitionDelay: "600ms" }}>
          <p className="text-slate-500 text-sm md:text-base mb-6 tracking-wide">
            Deconstruct the most brilliant projects. Don't admire — understand.
          </p>
          <div className="flex items-center justify-center gap-6">
            <a href="#projects" className="group flex items-center gap-2 text-white/80 hover:text-cyan-400 transition-colors text-sm">
              Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <span className="w-px h-4 bg-slate-800" />
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-700 hover:text-white transition-colors text-sm">
              <Github className="w-4 h-4" /> GitHub
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 transition-all duration-1000 ${textFormed ? "opacity-100" : "opacity-0"}`}
          style={{ transitionDelay: "1200ms" }}>
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-cyan-500/30 animate-pulse" />
        </div>
      </section>

      {/* ========== Below-the-fold content ========== */}
      <div className={`transition-opacity duration-1000 ${showContent ? "opacity-100" : "opacity-0"}`}>

        {/* Stats */}
        <section className="py-24 border-t border-white/[0.03]">
          <div className="max-w-6xl mx-auto px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {[
                { value: "4.5k+", label: "Projects" },
                { value: "120+", label: "Countries" },
                { value: "18k", label: "Learners" },
                { value: "$5M+", label: "Prizes" },
              ].map((stat, i) => (
                <FadeIn key={stat.label} delay={i * 100}>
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
                  <span className="text-xs text-slate-600 uppercase tracking-[0.3em]">Featured Work</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight" style={{ fontFamily: FONT }}>
                  Selected<br />Projects
                </h2>
              </div>
            </FadeIn>

            <div className="space-y-0">
              {PROJECTS.map((project, i) => (
                <FadeIn key={project.id} delay={i * 80}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block border-t border-white/[0.04] py-8 md:py-10 cursor-pointer"
                    onMouseEnter={() => setHoveredProject(project.id)}
                    onMouseLeave={() => setHoveredProject(null)}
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
                          {project.description}
                        </p>
                        <div className={`flex items-start gap-2 mt-3 transition-all duration-500 ${hoveredProject === project.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}>
                          <Lightbulb className="w-3.5 h-3.5 text-amber-500/60 shrink-0 mt-0.5" />
                          <p className="text-xs text-slate-500 italic">{project.takeaway}</p>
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
                  </a>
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
                    <span className="text-xs text-slate-600 uppercase tracking-[0.3em]">Methodology</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-8 leading-[1.05]" style={{ fontFamily: FONT }}>
                    Understand<br />
                    <span className="text-slate-600">the system.</span>
                  </h2>
                </FadeIn>
                <FadeIn delay={200}>
                  <p className="text-slate-500 text-lg leading-relaxed mb-12 max-w-md">
                    Every project is deconstructed into architecture, decisions, and hard-earned lessons.
                  </p>
                </FadeIn>
                <div className="space-y-8">
                  {[
                    { num: "01", title: "Deconstruct", text: "Understand why teams chose specific models and frameworks." },
                    { num: "02", title: "Clone & Run", text: "Get winning projects running locally with curated guides." },
                    { num: "03", title: "Experiment", text: "Change the parameters. Swap the LLM. Push boundaries." },
                    { num: "04", title: "Build", text: "Take inspiration and build your own extension." },
                  ].map((step, i) => (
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
                <span className="text-xs text-slate-600 uppercase tracking-[0.3em]">Upcoming</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-16" style={{ fontFamily: FONT }}>
                Events
              </h2>
            </FadeIn>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { name: "AGI Hack SF", date: "Oct 12–14, 2026", location: "San Francisco", prize: "$50k", format: "In-Person" },
                { name: "Global AI for Good", date: "Nov 05–07, 2026", location: "Virtual", prize: "$25k", format: "Virtual" },
                { name: "European LLM Summit", date: "Nov 18–20, 2026", location: "Berlin", prize: "€30k", format: "Hybrid" },
                { name: "AgentHack Winter", date: "Dec 02–04, 2026", location: "New York", prize: "$100k", format: "In-Person" },
              ].map((event, i) => (
                <FadeIn key={event.name} delay={i * 100}>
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
                Stay ahead.
              </h2>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="text-slate-600 text-lg mb-12 leading-relaxed">
                Weekly deep-dives into winning architectures and early access to hackathons.
              </p>
            </FadeIn>
            <FadeIn delay={400}>
              {subscribed ? (
                <div className="inline-flex items-center gap-3 text-cyan-400 text-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
                  </span>
                  You're in. Check your inbox.
                </div>
              ) : (
                <form className="flex gap-3 max-w-md mx-auto" onSubmit={handleSubscribe}>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 h-12 px-5 bg-white/[0.03] border border-white/[0.06] rounded-xl text-white placeholder:text-slate-700 text-sm focus:outline-none focus:border-cyan-500/30 transition-colors"
                  />
                  <button type="submit" className="h-12 px-6 bg-white text-[#080812] rounded-xl text-sm font-semibold hover:bg-slate-200 transition-colors">
                    Subscribe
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
            <p className="text-xs text-slate-800">© 2026 RDathon Walk</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
