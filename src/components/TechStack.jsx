import React, { useRef, useState } from "react";
import { 
  Code2, Monitor, Server, Wrench, Brain, 
  Terminal, Globe, Database, Compass, Laptop,
  Flame, Cpu, ExternalLink 
} from "lucide-react";

// Reusable 3D Tilt Card component
function TiltCard({ children, glowColor = "#00F5FF" }) {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // Mouse position X within card
    const y = e.clientY - rect.top;  // Mouse position Y within card
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation angles (max 15 degrees)
    const rotateX = ((centerY - y) / centerY) * 15;
    const rotateY = ((x - centerX) / centerX) * 15;

    setTransformStyle(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransformStyle("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="glass-panel rounded-2xl p-6 transition-all duration-200 ease-out border border-white/5 flex flex-col items-center justify-center text-center cursor-pointer relative"
      style={{
        transform: transformStyle,
        boxShadow: isHovered 
          ? `0 0 25px ${glowColor}33, 0 10px 20px rgba(0,0,0,0.4)` 
          : "0 4px 15px rgba(0,0,0,0.2)",
        borderColor: isHovered ? glowColor : "rgba(255, 255, 255, 0.05)",
      }}
    >
      {/* Glow Effect Element */}
      {isHovered && (
        <div 
          className="absolute inset-0 rounded-2xl pointer-events-none opacity-40 blur-xl"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${glowColor}55, transparent 70%)`
          }}
        />
      )}
      <div className="relative z-10 w-full flex flex-col items-center">
        {children}
      </div>
    </div>
  );
}

export default function TechStack() {
  const skillsData = [
    {
      category: "Frontend Development",
      icon: <Monitor className="text-primary" size={24} />,
      glowColor: "#00F5FF",
      skills: [
        { name: "React", level: "Expert" },
        { name: "Tailwind CSS", level: "Expert" },
        { name: "JavaScript (ES6+)", level: "Expert" },
        { name: "HTML5", level: "Expert" },
        { name: "CSS3", level: "Expert" },
      ],
    },
    {
      category: "Backend & Database",
      icon: <Server className="text-secondary" size={24} />,
      glowColor: "#8A2BE2",
      skills: [
        { name: "Node.js", level: "Advanced" },
        { name: "Express.js", level: "Advanced" },
        { name: "MongoDB", level: "Advanced" },
        { name: "REST APIs", level: "Expert" },
      ],
    },
    {
      category: "Tools & DevOps",
      icon: <Wrench className="text-accent" size={24} />,
      glowColor: "#00FFB2",
      skills: [
        { name: "Git & GitHub", level: "Advanced" },
        { name: "Vercel / Render", level: "Advanced" },
        { name: "Postman", level: "Advanced" },
        { name: "VS Code", level: "Expert" },
      ],
    },
    {
      category: "AI & Innovation",
      icon: <Brain className="text-purple-400" size={24} />,
      glowColor: "#D8B4FE",
      skills: [
        { name: "Claude API", level: "Advanced" },
        { name: "ChatGPT / Grok", level: "Advanced" },
        { name: "GitHub Copilot", level: "Expert" },
        { name: "Prompt Engineering", level: "Expert" },
      ],
    },
  ];

  return (
    <section id="tech-stack" className="py-24 px-4 bg-bg-dark/95 relative overflow-hidden">
      {/* Background glowing shapes */}
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-accent/5 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-96 h-96 rounded-full bg-secondary/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-mono tracking-widest uppercase mb-2">// Superpowers</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Technical <span className="text-gradient-accent">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-primary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((cat, idx) => (
            <TiltCard key={idx} glowColor={cat.glowColor}>
              {/* Card Header */}
              <div className="flex items-center gap-3 w-full border-b border-white/5 pb-4 mb-6">
                <div className="p-2.5 rounded-lg bg-white/5">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-white text-left">{cat.category}</h3>
              </div>

              {/* Skills List inside Card */}
              <div className="grid grid-cols-2 gap-4 w-full text-left">
                {cat.skills.map((skill, sIdx) => (
                  <div 
                    key={sIdx}
                    className="p-3.5 rounded-xl bg-white/3 border border-white/3 hover:border-white/10 hover:bg-white/5 transition-all duration-300 group flex justify-between items-center"
                  >
                    <div>
                      <p className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors">{skill.name}</p>
                      <p className="text-[10px] font-mono text-gray-500 mt-0.5 uppercase tracking-wider">{skill.level}</p>
                    </div>
                    <span 
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: cat.glowColor }}
                    />
                  </div>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Technology Footer Banner */}
        <div className="mt-16 glass-panel p-6 rounded-2xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Cpu className="text-accent animate-pulse" />
            <p className="text-sm text-gray-300 font-medium">
              Highly proficient with modern JavaScript frameworks, web standards, and MERN architectures.
            </p>
          </div>
          <div className="flex gap-2 font-mono text-xs text-gray-500">
            <span>React 19</span>
            <span>•</span>
            <span>Tailwind v4</span>
            <span>•</span>
            <span>Vite 8</span>
          </div>
        </div>
      </div>
    </section>
  );
}
