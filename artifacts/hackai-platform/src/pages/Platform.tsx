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
import { ProjectDetailModal, type ProjectDetail } from "@/components/ProjectDetailModal";

const FONT = "'Space Grotesk', sans-serif";

const PROJECTS: ProjectDetail[] = [
  {
    id: 1,
    title: "MedVision AI",
    tagline: "Democratizing medical imaging for the developing world",
    description: "Real-time medical imaging on edge devices. MedVision AI compresses a state-of-the-art tumor detection model to run on a $60 Raspberry Pi with 99.4% accuracy — making diagnostic-grade imaging accessible to clinics with no cloud connectivity. The team focused on INT8 quantization and pruning to shrink inference from 12 seconds to 0.3 seconds without meaningful accuracy loss.",
    track: "Health",
    winner: "HackMIT 2025",
    stars: 2840,
    github: "https://github.com/MIC-DKFZ/nnUNet",
    prize: "$20k",
    whyItWon: "Judges were impressed by the real-world impact — proving a diagnostic-grade model could run offline on commodity hardware. The team demonstrated live inference on a Raspberry Pi during the presentation, detecting lesions in CT scans in under a second. The combination of technical sophistication (quantization-aware training) and clear humanitarian impact sealed the win.",
    problemSolved: "Rural clinics in developing countries lack access to cloud-based AI diagnostic tools due to limited internet, high latency, and data privacy concerns. MedVision AI eliminates the need for connectivity by running the entire inference pipeline locally on a $60 device, enabling rapid screening in remote areas.",
    architecture: "Three-stage pipeline: (1) DICOM image preprocessing with histogram equalization and normalization, (2) U-Net segmentation model quantized to INT8 using PyTorch's quantization-aware training, and (3) a lightweight classification head that produces confidence-scored predictions. A React-based local dashboard renders results. The entire stack fits in 512MB RAM.",
    stack: {
      frontend: ["React", "Tailwind CSS", "Vite", "Chart.js"],
      backend: ["Python", "FastAPI", "SQLite"],
      ai: ["PyTorch", "nnU-Net", "ONNX Runtime", "INT8 Quantization", "TorchVision"],
      infra: ["Raspberry Pi 4", "Docker", "Balena OS"],
    },
    takeaways: [
      { title: "Quantization-Aware Training > Post-Training Quantization", detail: "Training with fake quantization nodes baked in preserves 99.4% accuracy vs. 96.1% with naive post-training INT8 conversion. The 3.3% gap matters in medical contexts." },
      { title: "Edge deployment is a winning differentiator", detail: "Most hackathon projects assume cloud. Showing your model runs on a $60 device is a live demo that stuns judges — they can hold it in their hands." },
      { title: "Data pipeline matters more than model choice", detail: "The team spent 60% of their hackathon time on preprocessing (histogram equalization, normalization) and only 20% on the model itself. Clean inputs beat fancy architectures." },
      { title: "Medical AI needs explainability", detail: "They added GradCAM heatmap overlays showing which regions the model focused on — this is critical for clinician trust and was a major factor in the judging." },
      { title: "Benchmark against published literature", detail: "Showing 99.4% accuracy means nothing without context. The team compared against published SOTA on the same dataset, proving their quantized model matched full-precision peers." },
    ],
    teamSize: 4,
    buildTime: "36 hours",
    hackathonTips: [
      "Start with a proven architecture (nnU-Net) rather than building from scratch — your innovation should be in deployment, not reinventing the model.",
      "Quantization-aware training in PyTorch is straightforward: torch.quantization.prepare_qat() → train → convert(). Practice the pipeline before the hackathon.",
      "Bring your edge hardware to the event. Live demos on physical devices create 10× more impact than laptop demos.",
      "Medical datasets have strict licenses — use publicly available datasets (e.g., Medical Segmentation Decathlon) and document your data provenance clearly.",
      "Pair with someone who has domain expertise (a med student or resident) to validate your clinical claims. Judges will ask tough questions.",
    ],
    metrics: [
      { label: "Accuracy", value: "99.4%" },
      { label: "Inference Time", value: "0.3s" },
      { label: "Device Cost", value: "$60" },
      { label: "Model Size", value: "45MB" },
    ],
  },
  {
    id: 2,
    title: "ClimateOS",
    tagline: "Satellite intelligence for protecting Earth's last forests",
    description: "Satellite-powered deforestation monitoring that detects clearing events 11 days faster than existing tools. ClimateOS combines multi-spectral satellite imagery with change-detection algorithms to identify illegal logging in near-real-time, sending alerts to conservation organizations and local authorities before the damage becomes irreversible.",
    track: "Climate",
    winner: "ETH Zurich 2025",
    stars: 1920,
    github: "https://github.com/google/earthengine-api",
    prize: "€15k",
    whyItWon: "The project stood out for combining Google Earth Engine's planetary-scale data processing with a novel temporal change-detection model. Rather than classifying individual satellite images, ClimateOS analyzed sequences of images to detect the moment forest cover begins to change — catching events 11 days earlier than systems that wait for a clear 'before/after' comparison.",
    problemSolved: "Existing deforestation monitoring systems like Global Forest Watch update monthly. By the time an alert fires, hectares of forest are already lost. ClimateOS reduces detection latency from weeks to 2–3 days by analyzing sequential satellite passes and flagging anomalous changes in vegetation indices.",
    architecture: "Google Earth Engine ingests Sentinel-2 imagery (10m resolution, 5-day revisit). A custom temporal convolution network processes NDVI time series to detect trend breaks. Positive detections trigger a secondary classifier using higher-resolution Planet Labs imagery (3m). Alerts are pushed via Firebase Cloud Messaging to a React Native mobile app used by field rangers.",
    stack: {
      frontend: ["React", "Mapbox GL JS", "D3.js", "React Native"],
      backend: ["Node.js", "Express", "PostgreSQL", "PostGIS"],
      ai: ["TensorFlow", "Google Earth Engine", "Temporal CNN", "NDVI Analysis", "Sentinel-2 API"],
      infra: ["Google Cloud Run", "Firebase", "Cloud Functions", "BigQuery"],
    },
    takeaways: [
      { title: "Change detection > static classification", detail: "Classifying 'forest vs. not-forest' in a single image is unreliable due to cloud cover, seasonal variation, and shadows. Analyzing NDVI trends over time catches clearing events during their early stages." },
      { title: "Google Earth Engine is a hackathon superpower", detail: "It provides petabytes of satellite data with server-side processing at no cost for research. You can go from zero to global-scale analysis in hours, not months." },
      { title: "Multi-resolution cascading saves compute", detail: "Use cheap low-res imagery (Sentinel-2, free) for initial detection, then confirm with expensive high-res imagery (Planet Labs) only when needed. This cut their compute costs by 80%." },
      { title: "Real stakeholder validation wins", detail: "The team interviewed two conservation organizations during the hackathon and incorporated their feedback. Judges noted this as evidence the project would have real-world legs." },
      { title: "Show the false positive rate", detail: "Detection speed means nothing if your system cries wolf. They reported precision/recall alongside speed — 89% precision with 94% recall over their test region." },
    ],
    teamSize: 3,
    buildTime: "48 hours",
    hackathonTips: [
      "Sign up for Google Earth Engine access BEFORE the hackathon — approval can take 1–3 days.",
      "Pre-download a small area of Sentinel-2 data for offline development and testing. Don't rely on API access during the event.",
      "Use PostGIS for any geospatial queries — it's dramatically faster than application-level geometry calculations.",
      "Map-based demos win in climate tracks. Use Mapbox GL or Deck.gl for smooth, interactive visualizations that let judges zoom into specific clearing events.",
      "Climate hackathons value measurable impact over novelty. Quantify your detection improvement against a published baseline.",
    ],
    metrics: [
      { label: "Detection Speed", value: "11 days faster" },
      { label: "Resolution", value: "10m" },
      { label: "Precision", value: "89%" },
      { label: "Coverage", value: "Global" },
    ],
  },
  {
    id: 3,
    title: "LinguaFlow",
    tagline: "Breaking the silence barrier with real-time sign language AI",
    description: "Sign language to speech in 800ms. LinguaFlow uses MediaPipe's hand and pose landmark detection to recognize American Sign Language (ASL) gestures in real-time, then pipes the recognized signs through an LLM to produce grammatically correct spoken English. The system runs entirely in-browser with no server-side processing required.",
    track: "Accessibility",
    winner: "MLH Global 2025",
    stars: 3150,
    github: "https://github.com/google-ai-edge/mediapipe",
    prize: "$25k",
    whyItWon: "The end-to-end latency of 800ms made this feel like a real conversation tool, not a research demo. The team's insight was to skip full video processing and instead track 21 hand landmarks per hand at 30fps, reducing the problem from computer vision to time-series classification. The LLM post-processing step that converts ASL grammar to English grammar was the 'wow factor' — raw ASL output like 'STORE I GO' became 'I'm going to the store.'",
    problemSolved: "70 million deaf people worldwide face daily communication barriers. Existing sign language translation apps are slow (3–5 second latency), require specific camera setups, and produce awkward literal translations. LinguaFlow works with any webcam at conversational speed.",
    architecture: "Browser-based pipeline: (1) MediaPipe Hands + Pose extracts 63 landmarks per frame at 30fps, (2) a lightweight LSTM classifier trained on 200 common ASL signs processes 30-frame windows, (3) recognized signs are buffered and sent to GPT-4o-mini for grammar correction and natural language generation. WebSpeech API handles text-to-speech. Everything except the LLM call runs client-side.",
    stack: {
      frontend: ["React", "TypeScript", "Tailwind CSS", "WebRTC", "WebSpeech API"],
      backend: ["Cloudflare Workers", "OpenAI API"],
      ai: ["MediaPipe Hands", "MediaPipe Pose", "LSTM (TensorFlow.js)", "GPT-4o-mini", "WebAssembly"],
      infra: ["Cloudflare Pages", "Cloudflare Workers AI"],
    },
    takeaways: [
      { title: "Landmarks > pixels for gesture recognition", detail: "Extracting 21 hand landmarks reduces a 640×480 image (307k values) to 63 coordinates (63 values). This 5000× reduction enables real-time inference in the browser." },
      { title: "LLMs as grammar engines, not classifiers", detail: "Using the LLM for sign-to-English grammar transformation (not sign recognition) was brilliant — it leverages what LLMs are best at (language) while keeping the visual AI lightweight." },
      { title: "Browser-first wins accessibility hackathons", detail: "No app install, no sign-up, works on any device with a camera. Accessibility judges strongly prefer zero-barrier solutions." },
      { title: "Train on synthetic data when real data is scarce", detail: "They augmented their ASL dataset by applying random rotations, scales, and noise to landmark coordinates — 10× more training data from the same base recordings." },
      { title: "Latency budgets change your architecture", detail: "Their 800ms budget forced every design decision: landmarks not pixels, LSTM not transformer, Workers not Lambda, GPT-4o-mini not GPT-4." },
    ],
    teamSize: 5,
    buildTime: "36 hours",
    hackathonTips: [
      "MediaPipe runs in-browser via WASM — test it on different devices before the hackathon. Performance varies wildly between Chrome and Safari.",
      "For gesture datasets, check the ASL Citizen dataset (MIT) and the WLASL dataset. Both are freely available for research.",
      "The WebSpeech API is free and requires no API key. It's the fastest path to text-to-speech in a hackathon.",
      "Have a deaf or hard-of-hearing person test your system during the hackathon. Authentic user feedback dramatically improves your final presentation.",
      "Budget your LLM costs — GPT-4o-mini at $0.15/1M input tokens means grammar correction costs under $0.01 per conversation.",
    ],
    metrics: [
      { label: "Latency", value: "800ms" },
      { label: "Vocabulary", value: "200 signs" },
      { label: "Accuracy", value: "94.2%" },
      { label: "Client-side", value: "100%" },
    ],
  },
  {
    id: 4,
    title: "CodeMentor Pro",
    tagline: "Code review that teaches instead of just fixing",
    description: "An AI-powered code review tool that doesn't just find bugs — it explains why the code is problematic and teaches the developer how to think differently. CodeMentor Pro combines tree-sitter AST analysis with pedagogical LLM output to produce reviews that read like a patient senior engineer sitting next to you.",
    track: "DevTools",
    winner: "CodeHack 2026",
    stars: 4200,
    github: "https://github.com/tree-sitter/tree-sitter",
    prize: "$50k",
    whyItWon: "The $50k grand prize reflected the judges' belief that this tool could transform how junior developers learn. Most AI code review tools just say 'fix this.' CodeMentor Pro explains the underlying principle, shows the architectural pattern being violated, and links to relevant documentation. The team demonstrated it catching a subtle race condition that three senior engineers had missed in a real PR.",
    problemSolved: "AI code assistants fix symptoms but don't teach root causes. Junior developers use Copilot to patch bugs without understanding why they occurred. CodeMentor Pro fills the gap between 'your code has a bug' and 'here's the mental model you're missing.'",
    architecture: "GitHub App receives PR webhooks → tree-sitter parses the diff into AST → custom analyzers detect patterns (complexity, coupling, naming, concurrency) → detected issues + code context are formatted into structured prompts → Claude generates pedagogical review comments with explanations, examples, and documentation links → comments are posted via GitHub API.",
    stack: {
      frontend: ["React", "Next.js", "Tailwind CSS", "Radix UI"],
      backend: ["Rust", "tree-sitter", "Axum", "PostgreSQL", "Redis"],
      ai: ["Claude 3.5 Sonnet", "tree-sitter grammars", "Custom AST analyzers"],
      infra: ["Fly.io", "GitHub App", "Webhooks", "Upstash Redis"],
    },
    takeaways: [
      { title: "AST analysis catches what LLMs miss", detail: "Tree-sitter parsing detects structural issues (cyclomatic complexity, deep nesting, coupling) that LLMs struggle with because they process code as text, not as structure." },
      { title: "Pedagogical prompting is a real technique", detail: "The team designed prompts that asked Claude to 'explain like a patient senior engineer' — including the principle, the pattern, the consequence, and a better approach. This produced dramatically better output than 'review this code.'" },
      { title: "GitHub Apps > GitHub Actions for real-time feedback", detail: "An App can post line-level comments on PRs in real-time. Actions can only produce check annotations. The UX difference is huge for code review." },
      { title: "Rust + WASM = fast PR analysis", detail: "Tree-sitter parsing in Rust analyzed a 500-line diff in 12ms. The same analysis in Python took 800ms. When processing hundreds of PRs, this matters." },
      { title: "Show impact on real codebases", detail: "They ran their tool on 50 open-source PRs and showed that it caught 34 issues that were missed by reviewers. Quantified impact on real data won the judges." },
    ],
    teamSize: 3,
    buildTime: "48 hours",
    hackathonTips: [
      "tree-sitter has grammars for 100+ languages. Learn the query syntax (S-expressions) before the hackathon — it's unintuitive but incredibly powerful.",
      "GitHub App setup is tedious — create the App, configure webhooks, set permissions, handle installation flow. Do this setup before the hackathon starts.",
      "For LLM-powered devtools, Claude typically produces better code explanations than GPT-4o. Test both on real code reviews before committing.",
      "Demo on a real, messy PR from a popular open-source project. Contrived examples feel fake. Real code has real problems that showcase your tool's value.",
      "Devtool hackathons value developer experience (DX) heavily. Spend time on the comment formatting, not just the analysis.",
    ],
    metrics: [
      { label: "Parse Speed", value: "12ms" },
      { label: "Issues Found", value: "34/50 PRs" },
      { label: "Languages", value: "12" },
      { label: "False Positive Rate", value: "8%" },
    ],
  },
  {
    id: 5,
    title: "NeuralFarm",
    tagline: "Precision agriculture that saves crops and reduces chemicals",
    description: "Drone-powered crop disease detection that reduced pesticide use by 40% in a pilot trial. NeuralFarm processes multispectral drone imagery to identify plant stress 7–14 days before visible symptoms, enabling targeted treatment instead of blanket spraying. The system uses YOLOv8 fine-tuned on agricultural imagery with near-infrared channels.",
    track: "Agriculture",
    winner: "AgriHack 2026",
    stars: 980,
    github: "https://github.com/ultralytics/ultralytics",
    prize: "$30k",
    whyItWon: "The team presented real field trial data from a 10-acre test plot showing 40% pesticide reduction with zero crop loss. While other teams had flashier demos, NeuralFarm had actual measured impact. The judges (including two agricultural scientists) valued validated results over theoretical potential.",
    problemSolved: "Farmers spray pesticides uniformly across fields because they can't identify which specific areas are affected. This wastes chemicals, contaminates soil and groundwater, and costs money. Early detection of disease allows targeted 'spot treatment' that uses 60–80% less pesticide.",
    architecture: "DJI Mavic 3 Multispectral captures RGB + NIR imagery at 5cm/pixel resolution. Images are stitched into orthomosaic maps using OpenDroneMap. NDVI and NDRE vegetation indices are computed per-pixel. A YOLOv8-seg model (fine-tuned on PlantVillage + custom field data) segments diseased regions. A React dashboard overlays disease maps on field boundaries with treatment recommendations.",
    stack: {
      frontend: ["React", "Leaflet", "Recharts", "Tailwind CSS"],
      backend: ["Python", "FastAPI", "Celery", "PostgreSQL", "PostGIS"],
      ai: ["YOLOv8-seg", "Ultralytics", "OpenCV", "GDAL", "NDVI/NDRE Analysis"],
      infra: ["AWS EC2 (GPU)", "S3", "OpenDroneMap", "DJI SDK"],
    },
    takeaways: [
      { title: "Near-infrared is the killer feature", detail: "NIR imagery reveals plant stress 7–14 days before the human eye can see anything. Multispectral cameras cost ~$500 more but transform what's possible." },
      { title: "YOLO for segmentation, not just detection", detail: "YOLOv8-seg provides per-pixel disease masks, not just bounding boxes. This enables precise area calculations for pesticide dosing — critical for the 40% reduction claim." },
      { title: "Ground truth requires getting dirty", detail: "The team visited a farm and hand-labeled disease in 200 images with a plant pathologist. This small, high-quality dataset outperformed larger noisy datasets by 12% accuracy." },
      { title: "Vegetation indices are free features", detail: "NDVI and NDRE can be computed in milliseconds from multispectral imagery and provide strong baseline disease indicators without any ML." },
      { title: "Pilot data is the ultimate demo", detail: "Showing '40% reduction over 10 acres, 6 weeks' with before/after photos was worth more than any live code demo. Real-world validation is hard to argue against." },
    ],
    teamSize: 4,
    buildTime: "72 hours",
    hackathonTips: [
      "Rent drone time at a local farm before the hackathon to capture your own imagery. Stock photos won't impress agricultural judges.",
      "OpenDroneMap is open-source and does photogrammetric stitching for free. Learn it beforehand — it has a learning curve but replaces $10k commercial software.",
      "Fine-tune YOLOv8 on the PlantVillage dataset (54k images, 38 classes) as a starting point. It takes 2–3 hours on a single GPU.",
      "Partner with an agricultural extension office or university farm program. They have domain knowledge, field access, and are eager to collaborate.",
      "Calculate the economic ROI: pesticide costs ~$15/acre, your system saves 40% = $6/acre. At scale, this is millions in savings. Judges love business cases.",
    ],
    metrics: [
      { label: "Pesticide Reduction", value: "40%" },
      { label: "Early Detection", value: "7–14 days" },
      { label: "Resolution", value: "5cm/px" },
      { label: "Crop Loss", value: "0%" },
    ],
  },
  {
    id: 6,
    title: "SafeRoute",
    tagline: "AI-powered evacuation when every minute matters",
    description: "Real-time disaster evacuation routing that combines graph neural networks with social media hazard detection. SafeRoute processes live Twitter/X feeds, traffic data, and official emergency broadcasts to compute optimal evacuation routes that update every 60 seconds as conditions change. During a simulated wildfire scenario, it reduced average evacuation time by 34%.",
    track: "Safety",
    winner: "Crisis Tech 2026",
    stars: 1340,
    github: "https://github.com/neo4j/neo4j",
    prize: "$40k",
    whyItWon: "The team ran a simulation of the 2023 Maui wildfire evacuation using real road network data and showed their system would have reduced evacuation time by 34% and prevented the highway bottleneck that trapped hundreds of vehicles. The presentation included a side-by-side replay of the actual evacuation vs. SafeRoute's recommended routes, which visibly moved the judges.",
    problemSolved: "During disasters, existing navigation apps (Google Maps, Waze) don't account for emerging hazards — roads blocked by debris, spreading fire zones, or infrastructure failures. Official emergency broadcasts lag 15–30 minutes behind reality. SafeRoute fills this gap by synthesizing real-time social media signals with official data.",
    architecture: "Neo4j graph database models the road network with real-time edge weights (travel time, hazard proximity, road capacity). A GNN predicts congestion propagation 10–15 minutes ahead. NLP pipeline (fine-tuned BERT) classifies Twitter/X posts for hazard mentions and geolocates them. A priority-queue Dijkstra variant computes personalized evacuation routes considering vehicle type, passengers, and destination preferences. React frontend with Mapbox shows animated route updates.",
    stack: {
      frontend: ["React", "Mapbox GL JS", "Socket.IO", "Framer Motion"],
      backend: ["Python", "FastAPI", "Neo4j", "Redis Streams"],
      ai: ["Graph Neural Networks (PyG)", "BERT (fine-tuned)", "Twitter API v2", "Spacy NER", "Dijkstra (modified)"],
      infra: ["AWS ECS", "Neo4j AuraDB", "ElastiCache", "CloudFront"],
    },
    takeaways: [
      { title: "Social media is 15–30 minutes ahead of official feeds", detail: "Geo-tagged tweets mentioning 'fire,' 'blocked road,' or 'evacuation' provided situational awareness faster than any official channel during their simulation." },
      { title: "Graph databases are purpose-built for routing", detail: "Neo4j's native graph traversal computed shortest paths across 50k road segments in 200ms. The same query in PostgreSQL took 8 seconds." },
      { title: "GNNs predict congestion, not just react to it", detail: "By modeling the road network as a graph, their GNN could predict where bottlenecks would form 10–15 minutes before they happened, enabling preemptive rerouting." },
      { title: "Personalized routes save more lives", detail: "Not everyone should take the same route. Their system accounted for vehicle type (RV vs. car), passenger count, and proximity to shelters — distributing traffic load across multiple escape routes." },
      { title: "Simulate real disasters for maximum impact", detail: "Replaying the Maui wildfire with real data made the presentation impossible to dismiss as theoretical. Historical disaster data is publicly available from NOAA and FEMA." },
    ],
    teamSize: 5,
    buildTime: "48 hours",
    hackathonTips: [
      "Download OpenStreetMap road network data for your target area before the hackathon. Use osm2pgrouting or osmnx to import it into your database.",
      "Neo4j has a free cloud tier (AuraDB Free) that handles 50k nodes — enough for a city-scale demo. Set it up beforehand.",
      "Twitter/X Academic Research API access takes 1–2 weeks to approve. Apply early or have a pre-collected dataset of disaster-related tweets ready.",
      "FEMA's historical disaster data (fema.gov/api) is free and includes geo-located incident reports. Perfect for training and simulation.",
      "Use Mapbox GL JS for animated route visualization — the line-gradient and line-dasharray properties create compelling 'route drawing' animations that captivate judges.",
    ],
    metrics: [
      { label: "Evacuation Time", value: "-34%" },
      { label: "Route Updates", value: "60s" },
      { label: "Hazard Detection", value: "15min ahead" },
      { label: "Road Segments", value: "50k" },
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

export function Platform() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);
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

      {/* Hero — Text Formation */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <TextFormation className="z-0" onComplete={handleFormationComplete} />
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
        <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 transition-all duration-1000 ${textFormed ? "opacity-100" : "opacity-0"}`}
          style={{ transitionDelay: "1200ms" }}>
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-cyan-500/30 animate-pulse" />
        </div>
      </section>

      {/* Below-the-fold content */}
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
                <p className="text-slate-600 mt-4 max-w-lg text-sm leading-relaxed">
                  Click any project to see the full breakdown — architecture, tech stack, why it won, and what you can learn for your next hackathon.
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

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
