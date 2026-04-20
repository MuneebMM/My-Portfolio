/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Terminal as TerminalIcon, 
  Cpu, 
  Database, 
  Code2, 
  Layers, 
  ChevronRight,
  BrainCircuit,
  Settings,
  ShieldCheck,
  MessageSquare
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---
interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  github: string;
  category: 'MLOps' | 'RAG' | 'Agent' | 'Data';
}

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
    <div className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-2xl">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-[#3B82F6] flex items-center justify-center font-mono text-[#0A0A0B] font-bold">M</div>
        <span className="font-mono text-white font-medium tracking-tight">MUNEEB.AI</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        <a href="#projects" className="hover:text-[#3B82F6] transition-colors">PROJECTS</a>
        <a href="#stack" className="hover:text-[#3B82F6] transition-colors">STACK</a>
        <a href="#learning" className="hover:text-[#3B82F6] transition-colors">LEARNING</a>
        <a href="#contact" className="px-4 py-2 bg-white text-[#0A0A0B] rounded-lg hover:bg-[#3B82F6] transition-all duration-300">CONTACT</a>
      </div>
    </div>
  </nav>
);

const SectionHeading = ({ children, icon: Icon, subtitle }: { children: React.ReactNode, icon: any, subtitle?: string }) => (
  <div className="mb-12">
    <div className="flex items-center gap-3 mb-2">
      <Icon className="w-6 h-6 text-[#3B82F6]" />
      <h2 className="text-3xl font-bold text-white tracking-tight">{children}</h2>
    </div>
    {subtitle && <p className="text-slate-500 font-mono text-sm max-w-2xl">{subtitle}</p>}
  </div>
);

const ProjectCard = ({ project }: { project: Project }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="group relative glass p-6 rounded-3xl overflow-hidden flex flex-col h-full bg-white/[0.02] hover:bg-white/[0.04] transition-all border border-white/5 active:border-[#3B82F6]/30"
  >
    <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
      <a href={project.github} target="_blank" rel="noreferrer">
        <Github className="w-6 h-6 text-white cursor-pointer hover:text-[#3B82F6]" />
      </a>
    </div>
    <div className="mb-4">
      <span className="text-[10px] font-mono px-2.5 py-1 bg-[#3B82F6]/10 text-[#3B82F6] rounded-full border border-[#3B82F6]/20 uppercase tracking-widest font-bold">
        {project.category}
      </span>
    </div>
    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#3B82F6] transition-colors">{project.title}</h3>
    <p className="text-slate-400 text-sm mb-6 leading-relaxed line-clamp-4 font-medium italic">
      {project.description}
    </p>
    <div className="flex flex-wrap gap-2 mt-auto">
      {project.stack.slice(0, 4).map(s => (
        <span key={s} className="text-[10px] font-mono px-2 py-1 bg-white/5 text-slate-500 rounded-md border border-white/10 italic">
          {s}
        </span>
      ))}
      {project.stack.length > 4 && <span className="text-[10px] font-mono text-slate-600">+{project.stack.length - 4} More</span>}
    </div>
  </motion.div>
);

