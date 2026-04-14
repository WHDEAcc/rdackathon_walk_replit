import React, { useState } from 'react';
import { 
  Search, ArrowRight, Zap, Globe, HeartPulse, Brain, 
  Cpu, Lock, Shield, Play, Code, Terminal, Trophy,
  Users, MapPin, Calendar, Mail, Github, Twitter, Linkedin
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const FEATURED_PROJECTS = [
  {
    id: 1,
    title: "MedVision AI",
    description: "Real-time medical image analysis for rural diagnostics. Achieved 99.4% accuracy in early tumor detection on edge devices.",
    track: "Health",
    winner: "HackMIT 2025",
    image: "/__mockup/images/project-medvision.png",
    tags: ["Computer Vision", "PyTorch", "Edge AI"]
  },
  {
    id: 2,
    title: "ClimateOS",
    description: "AI-powered carbon footprint optimizer using satellite data to monitor and predict deforestation events.",
    track: "Climate Tech",
    winner: "ETH Zurich Hack 2025",
    image: "/__mockup/images/project-climateos.png",
    tags: ["Geospatial AI", "TensorFlow", "Earth Engine"]
  },
  {
    id: 3,
    title: "LinguaFlow",
    description: "Real-time sign language to speech translator using computer vision, bridging the communication gap seamlessly.",
    track: "Accessibility",
    winner: "MLH Global Hack 2025",
    image: "/__mockup/images/project-linguaflow.png",
    tags: ["Pose Estimation", "NLP", "React Native"]
  },
  {
    id: 4,
    title: "EduMentor",
    description: "Personalized learning AI that adapts to neurodivergent students, modifying lesson plans in real-time based on engagement.",
    track: "EdTech",
    winner: "AI4Good 2025",
    image: null,
    tags: ["LLM", "Reinforcement Learning"]
  },
  {
    id: 5,
    title: "NeuralFarm",
    description: "Crop disease detection with drone imagery and edge ML, reducing pesticide use by 40% in test farms.",
    track: "Agriculture",
    winner: "AgriHack 2026",
    image: null,
    tags: ["Computer Vision", "IoT", "DroneKit"]
  },
  {
    id: 6,
    title: "SafeRoute",
    description: "AI disaster evacuation route optimizer that dynamically adjusts to changing hazards and traffic conditions.",
    track: "Security",
    winner: "Crisis Tech Summit 2026",
    image: null,
    tags: ["Graph Neural Networks", "Real-time Processing"]
  },
  {
    id: 7,
    title: "CodeMentor Pro",
    description: "LLM-powered code review and teaching assistant that explains architectural flaws rather than just fixing syntax.",
    track: "Developer Tools",
    winner: "CodeHack 2026",
    image: null,
    tags: ["LLM Agents", "AST Parsing"]
  },
  {
    id: 8,
    title: "BioScan Vision",
    description: "Portable AI pathogen detection from phone cameras combined with custom micro-lens attachments.",
    track: "Health",
    winner: "HealthHack 2026",
    image: null,
    tags: ["Microscopy", "Few-shot Learning"]
  }
];

const CATEGORIES = [
  { name: "Healthcare AI", icon: HeartPulse, count: 245 },
  { name: "Climate Tech", icon: Globe, count: 182 },
  { name: "EdTech", icon: Brain, count: 156 },
  { name: "Developer Tools", icon: Code, count: 310 },
  { name: "Agriculture", icon: Zap, count: 94 },
  { name: "Security & Safety", icon: Shield, count: 128 },
];

const LEARNING_STEPS = [
  {
    number: "01",
    title: "Deconstruct the Architecture",
    description: "Read the technical write-ups. Understand why teams chose specific models, databases, and frameworks over others."
  },
  {
    number: "02",
    title: "Clone & Run Locally",
    description: "Access the open-source repositories. Follow our curated setup guides to get the winning projects running on your machine."
  },
  {
    number: "03",
    title: "Experiment & Tweak",
    description: "Change the parameters. Swap out the LLM. See how the application behaves when you push its boundaries."
  },
  {
    number: "04",
    title: "Build Your Extension",
    description: "Take inspiration and build your own feature on top of the base project. Submit it back to the community."
  }
];

export function Platform() {
  return (
    <div className="min-h-screen bg-[#060b14] text-slate-300 font-sans selection:bg-cyan-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#060b14]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-cyan-400" />
            <span className="text-white font-display font-bold text-xl tracking-tight">HackAI<span className="text-cyan-400">.</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#" className="text-white hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Learning Paths</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Hackathons</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Community</a>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-slate-300 hover:text-white hidden sm:inline-flex">Sign In</Button>
            <Button className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold border-0">Submit Project</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/hero-bg.png" 
            alt="Futuristic AI Lab" 
            className="w-full h-full object-cover opacity-20 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060b14]/50 via-[#060b14]/80 to-[#060b14]"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] opacity-50"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            2026 Hackathon Season Open
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight leading-[1.1] max-w-4xl mb-6">
            The Hall of Fame for <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">AI Innovation.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
            Discover, learn, and build upon the most extraordinary AI hackathon projects from brilliant minds around the world. Don't just admire—deconstruct and learn.
          </p>
          
          <div className="w-full max-w-2xl relative mb-12 group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
            </div>
            <Input 
              type="text" 
              placeholder="Search projects, technologies, or tracks..." 
              className="w-full h-14 pl-12 pr-32 bg-[#0a1122]/80 border-slate-700/50 text-white placeholder:text-slate-500 rounded-2xl focus-visible:ring-cyan-500/50 focus-visible:border-cyan-500 text-lg shadow-2xl shadow-cyan-900/10"
            />
            <div className="absolute inset-y-2 right-2">
              <Button className="h-full rounded-xl bg-white text-slate-900 hover:bg-slate-200 font-semibold px-6">
                Explore
              </Button>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-slate-500">
            <span className="flex items-center gap-2"><Trophy className="w-4 h-4 text-amber-400" /> 1,200+ Winning Projects</span>
            <span className="flex items-center gap-2"><Terminal className="w-4 h-4 text-green-400" /> Open Source Code</span>
            <span className="flex items-center gap-2"><Brain className="w-4 h-4 text-violet-400" /> Technical Write-ups</span>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-b border-white/5 bg-[#0a1122]/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-display font-bold text-white">4.5k+</span>
              <span className="text-sm text-slate-500 font-medium uppercase tracking-wider">Projects Analyzed</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-display font-bold text-white">120+</span>
              <span className="text-sm text-slate-500 font-medium uppercase tracking-wider">Countries Represented</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-display font-bold text-white">18k</span>
              <span className="text-sm text-slate-500 font-medium uppercase tracking-wider">Active Learners</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-display font-bold text-white">$5M+</span>
              <span className="text-sm text-slate-500 font-medium uppercase tracking-wider">Prize Money Tracked</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Featured Innovations</h2>
              <p className="text-slate-400 max-w-2xl">The most technically impressive and socially impactful projects from recent top-tier hackathons. Hand-picked for their architecture and execution.</p>
            </div>
            <Button variant="outline" className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 shrink-0">
              View All Projects <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_PROJECTS.slice(0, 6).map((project, i) => (
              <Card key={project.id} className={`bg-[#0a1122] border-slate-800/60 overflow-hidden hover:border-cyan-500/30 transition-all duration-300 group flex flex-col ${i === 0 ? 'md:col-span-2 lg:col-span-2' : ''}`}>
                {project.image ? (
                  <div className="relative h-48 md:h-64 overflow-hidden bg-slate-900">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a1122] to-transparent z-10"></div>
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <Badge className="absolute top-4 left-4 z-20 bg-black/50 backdrop-blur-md border-white/10 text-white">
                      {project.winner}
                    </Badge>
                  </div>
                ) : (
                  <div className="h-48 relative bg-gradient-to-br from-slate-800/50 to-[#0a1122] p-6 border-b border-slate-800/60 flex items-start justify-between">
                    <Badge className="bg-slate-800 border-slate-700 text-slate-300">{project.winner}</Badge>
                    <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center border border-white/5">
                      <Code className="w-6 h-6 text-slate-500" />
                    </div>
                  </div>
                )}
                
                <CardHeader className="relative z-20 pt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-cyan-400 border-cyan-500/20 bg-cyan-500/5">{project.track}</Badge>
                  </div>
                  <CardTitle className="text-2xl font-display font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium px-2 py-1 rounded-md bg-slate-800/50 text-slate-300 border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="pt-4 border-t border-slate-800/60 flex justify-between items-center bg-[#060b14]/50">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(n => (
                      <div key={n} className="w-8 h-8 rounded-full bg-slate-700 border-2 border-[#0a1122] flex items-center justify-center text-xs font-bold text-white">
                        {String.fromCharCode(64 + n)}
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 gap-2">
                    Study Project <ArrowRight className="w-4 h-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories / Tracks */}
      <section className="py-24 bg-[#0a1122]/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Browse by Domain</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Explore how AI is being applied to solve specific industry challenges.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.name} className="group cursor-pointer">
                  <div className="p-6 rounded-2xl bg-[#0a1122] border border-slate-800/60 flex flex-col items-center justify-center gap-4 hover:border-violet-500/30 hover:bg-slate-800/30 transition-all">
                    <div className="w-14 h-14 rounded-full bg-slate-800/80 flex items-center justify-center group-hover:bg-violet-500/20 group-hover:text-violet-400 text-slate-400 transition-colors">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-white font-medium text-sm mb-1">{category.name}</h3>
                      <p className="text-xs text-slate-500">{category.count} projects</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-cyan-900/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <Badge className="bg-violet-500/10 text-violet-400 border-violet-500/20 mb-6">Learning Methodology</Badge>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                Don't just copy code. <br />
                <span className="text-slate-500">Understand the system.</span>
              </h2>
              <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                We bridge the gap between reading about a cool project on Twitter and actually understanding how it works under the hood. Our platform provides structured learning paths for top hackathon projects.
              </p>
              
              <Button className="bg-white text-slate-900 hover:bg-slate-200 font-semibold h-12 px-8 rounded-xl shadow-lg shadow-white/5">
                Start Learning Now
              </Button>
            </div>
            
            <div className="lg:w-1/2 w-full">
              <div className="space-y-6">
                {LEARNING_STEPS.map((step, idx) => (
                  <div key={step.number} className="flex gap-6 group">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center text-slate-500 font-display font-bold group-hover:border-cyan-400 group-hover:text-cyan-400 group-hover:bg-cyan-500/10 transition-colors bg-[#0a1122]">
                        {step.number}
                      </div>
                      {idx !== LEARNING_STEPS.length - 1 && (
                        <div className="w-px h-full bg-slate-800 my-2"></div>
                      )}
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

      {/* Top Teams / Builders Spotlight */}
      <section className="py-24 bg-[#0a1122]/80 border-y border-white/5 relative">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-violet-600/10 blur-[100px] rounded-full pointer-events-none -translate-y-1/2"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Meet the Builders</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">The brilliant minds behind the most innovative projects.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Team Synapse", project: "MedVision AI", role: "Stanford / MIT", desc: "Built a diagnostic tool over a weekend that outperformed commercial baselines in edge cases." },
              { name: "EcoLogic", project: "ClimateOS", role: "ETH Zurich", desc: "Pioneered a novel way to compress satellite imagery models to run on consumer hardware." },
              { name: "Sarah Chen", project: "Solo Hacker", role: "Independent", desc: "Won 4 major hackathons in 2025 by focusing purely on agentic workflows and local models." }
            ].map((team, i) => (
              <div key={i} className="bg-[#060b14] border border-slate-800 p-8 rounded-3xl hover:border-slate-600 transition-colors">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex -space-x-4">
                    {[1,2].map(n => (
                      <div key={n} className="w-12 h-12 rounded-full border-2 border-[#060b14] bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center shadow-lg">
                        <Users className="w-5 h-5 text-slate-400" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">{team.name}</h3>
                    <p className="text-cyan-400 text-sm font-medium">{team.project}</p>
                  </div>
                </div>
                <p className="text-slate-400 mb-6 text-sm leading-relaxed">"{team.desc}"</p>
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <MapPin className="w-4 h-4" /> {team.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Hackathons */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Upcoming Events</h2>
              <p className="text-slate-400 max-w-2xl">Ready to build? Find your next challenge and team.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              { name: "AGI Hack SF", date: "Oct 12-14, 2026", location: "San Francisco, CA", prize: "$50k" },
              { name: "Global AI for Good", date: "Nov 05-07, 2026", location: "Virtual", prize: "$25k" },
              { name: "European LLM Summit", date: "Nov 18-20, 2026", location: "Berlin / Virtual", prize: "€30k" },
              { name: "AgentHack Winter", date: "Dec 02-04, 2026", location: "New York, NY", prize: "$100k" },
            ].map((event, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-[#0a1122] border border-slate-800/60 rounded-2xl hover:bg-slate-800/40 transition-colors gap-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{event.name}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {event.date}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {event.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-2">
                  <span className="text-cyan-400 font-bold bg-cyan-500/10 px-3 py-1 rounded-full text-sm border border-cyan-500/20">{event.prize}</span>
                  <Button size="sm" className="bg-white text-slate-900 hover:bg-slate-200">Register</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1122] to-[#060b14] z-0"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div className="w-20 h-20 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-8 rotate-12">
            <Terminal className="w-10 h-10 text-cyan-400 -rotate-12" />
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Join the Innovation Lab</h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Get weekly deep-dives into winning architectures, code snippets, and early access to upcoming hackathons.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <Input 
                type="email" 
                placeholder="developer@example.com" 
                className="w-full h-14 pl-12 bg-slate-900 border-slate-700 focus-visible:ring-cyan-500 rounded-xl text-white text-lg"
              />
            </div>
            <Button className="h-14 px-8 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-xl text-lg">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#060b14] py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-slate-500" />
              <span className="text-white font-display font-bold text-xl tracking-tight text-slate-300">HackAI<span className="text-slate-600">.</span></span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-600 border-t border-slate-800/60 pt-8">
            <p>© 2026 HackAI Learning Platform. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-slate-300">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300">Terms of Service</a>
              <a href="#" className="hover:text-slate-300">Code of Conduct</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Platform;