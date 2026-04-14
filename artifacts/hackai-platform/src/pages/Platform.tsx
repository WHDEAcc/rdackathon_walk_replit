import { useState } from "react";
import {
  Search, ArrowRight, Zap, Globe, HeartPulse, Brain,
  Code, Terminal, Trophy, Users, MapPin, Calendar, Mail,
  Github, Twitter, Linkedin, Shield, Star, ExternalLink,
  BookOpen, Lightbulb, CheckCircle2, Layers, X,
  ChevronRight, Cpu, FlaskConical, Rocket
} from "lucide-react";
import { ParticleNetwork } from "@/components/ParticleNetwork";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Project {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  track: string;
  winner: string;
  image: string | null;
  tags: string[];
  stars: number;
  featured: boolean;
  architecture: string;
  techStack: { name: string; role: string }[];
  keyTakeaways: string[];
  achievements: string[];
  team: string;
  institution: string;
  prize: string;
  github: string;
}

const FEATURED_PROJECTS: Project[] = [
  {
    id: 1,
    title: "MedVision AI",
    description: "Real-time medical image analysis for rural diagnostics. Achieved 99.4% accuracy in early tumor detection on edge devices.",
    fullDescription:
      "MedVision AI was born out of a critical gap: rural clinics in developing regions often lack the specialists needed to interpret medical scans. The team built a lightweight, quantized vision transformer (ViT-Tiny) that runs entirely on a Raspberry Pi 5 — no internet, no cloud GPU required. The model was trained on a carefully curated dataset of 180,000 anonymized X-ray and ultrasound images, then fine-tuned using federated learning to incorporate data from partner clinics without centralizing sensitive patient records. The end result: a sub-300ms inference pipeline that can flag suspected tumors, fractures, and pulmonary lesions with expert-level accuracy, deployed on a $60 device that can sit on any clinic counter.",
    track: "Health",
    winner: "HackMIT 2025",
    image: "/images/project-medvision.png",
    tags: ["Computer Vision", "PyTorch", "Edge AI"],
    stars: 2840,
    featured: true,
    architecture:
      "The system uses a ViT-Tiny backbone quantized to INT8 using PyTorch's post-training quantization pipeline. A custom DICOM-to-tensor preprocessing module handles the wide variety of hospital image formats. Predictions are streamed over a local React Native UI via a FastAPI server running on-device. Federated learning updates are coordinated by a Flower (flwr) server, allowing model improvements without centralizing raw data.",
    techStack: [
      { name: "PyTorch + ViT-Tiny", role: "Core vision model, quantized to INT8 for edge inference" },
      { name: "ONNX Runtime", role: "Cross-platform model serving on ARM hardware" },
      { name: "Flower (flwr)", role: "Federated learning coordination across clinic nodes" },
      { name: "FastAPI", role: "Local REST server bridging model and UI" },
      { name: "React Native", role: "Touch-friendly clinician interface on a tablet" },
    ],
    keyTakeaways: [
      "Model quantization (INT8) can cut inference time by 4× with less than 0.5% accuracy loss — always try it before scaling hardware.",
      "Federated learning is not just a privacy technique; it's also a practical way to improve model coverage across diverse populations without legal risk.",
      "DICOM format diversity is underestimated — more than 30% of hackathon dev time went into normalization. Build a robust preprocessing pipeline first.",
      "Explaining model confidence visually (heatmaps, probability bars) is more valuable to clinicians than raw accuracy scores.",
      "Edge-first design forces architectural discipline that cloud-first apps often lack — a useful constraint to adopt deliberately.",
    ],
    achievements: [
      "99.4% accuracy on held-out tumor detection benchmarks",
      "287ms average inference time on Raspberry Pi 5",
      "Tested with data from 4 partner clinics across 3 countries",
      "First Place, Health Track — HackMIT 2025 ($20,000 prize)",
    ],
    team: "Team Synapse (4 members)",
    institution: "Stanford University / MIT",
    prize: "$20,000",
    github: "https://github.com/MIC-DKFZ/nnUNet",
  },
  {
    id: 2,
    title: "ClimateOS",
    description: "AI-powered carbon footprint optimizer using satellite data to monitor and predict deforestation events in real-time.",
    fullDescription:
      "ClimateOS addresses one of the hardest problems in environmental monitoring: detecting illegal deforestation before it becomes irreversible. The team combined 10-meter resolution Sentinel-2 satellite imagery with a custom change-detection model that can identify new clearing events within 48 hours of them happening. A separate forecasting module uses historical deforestation patterns, road development data, and local economic indicators to generate a 30-day risk heatmap for protected forest zones. The entire pipeline runs on a serverless architecture, processing ~40GB of new satellite data per day at near-zero infrastructure cost.",
    track: "Climate Tech",
    winner: "ETH Zurich Hack 2025",
    image: "/images/project-climateos.png",
    tags: ["Geospatial AI", "TensorFlow", "Earth Engine"],
    stars: 1920,
    featured: false,
    architecture:
      "Sentinel-2 tiles are ingested via Google Earth Engine's Python API and passed through a U-Net change detection model trained to segment forest/non-forest boundaries. A temporal delta layer compares current and historical masks to flag new clearings. Forecasting uses an LSTM trained on 15 years of deforestation event sequences, overlaid with OpenStreetMap road proximity data. Results surface in a Deck.gl map dashboard with PostGIS-backed alerts for registered monitoring organizations.",
    techStack: [
      { name: "Google Earth Engine", role: "Satellite imagery ingestion and tiling pipeline" },
      { name: "TensorFlow + U-Net", role: "Forest/non-forest segmentation and change detection" },
      { name: "LSTM (Keras)", role: "30-day deforestation risk forecasting" },
      { name: "PostGIS + PostgreSQL", role: "Geospatial alert storage and boundary queries" },
      { name: "Deck.gl + React", role: "Interactive risk heatmap visualization" },
    ],
    keyTakeaways: [
      "Geospatial problems often have existing free data pipelines (Earth Engine, Copernicus) — leverage them before building custom ingestion.",
      "Change detection is more useful than static classification for time-sensitive environmental monitoring.",
      "Combining domain knowledge (road proximity → deforestation risk) with ML dramatically outperforms pure ML models on limited data.",
      "Serverless + managed data services can handle 40GB/day workloads for near-zero cost — don't over-engineer infrastructure early.",
      "Stakeholder-facing dashboards need different visual languages than technical outputs — design for non-ML audiences from day one.",
    ],
    achievements: [
      "Detected deforestation events 11 days faster than existing monitoring tools",
      "92% precision on held-out Amazon basin validation set",
      "Processes ~40GB of satellite data per day on serverless infrastructure",
      "First Place, Climate Track — ETH Zurich Hack 2025 (€15,000 prize)",
    ],
    team: "EcoLogic Crew (3 members)",
    institution: "ETH Zurich",
    prize: "€15,000",
    github: "https://github.com/google/earthengine-api",
  },
  {
    id: 3,
    title: "LinguaFlow",
    description: "Real-time sign language to speech translator using computer vision, bridging the communication gap seamlessly.",
    fullDescription:
      "Over 70 million Deaf people worldwide use sign language as their primary language, yet virtually no real-time translation tools exist for everyday conversations. LinguaFlow built an end-to-end pipeline that uses a phone camera to track hand, wrist, and facial landmarks in real-time, translates the detected signs into words, assembles grammatically correct sentences using a fine-tuned GPT-4o-mini, and speaks them aloud via text-to-speech — all within 800ms. The team also built the reverse direction (speech-to-signed animations) using a custom avatar renderer.",
    track: "Accessibility",
    winner: "MLH Global Hack 2025",
    image: "/images/project-linguaflow.png",
    tags: ["Pose Estimation", "NLP", "React Native"],
    stars: 3150,
    featured: false,
    architecture:
      "MediaPipe Holistic extracts 543 landmark points per frame (hands, face, body) at 30fps on-device. A 1D CNN + LSTM hybrid classifies sign sequences into a 2,500-word ASL vocabulary. A context window of the last 8 words is sent to a fine-tuned GPT-4o-mini to apply grammar and fill ellipsis. TTS via ElevenLabs API. The avatar renderer uses a custom Three.js rig mapped to the inverse kinematics of each sign's keypoint sequence.",
    techStack: [
      { name: "MediaPipe Holistic", role: "Real-time multi-point landmark extraction at 30fps" },
      { name: "1D CNN + LSTM", role: "Sign sequence classification across 2,500-word vocabulary" },
      { name: "GPT-4o-mini (fine-tuned)", role: "Grammar correction and sentence assembly from sign tokens" },
      { name: "ElevenLabs TTS", role: "Natural-sounding voice output from translated text" },
      { name: "React Native + Three.js", role: "Cross-platform UI with 3D avatar sign renderer" },
    ],
    keyTakeaways: [
      "Landmark-based gesture recognition generalizes far better than raw pixel approaches — extract structure first.",
      "LLM post-processing of sequence classifiers can dramatically improve output coherence without retraining the base model.",
      "Latency budgeting is essential: map out each pipeline stage and set hard limits early, not after building.",
      "ASL has significantly different grammar than English — translation is not just word substitution; NLP context is mandatory.",
      "User testing with the actual target community (Deaf users) surfaced 12 critical UX issues that the sighted team never anticipated.",
    ],
    achievements: [
      "94.7% word-level accuracy on the WLASL benchmark dataset",
      "End-to-end translation latency under 800ms on iPhone 14",
      "2,500-word vocabulary covering everyday conversational ASL",
      "Grand Prize — MLH Global Hack 2025 ($25,000 prize)",
    ],
    team: "FlowSign Team (5 members)",
    institution: "Georgia Tech / UC Berkeley",
    prize: "$25,000",
    github: "https://github.com/google-ai-edge/mediapipe",
  },
  {
    id: 4,
    title: "EduMentor",
    description: "Personalized learning AI that adapts to neurodivergent students, modifying lesson plans in real-time based on engagement metrics.",
    fullDescription:
      "Traditional e-learning platforms serve a neurotypical baseline. EduMentor was built specifically for students with ADHD, dyslexia, and autism spectrum conditions — a population that makes up 20% of learners but is almost entirely underserved by adaptive learning tools. The platform monitors real-time behavioral signals (scroll speed, pause frequency, re-read patterns, response latency) and uses a multi-armed bandit reinforcement learning agent to select the next content format — text, audio, animation, quiz, or worked example — that maximizes engagement for that individual student.",
    track: "EdTech",
    winner: "AI4Good 2025",
    image: null,
    tags: ["LLM", "Reinforcement Learning", "Next.js"],
    stars: 1560,
    featured: false,
    architecture:
      "Behavioral signals are captured via a lightweight JavaScript event tracker on the frontend. A Thompson Sampling multi-armed bandit agent runs server-side, maintaining a beta distribution over 5 content format arms per student. Long-form content is chunked and reformatted on-demand by a GPT-4o call that receives the student's current difficulty tier and preferred format as context. Session data is persisted in a PostgreSQL database with a FastAPI backend.",
    techStack: [
      { name: "Thompson Sampling (Bandit)", role: "Real-time content format selection per student" },
      { name: "GPT-4o", role: "Dynamic content reformatting (text density, chunking, examples)" },
      { name: "Next.js 14", role: "Server-rendered learning platform with streaming UI" },
      { name: "PostgreSQL + Drizzle", role: "Per-student engagement history and model state" },
      { name: "Heatmap.js", role: "Visual attention tracking overlay for session review" },
    ],
    keyTakeaways: [
      "Multi-armed bandits outperform full RL for small-data personalization problems — they converge faster and require no reward shaping.",
      "Behavioral proxies (scroll speed, re-reads) can be strong engagement signals when explicit feedback is unavailable.",
      "LLMs are powerful content reformatters: the same knowledge expressed at different complexity levels is transformative for accessibility.",
      "Designing for neurodivergent users improves UX for all users — reduced cognitive load is universally beneficial.",
      "A/B testing your RL agent against a rule-based baseline is essential to prove the ML adds real value.",
    ],
    achievements: [
      "31% improvement in lesson completion rates vs. static curriculum",
      "Tested with 140 students across 3 schools, including 60 neurodivergent learners",
      "Engagement time per session increased by 47% compared to baseline",
      "Best Social Impact Award — AI4Good 2025 ($15,000 prize)",
    ],
    team: "MindBridge Team (3 members)",
    institution: "Carnegie Mellon University",
    prize: "$15,000",
    github: "https://github.com/openai/openai-cookbook",
  },
  {
    id: 5,
    title: "NeuralFarm",
    description: "Crop disease detection with drone imagery and edge ML, reducing pesticide use by 40% in test farms.",
    fullDescription:
      "Agricultural crop disease costs global farmers over $220 billion annually, mostly because early symptoms are invisible to the human eye at field scale. NeuralFarm equipped consumer DJI drones with a custom multispectral imaging module and an onboard NVIDIA Jetson Orin Nano running a lightweight EfficientDet model. Farmers fly a 15-minute autonomous survey mission, and within 3 minutes of landing they receive a georeferenced disease map identifying affected zones by type and severity — enabling targeted, zone-specific pesticide application instead of blanket field spraying.",
    track: "Agriculture",
    winner: "AgriHack 2026",
    image: null,
    tags: ["Computer Vision", "IoT", "DroneKit"],
    stars: 980,
    featured: false,
    architecture:
      "DJI drones are controlled via DroneKit for autonomous flight path execution. Multispectral images (RGB + NIR channels) are passed to an EfficientDet-Lite3 model quantized for Jetson Orin Nano's DLA (deep learning accelerator). Disease predictions are geotagged using GPS EXIF metadata and stitched into an orthomosaic map using OpenDroneMap. A React web dashboard surfaces the results with severity gradients overlaid on satellite base maps.",
    techStack: [
      { name: "EfficientDet-Lite3 (TFLite)", role: "On-drone crop disease detection across 28 disease classes" },
      { name: "NVIDIA Jetson Orin Nano", role: "Edge inference hardware running at under 5W" },
      { name: "DroneKit + MAVLink", role: "Autonomous flight path planning and execution" },
      { name: "OpenDroneMap", role: "Orthomosaic stitching from geotagged survey images" },
      { name: "React + Leaflet", role: "Georeferenced disease map dashboard for farmers" },
    ],
    keyTakeaways: [
      "Near-infrared (NIR) imaging detects plant stress 7–14 days before visible symptoms — always use multispectral data for agriculture.",
      "Edge inference on Jetson hardware eliminates the connectivity dependency that kills rural IoT deployments.",
      "Autonomous drone surveys dramatically reduce labor cost and human sampling bias across large fields.",
      "Building for farmers requires extreme UX simplicity — one-button surveys with plain-language outputs, not probability scores.",
      "Domain-specific fine-tuning on local crop varieties is essential; generic datasets often trained on different continents perform poorly.",
    ],
    achievements: [
      "40% reduction in pesticide use in 3-month trial on partner farms",
      "96.2% disease classification accuracy across 28 disease classes",
      "3-minute field report from drone landing to farmer dashboard",
      "Grand Prize — AgriHack 2026 ($30,000 prize)",
    ],
    team: "GreenGrid Team (4 members)",
    institution: "Wageningen University",
    prize: "$30,000",
    github: "https://github.com/ultralytics/ultralytics",
  },
  {
    id: 6,
    title: "SafeRoute",
    description: "AI disaster evacuation route optimizer that dynamically adjusts to changing hazards and live traffic conditions.",
    fullDescription:
      "When disaster strikes, the difference between a good and bad evacuation route can be minutes — and minutes mean lives. SafeRoute built a real-time route optimization engine that ingests live data from 12 sources (traffic APIs, fire department feeds, FEMA hazard zones, social media crisis signals, road sensor networks) and runs a custom A* variant on a dynamic weighted graph to continuously recalculate the safest routes for both pedestrians and vehicles. The system was stress-tested against the historical data from Hurricane Harvey and the 2018 California Camp Fire.",
    track: "Safety",
    winner: "Crisis Tech Summit 2026",
    image: null,
    tags: ["Graph Neural Networks", "Real-time", "Mapping"],
    stars: 1340,
    featured: false,
    architecture:
      "A graph database (Neo4j) stores the road network as a weighted directed graph. Edge weights are recalculated every 30 seconds using a custom scoring function that blends hazard proximity, current traffic density, road capacity, and social media distress signal volume (extracted with a fine-tuned RoBERTa classifier). Route optimization runs a modified bidirectional A* with a hazard-avoidance heuristic. A React Native app surfaces real-time route guidance with 30-second refresh cycles.",
    techStack: [
      { name: "Neo4j Graph DB", role: "Road network storage with dynamic edge weight updates" },
      { name: "Modified Bidirectional A*", role: "Real-time route optimization under changing hazard weights" },
      { name: "RoBERTa (fine-tuned)", role: "Social media distress signal extraction for hazard detection" },
      { name: "Kafka", role: "Real-time ingestion pipeline for 12 concurrent data streams" },
      { name: "React Native + Mapbox", role: "Evacuee navigation UI with live route refresh" },
    ],
    keyTakeaways: [
      "Graph databases are dramatically faster than relational DBs for shortest-path queries on dynamic, large networks.",
      "Social media signals (Twitter/X crisis posts) can detect new hazards 15–30 minutes before official feeds update.",
      "Route optimization for evacuation needs different constraints than navigation (avoid hazard proximity, not just minimize time).",
      "Stress-testing on historical disaster datasets is the only credible way to validate life-safety applications.",
      "30-second route refresh intervals are the sweet spot between freshness and UI stability for mobile evacuation guidance.",
    ],
    achievements: [
      "Reduced simulated evacuation time by 23% vs. Google Maps on Harvey historical data",
      "Detected 8 new hazards via social media 20+ minutes before FEMA updates in test scenarios",
      "Route updates delivered in under 400ms end-to-end including DB query and client push",
      "First Place, Safety Track — Crisis Tech Summit 2026 ($40,000 prize)",
    ],
    team: "PathFinder Team (4 members)",
    institution: "Texas A&M / FEMA Innovation Lab",
    prize: "$40,000",
    github: "https://github.com/neo4j/neo4j",
  },
  {
    id: 7,
    title: "CodeMentor Pro",
    description: "LLM-powered code review and teaching assistant that explains architectural flaws rather than just fixing syntax.",
    fullDescription:
      "Most AI coding tools autocomplete or fix syntax — they rarely explain why a pattern is problematic or teach the underlying principle. CodeMentor Pro is built for students and junior developers who need to grow, not just ship. When reviewing a pull request or pasted code snippet, it generates a structured critique covering architecture, security implications, performance considerations, and test coverage gaps — alongside a Socratic dialogue mode that asks leading questions rather than giving direct answers, to help developers internalize the reasoning rather than just copying suggestions.",
    track: "Developer Tools",
    winner: "CodeHack 2026",
    image: null,
    tags: ["LLM Agents", "AST Parsing", "TypeScript"],
    stars: 4200,
    featured: false,
    architecture:
      "Code is parsed using TypeScript Compiler API (for TS/JS) and tree-sitter (for Python, Go, Rust) into an AST. A code analysis agent extracts structural metrics (cyclomatic complexity, coupling, cohesion) and identifies anti-patterns using a rules engine. These signals are passed as structured context to a GPT-4o agent with a custom system prompt that enforces pedagogical output formatting. A VS Code extension and a GitHub App surface the reviews inline in the developer's workflow.",
    techStack: [
      { name: "TypeScript Compiler API + tree-sitter", role: "AST parsing across 5 languages for structural analysis" },
      { name: "GPT-4o (structured outputs)", role: "Pedagogical review generation with enforced JSON schema" },
      { name: "LangGraph", role: "Multi-step review agent with Socratic dialogue mode" },
      { name: "VS Code Extension API", role: "Inline review surface directly in the editor" },
      { name: "GitHub App (Probot)", role: "Automated PR review comments on every pull request" },
    ],
    keyTakeaways: [
      "AST-based analysis catches architectural issues that LLMs alone miss — always pair structured analysis with generative output.",
      "Pedagogical framing (explaining why, not just what) is an underexplored LLM application with huge educational value.",
      "Socratic dialogue mode improves long-term learning but requires careful prompt engineering to avoid being patronizing.",
      "VS Code and GitHub integrations dramatically increase tool adoption vs. a standalone web app — meet developers where they are.",
      "Structured output schemas (JSON mode) are essential for developer tools — free-form LLM text is too variable for programmatic UI rendering.",
    ],
    achievements: [
      "4,200+ GitHub stars within 6 weeks of open-source release",
      "Integrated into 3 university programming courses as a teaching tool",
      "Identified an average of 6.2 architectural issues per 100 LOC in beta testing",
      "Grand Prize — CodeHack 2026 ($50,000 prize)",
    ],
    team: "DevSage Team (3 members)",
    institution: "University of Waterloo",
    prize: "$50,000",
    github: "https://github.com/tree-sitter/tree-sitter",
  },
  {
    id: 8,
    title: "BioScan Vision",
    description: "Portable AI pathogen detection from phone cameras combined with custom micro-lens attachments.",
    fullDescription:
      "Laboratory-grade pathogen detection typically requires $50,000+ equipment and trained lab technicians. BioScan Vision democratizes this by turning a smartphone into a portable microscope. A 3D-printed clip-on lens (cost: $3) magnifies samples to 100× optical magnification, and a few-shot learning model trained on only 200 labeled samples per pathogen class can identify 15 common waterborne and airborne pathogens with clinical-grade accuracy. The system is designed for use in field settings — refugee camps, rural clinics, disaster response — where lab infrastructure is unavailable.",
    track: "Health",
    winner: "HealthHack 2026",
    image: null,
    tags: ["Microscopy", "Few-shot Learning", "Swift"],
    stars: 1780,
    featured: false,
    architecture:
      "The optical module uses a custom acrylic lens assembly designed in Fusion 360 and 3D-printed. Image stabilization preprocessing normalizes illumination and corrects lens distortion before inference. The few-shot classifier uses a Prototypical Network backbone (ResNet-18 encoder) that can identify a new pathogen class from as few as 5 labeled examples. The iOS app (Swift/CoreML) handles capture, preprocessing, and inference locally in under 2 seconds.",
    techStack: [
      { name: "Prototypical Networks (ResNet-18)", role: "Few-shot pathogen classification from minimal labeled data" },
      { name: "CoreML + Vision Framework", role: "On-device inference pipeline on iPhone hardware" },
      { name: "Swift + UIKit", role: "Native iOS capture and results interface" },
      { name: "Fusion 360 + 3D Printing", role: "Custom $3 clip-on lens attachment design" },
      { name: "OpenCV (Python)", role: "Image preprocessing, normalization, and distortion correction pipeline" },
    ],
    keyTakeaways: [
      "Few-shot learning unlocks AI in domains where large labeled datasets will never exist — medical imaging for rare diseases, field diagnostics.",
      "Physical hardware design (the $3 lens) is as important as the software — the system is only valuable if it's accessible.",
      "On-device inference via CoreML is now powerful enough for complex vision tasks — cloud dependency is a choice, not a requirement.",
      "Image quality preprocessing is often more impactful than model architecture for noisy real-world sensor data.",
      "Regulatory pathways (FDA clearance, CE marking) should be understood from day one for any health diagnostic tool — not an afterthought.",
    ],
    achievements: [
      "97.3% sensitivity across 15 pathogen classes in controlled testing",
      "$3 total cost for the physical lens attachment vs. $50,000+ lab equipment",
      "Inference in under 2 seconds on iPhone 13 without internet connection",
      "Best Hardware Hack — HealthHack 2026 ($35,000 prize)",
    ],
    team: "BioLens Team (4 members)",
    institution: "Johns Hopkins University",
    prize: "$35,000",
    github: "https://github.com/apple/coremltools",
  },
];

