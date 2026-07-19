import React, { useRef } from "react";
import { GraduationCap, Briefcase, Calendar, Award, Star, Settings } from "lucide-react";

export default function Timeline() {
  const timelineData = [
    {
      type: "education",
      title: "Bachelor of Computer Applications (BCA)",
      institution: "Dr. Ram Manohar Lohia Awadh University",
      period: "Completed 2026",
      details: "Focused on core programming, databases, MERN stack software architecture, and computer applications.",
      icon: <GraduationCap size={18} />,
      color: "#00F5FF"
    },
    {
      type: "experience",
      title: "AI Integration & API Workflows",
      institution: "Independent Work / Projects",
      period: "2025 - Present",
      details: "Built integrations connecting MERN client interfaces with Grok API and Claude API. Designed clean parsing structures and custom prompts for automated resume assessment and questionnaire generation.",
      icon: <Award size={18} />,
      color: "#00FFB2"
    },
    {
      type: "experience",
      title: "Full-Stack JavaScript Development",
      institution: "Personal & Academic Projects",
      period: "2024 - Present",
      details: "Designed modular REST APIs using Express.js and Node.js. Established stable schemas in MongoDB Mongoose. Engineered responsive React.js dashboards with modern state utilities.",
      icon: <Briefcase size={18} />,
      color: "#8A2BE2"
    },
    {
      type: "experience",
      title: "Cloud Infrastructure & Deployment",
      institution: "Vercel / Render / Git",
      period: "2024 - Present",
      details: "Deployed client frontends on Vercel and server backends on Render. Configured environment variable vaults, CORS parameters, and established Git/GitHub workflow triggers.",
      icon: <Settings size={18} />,
      color: "#00F5FF"
    }
  ];

  return (
    <section id="timeline" className="py-24 px-4 bg-bg-dark/95 relative overflow-hidden">
      {/* Background glow flares */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-secondary/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-secondary text-sm font-mono tracking-widest uppercase mb-2">// History</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Education & <span className="text-gradient-primary">Experience</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-secondary to-primary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Vertical Timeline Track */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 py-4 space-y-12">
          
          {timelineData.map((item, idx) => (
            <div key={idx} className="relative pl-8 md:pl-12 group">
              
              {/* Timeline marker icon wrapper */}
              <div 
                className="absolute -left-[21px] top-1.5 w-10 h-10 rounded-full flex items-center justify-center border-2 border-bg-dark z-10 transition-all duration-300 group-hover:scale-110 shadow-lg"
                style={{ 
                  backgroundColor: "#0a0f1e", 
                  borderColor: item.color,
                  boxShadow: `0 0 10px ${item.color}44`
                }}
              >
                <div style={{ color: item.color }}>
                  {item.icon}
                </div>
              </div>

              {/* Side Date Tag (Visible on larger screens) */}
              <div className="hidden md:block absolute -left-36 top-3 text-right w-24">
                <span className="text-xs font-mono text-gray-500 uppercase tracking-widest block">{item.period}</span>
                <span 
                  className="text-[10px] font-bold uppercase tracking-wider mt-0.5 inline-block px-2 py-0.5 rounded border border-white/5 bg-white/3"
                  style={{ color: item.color }}
                >
                  {item.type}
                </span>
              </div>

              {/* Glass Card details */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5 group-hover:border-white/10 transition-all duration-300">
                {/* Date display for mobile layout */}
                <div className="flex flex-wrap items-center gap-2 mb-2 md:hidden">
                  <span className="text-xs font-mono text-gray-400">{item.period}</span>
                  <span 
                    className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.2 rounded border border-white/5 bg-white/3"
                    style={{ color: item.color }}
                  >
                    {item.type}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors flex items-center gap-2">
                  {item.title}
                </h3>
                
                <h4 className="text-sm font-semibold text-gray-400 mt-1 flex items-center gap-1.5">
                  <Calendar size={14} className="text-gray-500" />
                  {item.institution}
                </h4>

                <p className="text-sm text-gray-300 mt-4 leading-relaxed">
                  {item.details}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
