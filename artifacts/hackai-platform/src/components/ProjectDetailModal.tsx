import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  X, Github, Trophy, Lightbulb, Layers, Users, Clock,
  Target, ChevronRight, Cpu, Database, Globe,
  Star, Award, TrendingUp
} from "lucide-react";

const FONT = "'Space Grotesk', sans-serif";

export interface ProjectDetail {
  id: number;
  title: string;
  tagline: string;
  description: string;
  track: string;
  winner: string;
  stars: number;
  github: string;
  prize: string;
  whyItWon: string;
  problemSolved: string;
  architecture: string;
  stack: {
    frontend: string[];
    backend: string[];
    ai: string[];
    infra: string[];
  };
  takeaways: { title: string; detail: string }[];
  teamSize: number;
  buildTime: string;
  hackathonTips: string[];
  metrics: { label: string; value: string }[];
}

interface ProjectDetailModalProps {
  project: ProjectDetail | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [project]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const { t } = useTranslation();

  if (!project) return null;

  const stackSections = [
    { label: t("modal.frontend"), items: project.stack.frontend, icon: <Globe className="w-3.5 h-3.5" />, color: "cyan" },
    { label: t("modal.backend"), items: project.stack.backend, icon: <Database className="w-3.5 h-3.5" />, color: "violet" },
    { label: t("modal.aiml"), items: project.stack.ai, icon: <Cpu className="w-3.5 h-3.5" />, color: "amber" },
    { label: t("modal.infra"), items: project.stack.infra, icon: <Layers className="w-3.5 h-3.5" />, color: "emerald" },
  ];

  const colorMap: Record<string, { bg: string; text: string; border: string }> = {
    cyan: { bg: "bg-cyan-500/5", text: "text-cyan-400", border: "border-cyan-500/10" },
    violet: { bg: "bg-violet-500/5", text: "text-violet-400", border: "border-violet-500/10" },
    amber: { bg: "bg-amber-500/5", text: "text-amber-400", border: "border-amber-500/10" },
    emerald: { bg: "bg-emerald-500/5", text: "text-emerald-400", border: "border-emerald-500/10" },
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto"
    >
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-4xl mx-4 my-8 md:my-16">
        <div className="relative bg-[#0c0c1a] border border-white/[0.06] rounded-2xl overflow-hidden">

          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

          <div className="sticky top-0 z-10 bg-[#0c0c1a]/95 backdrop-blur-md border-b border-white/[0.04] px-6 md:px-10 py-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-700 bg-slate-800/60 px-2.5 py-1 rounded-full border border-white/[0.04]">{project.track}</span>
              <div className="flex items-center gap-2">
                <Trophy className="w-3.5 h-3.5 text-amber-500/70" />
                <span className="text-xs text-amber-500/70">{project.winner}</span>
              </div>
            </div>
            <button onClick={onClose} className="w-9 h-9 rounded-full border border-white/[0.06] flex items-center justify-center hover:bg-white/[0.04] transition-colors">
              <X className="w-4 h-4 text-slate-500" />
            </button>
          </div>

          <div className="px-6 md:px-10 pt-8 pb-10 space-y-12">

            {/* Header */}
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-3" style={{ fontFamily: FONT }}>
                {project.title}
              </h2>
              <p className="text-lg md:text-xl text-cyan-400/80 mb-4" style={{ fontFamily: FONT }}>{project.tagline}</p>
              <p className="text-slate-400 leading-relaxed max-w-3xl">{project.description}</p>

              <div className="flex flex-wrap items-center gap-4 mt-6">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Award className="w-3.5 h-3.5 text-cyan-500/50" />
                  <span className="text-cyan-500/70 font-semibold">{project.prize}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Star className="w-3.5 h-3.5 text-amber-500/40" />
                  <span>{project.stars.toLocaleString()} stars</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Users className="w-3.5 h-3.5" />
                  <span>{project.teamSize} {t("modal.members")}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{t("modal.builtIn")} {project.buildTime}</span>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="bg-white/[0.02] border border-white/[0.04] rounded-xl px-4 py-4 text-center">
                  <div className="text-2xl font-bold text-white mb-1" style={{ fontFamily: FONT }}>{m.value}</div>
                  <div className="text-[10px] text-slate-600 uppercase tracking-[0.15em]">{m.label}</div>
                </div>
              ))}
            </div>

            {/* Why It Won */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/15 flex items-center justify-center">
                  <Trophy className="w-4 h-4 text-amber-500" />
                </div>
                <h3 className="text-lg font-bold text-white" style={{ fontFamily: FONT }}>{t("modal.whyItWon")}</h3>
              </div>
              <p className="text-slate-400 leading-relaxed pl-11">{project.whyItWon}</p>
            </div>

            {/* Problem Solved */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/15 flex items-center justify-center">
                  <Target className="w-4 h-4 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold text-white" style={{ fontFamily: FONT }}>{t("modal.problemSolved")}</h3>
              </div>
              <p className="text-slate-400 leading-relaxed pl-11">{project.problemSolved}</p>
            </div>

            {/* Architecture */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/15 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-violet-400" />
                </div>
                <h3 className="text-lg font-bold text-white" style={{ fontFamily: FONT }}>{t("modal.architecture")}</h3>
              </div>
              <p className="text-slate-400 leading-relaxed pl-11">{project.architecture}</p>
            </div>

            {/* Tech Stack */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/15 flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white" style={{ fontFamily: FONT }}>{t("modal.techStack")}</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4 pl-11">
                {stackSections.map((section) => {
                  if (section.items.length === 0) return null;
                  const c = colorMap[section.color];
                  return (
                    <div key={section.label} className={`${c.bg} border ${c.border} rounded-xl p-4`}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className={c.text}>{section.icon}</span>
                        <span className={`text-xs font-semibold uppercase tracking-wider ${c.text}`}>{section.label}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {section.items.map((item) => (
                          <span key={item} className="text-xs text-slate-300 bg-white/[0.04] px-2.5 py-1 rounded-md border border-white/[0.04]">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Key Takeaways */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/15 flex items-center justify-center">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                </div>
                <h3 className="text-lg font-bold text-white" style={{ fontFamily: FONT }}>{t("modal.takeaways")}</h3>
              </div>
              <div className="space-y-4 pl-11">
                {project.takeaways.map((item, i) => (
                  <div key={i} className="bg-white/[0.015] border border-white/[0.04] rounded-xl p-5">
                    <div className="flex items-start gap-3">
                      <span className="text-xs text-cyan-500/50 font-mono mt-0.5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{item.detail}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hackathon Tips */}
            <div className="bg-gradient-to-br from-cyan-500/[0.04] to-violet-500/[0.04] border border-white/[0.05] rounded-2xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/15 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold text-white" style={{ fontFamily: FONT }}>{t("modal.hackathonTips")}</h3>
              </div>
              <ul className="space-y-3">
                {project.hackathonTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <ChevronRight className="w-3.5 h-3.5 text-cyan-500/60 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-400 leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-white/[0.04]">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 h-12 px-6 bg-white text-[#080812] rounded-xl text-sm font-semibold hover:bg-slate-200 transition-colors"
              >
                <Github className="w-4 h-4" />
                {t("modal.viewGithub")}
              </a>
              <button
                onClick={onClose}
                className="flex items-center gap-2 h-12 px-6 bg-white/[0.03] border border-white/[0.06] text-slate-400 rounded-xl text-sm hover:text-white hover:border-white/[0.1] transition-colors"
              >
                {t("modal.back")}
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