const CATEGORIES = [
  { name: "Healthcare AI", icon: HeartPulse, count: 245, bg: "group-hover:bg-rose-500/10 group-hover:text-rose-400" },
  { name: "Climate Tech", icon: Globe, count: 182, bg: "group-hover:bg-emerald-500/10 group-hover:text-emerald-400" },
  { name: "EdTech", icon: Brain, count: 156, bg: "group-hover:bg-violet-500/10 group-hover:text-violet-400" },
  { name: "Developer Tools", icon: Code, count: 310, bg: "group-hover:bg-cyan-500/10 group-hover:text-cyan-400" },
  { name: "Agriculture", icon: Zap, count: 94, bg: "group-hover:bg-amber-500/10 group-hover:text-amber-400" },
  { name: "Security & Safety", icon: Shield, count: 128, bg: "group-hover:bg-blue-500/10 group-hover:text-blue-400" },
];

const LEARNING_STEPS = [
  { number: "01", title: "Deconstruct the Architecture", description: "Read the technical write-ups. Understand why teams chose specific models, databases, and frameworks over alternatives." },
  { number: "02", title: "Clone & Run Locally", description: "Access the open-source repositories. Follow our curated setup guides to get the winning projects running on your machine." },
  { number: "03", title: "Experiment & Tweak", description: "Change the parameters. Swap out the LLM. See how the application behaves when you push its boundaries." },
  { number: "04", title: "Build Your Extension", description: "Take inspiration and build your own feature on top of the base project. Submit it back to the community." },
];

