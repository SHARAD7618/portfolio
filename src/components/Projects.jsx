import React, { useState } from "react";
import { 
  ExternalLink, FileText, Database, Server, 
  Cpu, Layout, Eye, Sparkles, BookOpen, UploadCloud, 
  X, CheckCircle, ChevronRight, Layers 
} from "lucide-react";

export default function Projects() {
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);

  return (
    <section id="projects" className="py-24 px-4 bg-bg-dark relative overflow-hidden">
      {/* Background radial flares */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-mono tracking-widest uppercase mb-2">// Featured Work</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            My <span className="text-gradient-rainbow">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Featured Project Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Laptop Mockup Box */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {/* The Laptop Body */}
            <div className="relative w-full max-w-[500px] aspect-[16/10] bg-zinc-900 rounded-t-2xl p-2.5 border-t border-l border-r border-white/20 shadow-[0_0_40px_rgba(0,245,255,0.15)] flex flex-col group">
              {/* Screen Inner */}
              <div className="relative w-full h-full bg-slate-950 rounded-lg overflow-hidden border border-white/5 flex flex-col justify-between p-3 select-none">
                {/* Screen Header Bar */}
                <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                  </div>
                  <div className="text-[9px] text-gray-500 font-mono bg-white/5 py-0.5 px-3 rounded-full border border-white/5">
                    ai-career-prep.vercel.app
                  </div>
                  <Sparkles size={10} className="text-accent animate-pulse" />
                </div>

                {/* Dashboard mock screen content */}
                <div className="flex-1 flex flex-col justify-between text-left space-y-2">
                  {/* Dashboard top cards */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-white/5 border border-white/5 rounded p-1.5 text-center">
                      <p className="text-[7px] text-gray-400 uppercase font-mono">Simulated Interview</p>
                      <p className="text-[10px] font-bold text-primary mt-0.5">85% Score</p>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded p-1.5 text-center">
                      <p className="text-[7px] text-gray-400 uppercase font-mono">Skill Gaps</p>
                      <p className="text-[10px] font-bold text-accent mt-0.5">2 Found</p>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded p-1.5 text-center">
                      <p className="text-[7px] text-gray-400 uppercase font-mono">Roadmap</p>
                      <p className="text-[10px] font-bold text-secondary mt-0.5">5 Nodes</p>
                    </div>
                  </div>

                  {/* Mock Questionnaire widget */}
                  <div className="flex-1 bg-white/3 border border-white/5 rounded-lg p-2 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[8px] font-mono text-accent">Question 1 of 5</span>
                        <span className="text-[7px] bg-primary/10 text-primary py-0.2 px-1.5 rounded uppercase font-mono">Grok API</span>
                      </div>
                      <p className="text-[9px] text-gray-300 font-medium leading-tight">
                        Explain how virtualization differs from containerization in REST architectures?
                      </p>
                    </div>
                    {/* Mock inputs */}
                    <div className="space-y-1 mt-1">
                      <div className="bg-white/5 border border-white/5 rounded p-1 text-[8px] text-gray-400">
                        Containers share the host kernel, whereas virtual machines...
                      </div>
                      <div className="flex justify-end">
                        <button className="text-[7px] bg-accent/80 hover:bg-accent text-slate-950 font-bold px-2 py-0.5 rounded">
                          Submit Answer
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Camera notch */}
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center">
                  <span className="w-0.5 h-0.5 rounded-full bg-blue-500"></span>
                </div>
              </div>
            </div>

            {/* Laptop Base Plate */}
            <div className="relative w-[114%] max-w-[570px] h-[14px] bg-zinc-800 rounded-b-2xl shadow-[0_15px_30px_rgba(0,0,0,0.6)] flex items-center justify-center border-b-2 border-zinc-900">
              {/* Opener Notch */}
              <div className="w-16 h-[3px] bg-zinc-900 rounded-b-md absolute top-0"></div>
            </div>
          </div>

          {/* Project Details */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono">
              <Layers size={12} />
              Featured Project
            </div>

            <h3 className="text-3xl md:text-4xl font-extrabold text-white">
              AI-Powered Career Prep Platform
            </h3>

            <p className="text-gray-300 leading-relaxed">
              A comprehensive career development dashboard designed to help developers identify tech gaps and generate tailored interviews. Users paste target Job Descriptions and their resume to pinpoint real-world skill gaps, generate customized interview questions using the Grok API, and receive a structural learning roadmap to close identified gaps.
            </p>

            {/* Core Tech badging */}
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 text-xs font-mono rounded-lg bg-white/5 border border-white/5 text-gray-300">React.js</span>
              <span className="px-3 py-1 text-xs font-mono rounded-lg bg-white/5 border border-white/5 text-gray-300">Node.js</span>
              <span className="px-3 py-1 text-xs font-mono rounded-lg bg-white/5 border border-white/5 text-gray-300">Express.js</span>
              <span className="px-3 py-1 text-xs font-mono rounded-lg bg-white/5 border border-white/5 text-gray-300">MongoDB</span>
              <span className="px-3 py-1 text-xs font-mono rounded-lg bg-white/5 border border-white/5 text-primary font-bold">Grok API</span>
              <span className="px-3 py-1 text-xs font-mono rounded-lg bg-white/5 border border-white/5 text-accent">Vercel & Render</span>
            </div>

            {/* Architecture Preview widget */}
            <div className="p-4 rounded-xl border border-white/5 bg-white/3 space-y-2">
              <p className="text-xs uppercase font-mono text-gray-400 font-bold tracking-widest">// Deployment Flow</p>
              <div className="flex items-center gap-2 text-xs font-mono text-gray-300">
                <span className="text-primary font-medium">React (Vercel)</span>
                <ChevronRight size={14} className="text-gray-600" />
                <span className="text-secondary font-medium">Express (Render)</span>
                <ChevronRight size={14} className="text-gray-600" />
                <span className="text-accent font-medium">Grok API + MongoDB</span>
              </div>
            </div>

            {/* Action Button cluster */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="https://ai-interview-platform-gamma-woad.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl font-bold bg-primary text-slate-950 hover:bg-primary/90 hover:scale-105 transition-all shadow-lg shadow-primary/10 flex items-center gap-2 cursor-pointer"
              >
                <ExternalLink size={18} />
                Live Demo
              </a>
              
              <a
                href="https://ai-interview-platform-gamma-woad.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl font-bold bg-white/5 border border-white/10 hover:bg-white/10 text-white flex items-center gap-2 transition-colors cursor-pointer"
              >
                <svg 
                  viewBox="0 0 24 24" 
                  width="18" 
                  height="18" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  fill="none" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
                GitHub Code
              </a>

              <button
                onClick={() => setCaseStudyOpen(true)}
                className="px-6 py-3.5 rounded-xl font-bold bg-white/5 border border-white/10 hover:border-secondary hover:bg-secondary/5 text-gray-200 flex items-center gap-2 transition-all cursor-pointer"
              >
                <BookOpen size={18} className="text-secondary" />
                Read Case Study
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Case Study Modal Dialog Overlay */}
      {caseStudyOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          {/* Modal Container */}
          <div className="relative w-full max-w-4xl rounded-2xl glass-panel border border-white/10 overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 flex flex-col max-h-[85vh]">
            
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-black/40">
              <div>
                <span className="text-[10px] text-accent font-mono uppercase tracking-widest">// Technical Case Study</span>
                <h4 className="text-xl md:text-2xl font-bold text-white mt-1">AI-Powered Career Prep Platform</h4>
              </div>
              <button 
                onClick={() => setCaseStudyOpen(false)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-8 text-left text-gray-300">
              
              {/* Architecture Diagram */}
              <div className="space-y-3">
                <h5 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-primary rounded-full"></span>
                  System Architecture Diagram
                </h5>
                <div className="font-mono text-xs p-4 rounded-xl bg-slate-950 border border-white/5 overflow-x-auto text-primary whitespace-pre leading-relaxed select-text">
{`+-------------------------------------------------------------+
|                     REACT FRONTEND (Vercel)                 |
| - Custom Dashboard   - Resume PDF Upload    - Responsive UI |
+------------------------------+------------------------------+
                               |
                   JSON REST   |   (POST/GET Requests)
                   API Calls   |
                               v
+-------------------------------------------------------------+
|                     NODE & EXPRESS BACKEND (Render)          |
| - Router & Middleware   - Grok LLM Service   - DB Models     |
+----------------------+----------------------+---------------+
                       |                      |
                       |                      |
                       v                      v
+------------------------------+      +-----------------------+
|        MONGODB ATLAS         |      |     GROK API (LLM)    |
| - Users / Resumes            |      | - Question Generator  |
| - Roadmap Trees / Skill Gaps |      | - Roadmap Prompting   |
+------------------------------+      +-----------------------+`}
                </div>
              </div>

              {/* Technical Implementation details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Challenges & Solutions */}
                <div className="space-y-4">
                  <h5 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-secondary rounded-full"></span>
                    Challenges & Solutions
                  </h5>
                  <div className="space-y-3 text-sm">
                    <div className="p-3 bg-white/3 border border-white/5 rounded-lg">
                      <p className="font-bold text-primary text-xs uppercase mb-1">1. Grok API Latency</p>
                      <p className="text-xs text-gray-400">
                        Generating roadmap trees and tailored questions took 6-8s, causing UX freeze.
                      </p>
                      <p className="text-xs text-accent mt-1">
                        <strong>Solution:</strong> Implemented loading skeletons and progress bars with step indicators on the React frontend, along with Node.js response caching where suitable.
                      </p>
                    </div>

                    <div className="p-3 bg-white/3 border border-white/5 rounded-lg">
                      <p className="font-bold text-primary text-xs uppercase mb-1">2. Multi-Part Resume Parsing</p>
                      <p className="text-xs text-gray-400">
                        Extracting raw text from various PDF resume layouts caused inconsistencies during LLM comparison.
                      </p>
                      <p className="text-xs text-accent mt-1">
                        <strong>Solution:</strong> Created a custom parsing middleware on the backend to clean, tokenize, and structured-format resume payloads before passing them to the Grok prompting engine.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Features Deep-Dive */}
                <div className="space-y-4">
                  <h5 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-accent rounded-full"></span>
                    Platform Features Deep-Dive
                  </h5>
                  <ul className="space-y-2.5 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-accent shrink-0 mt-0.5" />
                      <div>
                        <strong>Interview Question Generator:</strong> Maps raw text from a target Job Description, parsing exact skills, and calls Grok LLM to generate custom situational questions.
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-accent shrink-0 mt-0.5" />
                      <div>
                        <strong>Skill Gap Analysis:</strong> Compares target skills extracted from the JD against user resume credentials to identify exact learning gaps.
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-accent shrink-0 mt-0.5" />
                      <div>
                        <strong>Learning Roadmap Creator:</strong> Generates a structured SVG/HTML step-by-step roadmap indicating topics, resources, and timeline estimations.
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-accent shrink-0 mt-0.5" />
                      <div>
                        <strong>Vercel & Render Integration:</strong> Uses environment variable vaults and CORS whitelist protection to establish secure cross-domain credentials between the clients.
                      </div>
                    </li>
                  </ul>
                </div>

              </div>

            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/5 flex justify-end bg-black/40">
              <button
                onClick={() => setCaseStudyOpen(false)}
                className="px-6 py-2.5 bg-primary text-slate-950 font-bold rounded-xl hover:bg-primary/90 transition-all cursor-pointer text-sm"
              >
                Close Case Study
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
