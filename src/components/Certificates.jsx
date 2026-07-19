import React from "react";
import { Award, Compass, FileText, CheckCircle } from "lucide-react";

export default function Certificates() {
  const certificateData = [
    {
      title: "Full-Stack JavaScript Development (MERN)",
      issuer: "Dr. Ram Manohar Lohia Awadh University & Projects Portal",
      date: "2025",
      icon: <Award className="text-primary" size={24} />,
      glowColor: "#00F5FF",
    },
    {
      title: "AI & LLM API Integration Certificate",
      issuer: "Grok Platform Dev / Projects Suite",
      date: "2025",
      icon: <Award className="text-accent" size={24} />,
      glowColor: "#00FFB2",
    },
    {
      title: "Frontend & Responsive Web Design",
      issuer: "Vercel / Render Deployment Validation",
      date: "2024",
      icon: <Award className="text-secondary" size={24} />,
      glowColor: "#8A2BE2",
    }
  ];

  return (
    <section id="certificates" className="py-24 px-4 bg-bg-dark/95 relative overflow-hidden">
      {/* Background glow flare */}
      <div className="absolute top-1/2 right-1/10 w-96 h-96 rounded-full bg-accent/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-mono tracking-widest uppercase mb-2">// Credentials</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Certificates & <span className="text-gradient-primary">Badges</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificateData.map((cert, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl p-6 border border-white/5 hover:border-white/10 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 relative group flex flex-col justify-between"
            >
              {/* Badge visual icon */}
              <div 
                className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform"
                style={{
                  border: `1px solid ${cert.glowColor}30`,
                  boxShadow: `0 0 15px ${cert.glowColor}15`
                }}
              >
                {cert.icon}
              </div>

              <div>
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-1">
                  Issued: {cert.date}
                </span>
                
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
                
                <p className="text-xs text-gray-400 font-medium">
                  {cert.issuer}
                </p>
              </div>

              {/* Status Badge */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[9px] font-mono text-accent flex items-center gap-1">
                  <CheckCircle size={10} /> Verified Credentials
                </span>
                <span className="text-[10px] text-gray-500 font-mono">ID: ST-{2024 + idx}</span>
              </div>

              {/* Glowing card border overlay */}
              <div 
                className="absolute inset-0 rounded-2xl border border-transparent pointer-events-none group-hover:border-primary/20 transition-colors"
                style={{ borderColor: `rgba(0, 245, 255, 0.05)` }}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