const TEAMS = [
  { name: "Team Synapse", project: "MedVision AI", role: "Stanford / MIT", desc: "Built a diagnostic tool over a weekend that outperformed commercial baselines in edge cases.", initials: ["S", "T"] },
  { name: "EcoLogic Crew", project: "ClimateOS", role: "ETH Zurich", desc: "Pioneered a novel way to compress satellite imagery models to run on consumer hardware.", initials: ["E", "C"] },
  { name: "Sarah Chen", project: "Solo Hacker", role: "Independent", desc: "Won 4 major hackathons in 2025 by focusing purely on agentic workflows and local models.", initials: ["S"] },
];

const EVENTS = [
  { name: "AGI Hack SF", date: "Oct 12–14, 2026", location: "San Francisco, CA", prize: "$50k", tag: "In-Person" },
  { name: "Global AI for Good", date: "Nov 05–07, 2026", location: "Virtual", prize: "$25k", tag: "Virtual" },
  { name: "European LLM Summit", date: "Nov 18–20, 2026", location: "Berlin / Virtual", prize: "€30k", tag: "Hybrid" },
  { name: "AgentHack Winter", date: "Dec 02–04, 2026", location: "New York, NY", prize: "$100k", tag: "In-Person" },
];

const TRACK_COLORS: Record<string, string> = {
  Health: "text-rose-400 border-rose-500/20 bg-rose-500/5",
  "Climate Tech": "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
  Accessibility: "text-violet-400 border-violet-500/20 bg-violet-500/5",
  EdTech: "text-indigo-400 border-indigo-500/20 bg-indigo-500/5",
  Agriculture: "text-amber-400 border-amber-500/20 bg-amber-500/5",
  Safety: "text-blue-400 border-blue-500/20 bg-blue-500/5",
  "Developer Tools": "text-cyan-400 border-cyan-500/20 bg-cyan-500/5",
};

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="max-w-3xl p-0 bg-[#0a1122] border-slate-700/60 overflow-hidden max-h-[90vh] flex flex-col" aria-describedby={undefined}>
        <VisuallyHidden>
          <DialogTitle>{project.title}</DialogTitle>
        </VisuallyHidden>
        {/* Header */}
        <div className="relative shrink-0">
          {project.image ? (
            <div className="h-52 overflow-hidden">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a1122]/60 to-[#0a1122]" />
            </div>
          ) : (
            <div className="h-20 bg-gradient-to-r from-cyan-900/20 to-violet-900/20 border-b border-slate-700/40" />
          )}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-900/80 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors z-10"
          >
            <X className="w-4 h-4" />
          </button>
          <div className={`${project.image ? "absolute bottom-0 left-0 right-0 p-6" : "p-6"}`}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className={`text-xs ${TRACK_COLORS[project.track] ?? "text-cyan-400 border-cyan-500/20 bg-cyan-500/5"}`}>
                    {project.track}
                  </Badge>
                  <Badge className="bg-amber-500/10 text-amber-400 border-amber-500/20 text-xs">
                    <Trophy className="w-3 h-3 mr-1 inline" />{project.winner}
                  </Badge>
                </div>
                <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {project.title}
                </h2>
                <p className="text-sm text-slate-400 mt-1">{project.team} · {project.institution}</p>
              </div>
              <div className="shrink-0 flex flex-col items-end gap-2">
                <div className="flex items-center gap-1.5 text-sm text-amber-400 font-bold bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                  <Trophy className="w-3.5 h-3.5" />{project.prize}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  {project.stars.toLocaleString()} stars
                </div>
              </div>
            </div>
          </div>
        </div>

        <ScrollArea className="flex-1 overflow-auto">
          <div className="p-6 space-y-8">
            {/* About */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">About the Project</h3>
              </div>
              <p className="text-slate-300 leading-relaxed text-sm">{project.fullDescription}</p>
            </section>

            {/* Achievements */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <Rocket className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-wider">Results & Achievements</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {project.achievements.map((a, i) => (
                  <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-slate-900/50 border border-slate-800/60">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-300">{a}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Architecture */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <Layers className="w-4 h-4 text-violet-400" />
                <h3 className="text-sm font-semibold text-violet-400 uppercase tracking-wider">Technical Architecture</h3>
              </div>
              <p className="text-slate-300 leading-relaxed text-sm bg-slate-900/40 border border-slate-800/60 rounded-xl p-4">
                {project.architecture}
              </p>
            </section>

            {/* Tech Stack */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <Cpu className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wider">Tech Stack Breakdown</h3>
              </div>
              <div className="space-y-2">
                {project.techStack.map((tech, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800/60 group hover:border-slate-600/60 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-cyan-500 shrink-0 mt-2" />
                    <div>
                      <span className="text-sm font-semibold text-white">{tech.name}</span>
                      <span className="text-slate-500 mx-2">—</span>
                      <span className="text-sm text-slate-400">{tech.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Takeaways */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-4 h-4 text-yellow-400" />
                <h3 className="text-sm font-semibold text-yellow-400 uppercase tracking-wider">Key Takeaways</h3>
              </div>
              <div className="space-y-3">
                {project.keyTakeaways.map((takeaway, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-yellow-500/5 border border-yellow-500/15 hover:border-yellow-500/25 transition-colors">
                    <div className="w-6 h-6 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-yellow-400">{i + 1}</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">{takeaway}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Tags */}
            <section>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-800/70 text-slate-300 border border-white/5">
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            {/* Actions */}
            <section className="flex gap-3 pt-2 pb-2">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold gap-2">
                  <Github className="w-4 h-4" /> View on GitHub
                </Button>
              </a>
              <Button variant="outline" className="flex-1 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 gap-2">
                <ExternalLink className="w-4 h-4" /> Live Demo
              </Button>
            </section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

export function Platform() {
  const [search, setSearch] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = FEATURED_PROJECTS.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.track.toLowerCase().includes(search.toLowerCase()) ||
    p.winner.toLowerCase().includes(search.toLowerCase()) ||
    p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  );

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) { setSubscribed(true); setEmail(""); }
  };

  return (
    <div className="min-h-screen bg-[#060b14] text-slate-300 selection:bg-cyan-500/30" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#060b14]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-cyan-400" />
            <span className="font-bold text-xl tracking-tight text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              RDathon Walk<span className="text-cyan-400">.</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#projects" className="text-white hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#learning" className="text-slate-400 hover:text-white transition-colors">Learning Paths</a>
            <a href="#events" className="text-slate-400 hover:text-white transition-colors">Hackathons</a>
            <a href="#community" className="text-slate-400 hover:text-white transition-colors">Community</a>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-slate-300 hover:text-white hidden sm:inline-flex">Sign In</Button>
            <Button className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold border-0">Submit Project</Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.png" alt="Futuristic AI lab" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060b14]/50 via-[#060b14]/80 to-[#060b14]" />
          <ParticleNetwork className="z-[1] opacity-60" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
            </span>
            2026 Hackathon Season Open
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] max-w-4xl mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            The Hall of Fame for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">AI Innovation.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
            Discover, learn, and build upon the most extraordinary AI hackathon projects from brilliant minds around the world. Don't just admire — deconstruct and learn.
          </p>
          <form className="w-full max-w-2xl relative mb-12 group" onSubmit={(e) => e.preventDefault()}>
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
            </div>
            <Input
              type="text"
              placeholder="Search projects, technologies, or tracks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-14 pl-12 pr-32 bg-[#0a1122]/80 border-slate-700/50 text-white placeholder:text-slate-500 rounded-2xl focus-visible:ring-cyan-500/50 focus-visible:border-cyan-500 text-lg"
            />
            <div className="absolute inset-y-2 right-2">
              <Button type="button" className="h-full rounded-xl bg-white text-slate-900 hover:bg-slate-200 font-semibold px-6"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
                Explore
              </Button>
            </div>
          </form>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-slate-500">
            <span className="flex items-center gap-2"><Trophy className="w-4 h-4 text-amber-400" /> 1,200+ Winning Projects</span>
            <span className="flex items-center gap-2"><Terminal className="w-4 h-4 text-green-400" /> Open Source Code</span>
            <span className="flex items-center gap-2"><Brain className="w-4 h-4 text-violet-400" /> Technical Write-ups</span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-b border-white/5 bg-[#0a1122]/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "4.5k+", label: "Projects Analyzed" },
              { value: "120+", label: "Countries Represented" },
              { value: "18k", label: "Active Learners" },
              { value: "$5M+", label: "Prize Money Tracked" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="text-4xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{stat.value}</span>
                <span className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Featured Innovations
              </h2>
              <p className="text-slate-400 max-w-2xl">
                The most technically impressive and socially impactful projects from recent top-tier hackathons.
                <span className="text-cyan-400"> Click any card</span> to read the full breakdown, architecture, and key takeaways.
              </p>
            </div>
            <Button variant="outline" className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 shrink-0">
              View All Projects <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {search && filteredProjects.length === 0 && (
            <div className="text-center py-20 text-slate-500">
              <BookOpen className="w-10 h-10 mx-auto mb-4 opacity-40" />
              <p className="text-lg">No projects match &ldquo;{search}&rdquo;</p>
              <button className="mt-3 text-cyan-400 hover:underline text-sm" onClick={() => setSearch("")}>Clear search</button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.slice(0, 6).map((project, i) => (
              <Card
                key={project.id}
                className={`bg-[#0a1122] border-slate-800/60 overflow-hidden hover:border-cyan-500/30 transition-all duration-300 group flex flex-col cursor-pointer ${i === 0 ? "md:col-span-2 lg:col-span-2" : ""}`}
                onClick={() => setSelectedProject(project)}
              >
                {project.image ? (
                  <div className="relative h-48 md:h-64 overflow-hidden bg-slate-900">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a1122] to-transparent z-10" />
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <Badge className="absolute top-4 left-4 z-20 bg-black/50 backdrop-blur-md border-white/10 text-white">{project.winner}</Badge>
                  </div>
                ) : (
                  <div className="h-40 relative bg-gradient-to-br from-slate-800/50 to-[#0a1122] p-6 border-b border-slate-800/60 flex items-start justify-between">
                    <Badge className="bg-slate-800 border-slate-700 text-slate-300">{project.winner}</Badge>
                    <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center border border-white/5">
                      <Code className="w-6 h-6 text-slate-500" />
                    </div>
                  </div>
                )}
                <CardHeader className="relative z-20 pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className={`text-xs ${TRACK_COLORS[project.track] ?? "text-cyan-400 border-cyan-500/20 bg-cyan-500/5"}`}>{project.track}</Badge>
                  </div>
                  <CardTitle className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>
                  {/* Mini takeaway preview */}
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/10 mb-4">
                    <Lightbulb className="w-3.5 h-3.5 text-yellow-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{project.keyTakeaways[0]}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs font-medium px-2 py-1 rounded-md bg-slate-800/50 text-slate-300 border border-white/5">{tag}</span>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="pt-4 border-t border-slate-800/60 flex justify-between items-center bg-[#060b14]/50">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span>{project.stars.toLocaleString()}</span>
                    <span className="mx-2 text-slate-700">·</span>
                    <span className="text-amber-400 font-semibold">{project.prize}</span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 gap-2">
                    Full Details <ChevronRight className="w-4 h-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-[#0a1122]/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Browse by Domain</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Explore how AI is being applied to solve specific industry challenges.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              return (
                <button key={category.name} className="group cursor-pointer focus:outline-none">
                  <div className="p-6 rounded-2xl bg-[#0a1122] border border-slate-800/60 flex flex-col items-center justify-center gap-4 hover:border-violet-500/30 transition-all">
                    <div className={`w-14 h-14 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-400 transition-colors ${category.bg}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-white font-medium text-sm mb-1">{category.name}</h3>
                      <p className="text-xs text-slate-500">{category.count} projects</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section id="learning" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-cyan-900/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <Badge className="bg-violet-500/10 text-violet-400 border-violet-500/20 mb-6">Learning Methodology</Badge>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Don't just copy code. <br /><span className="text-slate-500">Understand the system.</span>
              </h2>
              <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                We bridge the gap between reading about a cool project on Twitter and actually understanding how it works under the hood.
              </p>
              <Button className="bg-white text-slate-900 hover:bg-slate-200 font-semibold h-12 px-8 rounded-xl">Start Learning Now</Button>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="space-y-0">
                {LEARNING_STEPS.map((step, idx) => (
                  <div key={step.number} className="flex gap-6 group">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center text-slate-500 font-bold group-hover:border-cyan-400 group-hover:text-cyan-400 group-hover:bg-cyan-500/10 transition-colors bg-[#0a1122] shrink-0"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        {step.number}
                      </div>
                      {idx !== LEARNING_STEPS.length - 1 && <div className="w-px flex-1 bg-slate-800 my-2 min-h-[32px]" />}
                    </div>
                    <div className="pb-8">
                      <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-slate-400 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teams Spotlight */}
      <section className="py-24 bg-[#0a1122]/80 border-y border-white/5 relative">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-violet-600/10 blur-[100px] rounded-full pointer-events-none -translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Meet the Builders</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">The brilliant minds behind the most innovative projects.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {TEAMS.map((team, i) => (
              <div key={i} className="bg-[#060b14] border border-slate-800 p-8 rounded-3xl hover:border-slate-600 transition-colors">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex -space-x-3">
                    {team.initials.map((initial, n) => (
                      <div key={n} className="w-12 h-12 rounded-full border-2 border-[#060b14] bg-gradient-to-br from-cyan-700 to-violet-700 flex items-center justify-center font-bold text-white text-sm shadow-lg">{initial}</div>
                    ))}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">{team.name}</h3>
                    <p className="text-cyan-400 text-sm font-medium">{team.project}</p>
                  </div>
                </div>
                <p className="text-slate-400 mb-6 text-sm leading-relaxed">"{team.desc}"</p>
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <MapPin className="w-4 h-4" />{team.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Upcoming Events</h2>
              <p className="text-slate-400 max-w-2xl">Ready to build? Find your next challenge and team.</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {EVENTS.map((event, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-[#0a1122] border border-slate-800/60 rounded-2xl hover:bg-slate-800/20 transition-colors gap-6 cursor-pointer">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-white">{event.name}</h3>
                    <Badge className="bg-slate-800 border-slate-700 text-slate-400 text-xs">{event.tag}</Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                    <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{event.date}</span>
                    <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{event.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-2">
                  <span className="text-cyan-400 font-bold bg-cyan-500/10 px-3 py-1 rounded-full text-sm border border-cyan-500/20">{event.prize}</span>
                  <Button size="sm" className="bg-white text-slate-900 hover:bg-slate-200 gap-1.5">Register <ExternalLink className="w-3.5 h-3.5" /></Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="community" className="py-24 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1122] to-[#060b14] z-0" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div className="w-20 h-20 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-8 rotate-12">
            <Terminal className="w-10 h-10 text-cyan-400 -rotate-12" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Join the Innovation Lab</h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Get weekly deep-dives into winning architectures, code snippets, and early access to upcoming hackathons.
          </p>
          {subscribed ? (
            <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-lg font-semibold">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500" />
              </span>
              You're in! Check your inbox.
            </div>
          ) : (
            <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto" onSubmit={handleSubscribe}>
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <Input type="email" placeholder="developer@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required
                  className="w-full h-14 pl-12 bg-slate-900 border-slate-700 focus-visible:ring-cyan-500 rounded-xl text-white text-lg" />
              </div>
              <Button type="submit" className="h-14 px-8 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-xl text-lg">Subscribe</Button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#060b14] py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-slate-600" />
              <span className="font-bold text-xl tracking-tight text-slate-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                RDathon Walk<span className="text-slate-700">.</span>
              </span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" aria-label="GitHub" className="text-slate-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" aria-label="Twitter" className="text-slate-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" aria-label="LinkedIn" className="text-slate-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-600 border-t border-slate-800/60 pt-8">
            <p>© 2026 RDathon Walk. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Code of Conduct</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