const Terminal = () => {
  const [lines, setLines] = useState<string[]>([]);
  const baseLines = [
    "> Initialize AI_Portfolio_Session...",
    "> Fetching identity: MUNEEB_MOMIN",
    "> Target: ASPIRING_AI_ENGINEER",
    "> Status: READY_FOR_DEPLOYMENT",
    "> Locating projects in GitHub/MuneebMM...",
    "> Analyzing RAG architectures...",
    "> Optimizing MLOps pipelines...",
    "> Done. Rendering interface..."
  ];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < baseLines.length) {
        setLines(prev => [...prev, baseLines[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative group">
      {/* Monitor Frame / Bezel */}
      <div className="bg-[#1A1A1B] p-3 rounded-2xl border-4 border-[#2A2A2B] shadow-[0_0_50px_rgba(0,0,0,0.5)] transform transition-transform duration-500 group-hover:rotate-1">
        
        {/* Screen Area */}
        <div className="bg-[#0A0A0B] rounded-lg border border-black p-4 font-mono text-[12px] leading-relaxed h-[320px] flex flex-col shadow-inner overflow-hidden relative">
          {/* CRT effect overlay */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_100%),linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%]" />
          
          <div className="flex-1 overflow-auto space-y-1 scrollbar-hide relative z-0">
            {lines.map((l, i) => (
              <div key={i} className="flex gap-2">
                <span className="text-[#3B82F6] opacity-50">$</span>
                <span className="text-slate-400 italic font-medium">{l}</span>
              </div>
            ))}
            <div className="flex gap-2 items-center">
              <span className="text-[#3B82F6] opacity-50">$</span>
              <motion.div 
                animate={{ opacity: [0, 1] }} 
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-2 h-4 bg-[#3B82F6] shadow-[0_0_8px_#3B82F6]"
              />
            </div>
          </div>

          {/* Glint on screen */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        </div>

        {/* Brand/Power area */}
        <div className="mt-3 flex justify-between items-center px-2">
          <div className="text-[8px] font-black tracking-[3px] text-slate-700">M-ULTRA PRO</div>
          <div className="flex gap-2 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] glow-blue" />
          </div>
        </div>
      </div>

      {/* Monitor Stand */}
      <div className="relative flex flex-col items-center -mt-1">
        <div className="w-24 h-12 bg-[#2A2A2B] rounded-b-xl border-x-4 border-b-4 border-[#1A1A1B]" />
        <div className="w-48 h-3 bg-[#1A1A1B] rounded-full -mt-2 shadow-2xl" />
      </div>
    </div>
  );
};

export default function App() {
  const projects: Project[] = [
    {
      id: '1',
      title: 'ML CI/CD Pipeline',
      description: 'End-to-end MLOps workflow automating scikit-learn model training, MLflow experiment tracking, and FastAPI deployment via GitHub Actions and Docker containers.',
      stack: ['scikit-learn', 'MLflow', 'FastAPI', 'Docker', 'GitHub Actions'],
      github: 'https://github.com/MuneebMM/ml-cicd-pipeline',
      category: 'MLOps'
    },
    {
      id: '2',
      title: 'Drift Detection System',
      description: 'Real-time model monitoring system using Evidently AI to detect data and concept drift, integrated with MLflow for visualization and alerting.',
      stack: ['Evidently AI', 'MLflow', 'FastAPI', 'Streamlit'],
      github: 'https://github.com/MuneebMM/model-monitoring-and--drift-detection-system',
      category: 'MLOps'
    },
    {
      id: '3',
      title: 'Document Intelligence Platform',
      description: 'Enterprise-grade Hybrid RAG for legal compliance. Implements LangGraph for orchestration, Qdrant for vector storage, and BM25 with Cohere reranking.',
      stack: ['PyMuPDF', 'Qdrant', 'BM25', 'Cohere', 'LangGraph', 'Docker'],
      github: 'https://github.com/MuneebMM',
      category: 'RAG'
    },
    {
      id: '4',
      title: 'Enterprise Knowledge RAG Agent',
      description: 'High-performance RAG pipeline for corporate data. Features deep tracing with LangSmith and performance metrics tracking with RAGAS evaluation.',
      stack: ['LangGraph', 'LangChain', 'Qdrant', 'FastAPI', 'LangSmith', 'RAGAS'],
      github: 'https://github.com/MuneebMM',
      category: 'Agent'
    },
    {
        id: '5',
        title: 'Deep Research Agent',
        description: 'Autonomous research agent utilizing Playwright for web crawling and LangGraph for complex iterative reasoning. Phase 7 end-to-end completed.',
        stack: ['LangGraph', 'Playwright', 'Qdrant', 'FastAPI', 'Streamlit'],
        github: 'https://github.com/MuneebMM/deep-research-agent',
        category: 'Agent'
    },
    {
        id: '6',
        title: 'MCP Agentic RAG',
        description: 'Scalable RAG system optimized for complex data ingestion using Firecrawl and high-performance vector retrieval via Qdrant.',
        stack: ['Firecrawl', 'Qdrant', 'LangGraph'],
        github: 'https://github.com/MuneebMM',
        category: 'RAG'
    }
  ];

  const techStack = [
    { category: 'LLM & Frameworks', items: ['LangChain', 'LangGraph', 'LlamaIndex', 'OpenAI', 'Anthropic', 'Cohere', 'Ollama'], icon: BrainCircuit },
    { category: 'Infrastructure', items: ['Qdrant', 'Docker', 'MLflow', 'Evidently AI', 'Pinecone', 'ChromaDB'], icon: Database },
    { category: 'MLOps', items: ['MLflow', 'Docker', 'GitHub Actions', 'CI/CD Pipelines'], icon: Settings },
    { category: 'Backend & Web', items: ['FastAPI', 'Streamlit', 'React', 'Vite', 'TailwindCSS'], icon: Code2 },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0B] selection:bg-[#3B82F6]/20 selection:text-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-5">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#3B82F6] rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-900 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/20 mb-6 font-mono text-[11px] text-[#3B82F6] font-semibold tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse" />
              HYDERABAD / REMOTE
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tight leading-[0.9]">
              MUNEEB <span className="text-[#3B82F6]">MOMIN</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 mb-8 max-w-lg leading-relaxed font-medium italic">
              Aspiring <span className="text-white font-semibold">AI & MLOps Engineer</span> building production-grade autonomous systems.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="px-8 py-4 bg-[#3B82F6] text-white font-bold rounded-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#3B82F6]/10">
                VIEW PROJECTS
              </a>
              <div className="flex items-center gap-2">
                <a href="https://github.com/MuneebMM" target="_blank" rel="noreferrer" className="p-4 glass rounded-xl hover:text-[#3B82F6] transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/muneeb-momin27/" target="_blank" rel="noreferrer" className="p-4 glass rounded-xl hover:text-[#3B82F6] transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block h-[450px]"
          >
            <Terminal />
          </motion.div>
        </div>
      </section>

      {/* Stats / Targets */}
      <section className="py-12 border-y border-white/5 bg-white/[0.01] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-3 gap-8">
            {[
                { label: 'ROLE TARGET', value: 'AI Engineer' },
                { label: 'STACK FOCUS', value: 'LangGraph, Qdrant' },
                { label: 'OPEN TO', value: 'Remote / Relocation' },
            ].map((stat, i) => (
                <div key={i} className="group italic border-l border-white/5 pl-6 first:border-0">
                    <span className="text-[10px] font-mono text-slate-600 uppercase tracking-[0.2em] font-bold">{stat.label}</span>
                    <p className="text-white font-medium text-lg leading-tight mt-1 group-hover:text-[#3B82F6] transition-colors">{stat.value}</p>
                </div>
            ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section id="stack" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <SectionHeading icon={Cpu} subtitle="Specialized toolkit for LLM orchestration and deployment infrastructure.">
            CORE SPECIALIZATION
          </SectionHeading>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map((stack, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                key={stack.category}
                className="glass p-6 rounded-2xl group hover:border-[#3B82F6]/30 transition-all bg-white/[0.01]"
              >
                <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/5 flex items-center justify-center mb-6 group-hover:bg-[#3B82F6]/10 transition-colors">
                    <stack.icon className="w-5 h-5 text-[#3B82F6]" />
                </div>
                <h4 className="text-white font-bold mb-4 tracking-tight uppercase text-xs font-mono text-[#3B82F6]">{stack.category}</h4>
                <div className="flex flex-wrap gap-2">
                  {stack.items.map(item => (
                    <span key={item} className="text-[11px] text-slate-500 hover:text-white transition-colors cursor-default font-mono border border-white/5 px-2 py-0.5 rounded bg-white/5">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section id="projects" className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            icon={Layers} 
            subtitle="Selected work focusing on autonomous agents, observability, and MLOps pipelines."
          >
            FEATURED PROJECTS
          </SectionHeading>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((p, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                key={p.id}
                className="h-full"
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Knowledge & Learning */}
      <section id="learning" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass rounded-[2rem] overflow-hidden grid lg:grid-cols-2 border border-white/5 shadow-2xl">
            <div className="p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-white/10">
              <SectionHeading icon={BrainCircuit} subtitle="Mastering the architectural patterns of modern AI.">
                SYSTEM KNOWLEDGE
              </SectionHeading>
              <div className="grid grid-cols-1 gap-6">
                {[
                  { title: 'Transformer Architectures', desc: 'Expertise in attention mechanisms, embedding strategy, and context management.' },
                  { title: 'Agentic Reasoning', desc: 'Implementing complex iterative reasoning via ReAct and planning-based agents.' },
                  { title: 'Reliability & Drift', desc: 'Using MLflow and Evidently AI to ensure production model stability.' },
                  { title: 'Advanced Retrieval', desc: 'Hybrid search experts utilizing Qdrant, BM25, and reranking pipelines.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <ChevronRight className="w-5 h-5 text-[#3B82F6] shrink-0 mt-1" />
                    <div>
                      <h5 className="text-white font-bold mb-1 italic">{item.title}</h5>
                      <p className="text-sm text-slate-500 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-12 lg:p-16 bg-[#3B82F6]/[0.02]">
              <SectionHeading icon={TerminalIcon} subtitle="Developing high-impact search automation tools.">
                CURRENT BUILD
              </SectionHeading>
              <div className="flex items-center justify-center h-48 border border-dashed border-white/10 rounded-2xl bg-white/[0.01]">
                <p className="text-slate-600 font-mono text-xs uppercase tracking-widest italic flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse" />
                  Building specialized AI agents...
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Status Bar */}
      <footer id="contact" className="py-12 px-6 border-t border-white/5 bg-[#0A0A0B]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-6 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                    <span>Python 3.11+ / Ubuntu Linux</span>
                    <span className="hidden md:inline">•</span>
                    <span>Ready for Remote / Relocation</span>
                </div>
                <div className="flex gap-4 mt-2">
                   <a href="https://github.com/MuneebMM" target="_blank" rel="noreferrer" className="text-xs font-mono text-slate-400 hover:text-white transition-colors">GITHUB ↗</a>
                   <a href="https://www.linkedin.com/in/muneeb-momin27/" target="_blank" rel="noreferrer" className="text-xs font-mono text-slate-400 hover:text-white transition-colors">LINKEDIN ↗</a>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 border border-emerald-500/20 bg-emerald-500/5 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[11px] text-emerald-400 font-bold uppercase tracking-wider font-mono">Status: Available for hire</span>
                </div>
                <a href="mailto:muneebmm007@gmail.com" className="px-6 py-2 bg-white text-[#0A0A0B] text-xs font-bold rounded-lg hover:bg-[#3B82F6] hover:text-white transition-all uppercase tracking-widest">
                    CONTACT
                </a>
            </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-12 py-4 border-t border-white/5 flex justify-between items-center opacity-20 text-[9px] font-mono tracking-[0.3em] uppercase">
            <span>© 2026 MUNEEB MOMIN CI/CD PORTFOLIO</span>
            <div className="flex gap-6">
                <span>V6.0_PROD</span>
                <span>SECURED_BY_JWT</span>
            </div>
        </div>
      </footer>
    </div>
  );
}

