import React from "react";
import { X, Printer, Download, Mail, Phone, Globe } from "lucide-react";

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/85 backdrop-blur-md no-print">
      
      {/* Styles for clean PDF printing */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          /* Hide all browser artifacts and site sections */
          body * {
            visibility: hidden !important;
          }
          /* Show only the resume area */
          #resume-print-content, #resume-print-content * {
            visibility: visible !important;
          }
          #resume-print-content {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            background: white !important;
            color: black !important;
            padding: 0 !important;
            margin: 0 !important;
            box-shadow: none !important;
            border: none !important;
          }
          /* Clean styling for links & separators */
          .print-line-sep {
            border-color: #333 !important;
          }
          .print-text-dark {
            color: #000 !important;
          }
          .print-text-muted {
            color: #444 !important;
          }
        }
      `}} />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl rounded-2xl glass-panel border border-white/10 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Modal Action Header (Excluded from Print) */}
        <div className="p-4 border-b border-white/5 flex justify-between items-center bg-black/40 no-print">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-accent"></span>
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider">Interactive Resume Viewer</h4>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-primary text-slate-950 font-bold rounded-xl hover:bg-primary/90 transition-all flex items-center gap-1.5 text-xs cursor-pointer"
            >
              <Printer size={14} />
              Print / Save PDF
            </button>
            
            <button 
              onClick={onClose}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Resume Sheet */}
        <div className="flex-1 overflow-y-auto p-6 md:p-12 bg-slate-950 text-gray-300">
          
          {/* Printable resume content box */}
          <div 
            id="resume-print-content" 
            className="w-full max-w-3xl mx-auto bg-white text-slate-900 p-8 md:p-12 rounded-xl shadow-xl space-y-8 select-text"
          >
            
            {/* Header / Contacts */}
            <div className="text-center space-y-3">
              <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900 tracking-tight uppercase print-text-dark">
                Sharad Tiwari
              </h1>
              
              <p className="text-sm md:text-base font-semibold text-blue-700 uppercase tracking-widest font-mono print-text-muted">
                Frontend & Full-Stack JavaScript Developer
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-600 border-t border-b border-gray-200 py-3 print-line-sep">
                <span className="flex items-center gap-1.5 font-medium">
                  <Globe size={12} className="text-gray-400" />
                  India
                </span>
                <span>|</span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Phone size={12} className="text-gray-400" />
                  7618912633
                </span>
                <span>|</span>
                <a href="mailto:hsharadtiwari12@gmail.com" className="flex items-center gap-1.5 font-medium hover:text-blue-600">
                  <Mail size={12} className="text-gray-400" />
                  hsharadtiwari12@gmail.com
                </a>
                <span>|</span>
                <span className="font-mono text-gray-500">Project Portfolio</span>
              </div>
            </div>

            {/* Career Objective */}
            <div className="space-y-2">
              <h2 className="text-xs uppercase font-mono tracking-widest font-extrabold text-blue-900 border-b-2 border-blue-900 pb-1.5 print-text-dark print-line-sep">
                Career Objective
              </h2>
              <p className="text-xs text-gray-700 leading-relaxed font-sans text-justify">
                Full-stack JavaScript developer experienced in building and independently deploying production applications end-to-end using React.js, Node.js, Express.js, and MongoDB. Comfortable using AI coding tools (Claude, GitHub Copilot) to speed up development, write clean maintainable code, and integrate third-party APIs. Looking to contribute to a team building and shipping web applications, tools, and automation workflows from idea to deployment.
              </p>
            </div>

            {/* Technical Skills */}
            <div className="space-y-2">
              <h2 className="text-xs uppercase font-mono tracking-widest font-extrabold text-blue-900 border-b-2 border-blue-900 pb-1.5 print-text-dark print-line-sep">
                Technical Skills
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-gray-700 list-disc pl-4 font-sans">
                <li><strong>Languages:</strong> JavaScript (ES6+), Python, HTML5, CSS3</li>
                <li><strong>Frontend:</strong> React.js, Tailwind CSS, responsive UI development</li>
                <li><strong>Backend:</strong> Node.js, Express.js, RESTful API design</li>
                <li><strong>Database:</strong> MongoDB (Mongoose)</li>
                <li><strong>AI Tools & Integration:</strong> Claude, GitHub Copilot, ChatGPT, Grok API, prompt engineering, LLM-powered app development</li>
                <li><strong>Deployment & DevOps:</strong> Vercel, Render, Git, GitHub, environment configuration, CORS</li>
                <li><strong>Tools:</strong> VS Code, npm, Postman, JSON, REST APIs</li>
              </ul>
            </div>

            {/* Projects */}
            <div className="space-y-4">
              <h2 className="text-xs uppercase font-mono tracking-widest font-extrabold text-blue-900 border-b-2 border-blue-900 pb-1.5 print-text-dark print-line-sep">
                Projects
              </h2>
              
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-sm font-extrabold text-slate-800 print-text-dark">
                    AI-Powered Career Prep Platform | <span className="font-medium text-xs text-gray-600">Full-Stack (MERN + Grok API)</span>
                  </h3>
                  <span className="text-[10px] font-mono font-semibold text-blue-700 print-text-muted">Live Project</span>
                </div>
                <p className="text-[10px] font-mono text-blue-600 font-semibold mb-2">
                  Live URL: ai-interview-platform-gamma-woad.vercel.app
                </p>
                <ul className="space-y-1 text-xs text-gray-700 list-disc pl-4 font-sans text-justify">
                  <li>Built a full-stack platform that parses a target job description and generates tailored interview questions based on the role's actual requirements, using the Grok API for AI-driven content generation.</li>
                  <li>Analyzes the user's current skill set against the job description to pinpoint specific skill gaps, and generates a personalized, actionable learning roadmap to close them.</li>
                  <li>Designed the React.js frontend for a smooth, responsive user experience and the Express.js/Node.js backend to handle JD parsing, LLM prompting, and data flow.</li>
                  <li>Built and tested API integrations connecting the frontend, backend, and Grok API, handling request/response flow, error handling, and data formatting.</li>
                  <li>Independently deployed and hosted the application end-to-end: frontend on Vercel and backend on Render, handling environment configuration, CORS, and cross-service integration.</li>
                </ul>
              </div>
            </div>

            {/* Education */}
            <div className="space-y-2">
              <h2 className="text-xs uppercase font-mono tracking-widest font-extrabold text-blue-900 border-b-2 border-blue-900 pb-1.5 print-text-dark print-line-sep">
                Education
              </h2>
              <div className="flex justify-between items-baseline text-xs text-slate-800 font-sans">
                <div>
                  <strong className="print-text-dark">Bachelor of Computer Applications (BCA)</strong>
                  <p className="text-gray-600 font-medium">Dr. Ram Manohar Lohia Awadh University</p>
                </div>
                <span className="font-mono font-bold text-blue-700 print-text-muted">Graduated: 2026</span>
              </div>
            </div>

            {/* Core Strengths */}
            <div className="space-y-2">
              <h2 className="text-xs uppercase font-mono tracking-widest font-extrabold text-blue-900 border-b-2 border-blue-900 pb-1.5 print-text-dark print-line-sep">
                Core Strengths
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-gray-700 list-disc pl-4 font-sans">
                <li>Strong grasp of JavaScript fundamentals and MERN stack architecture</li>
                <li>Hands-on experience integrating AI APIs and using AI coding assistants</li>
                <li>Familiar with deploying full-stack applications on cloud platforms</li>
                <li>Solid understanding of RESTful APIs, JSON, and Postman testing</li>
                <li>Comfortable debugging issues and writing clean, maintainable code</li>
                <li>Fast learner, team player, and detail-oriented problem solver</li>
              </ul>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
