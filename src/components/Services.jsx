import React from "react";
import { Monitor, Layers, Cpu, Server, Send, Smartphone } from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      title: "Frontend Development",
      description: "Building responsive, modern, high-fidelity user interfaces using React.js, Tailwind CSS, Vite, and animation frameworks like Framer Motion for premium aesthetics.",
      icon: <Monitor size={24} className="text-primary" />,
      glowColor: "#00F5FF",
    },
    {
      title: "Full Stack Development",
      description: "Developing robust end-to-end architectures utilizing the MERN stack. Connecting modular React clients with flexible Express/Node.js backend pipelines.",
      icon: <Layers size={24} className="text-secondary" />,
      glowColor: "#8A2BE2",
    },
    {
      title: "REST API Development",
      description: "Designing structured JSON API controllers, route handlers, database middleware validators, CORS rules, and secure auth tokens with Postman integration.",
      icon: <Server size={24} className="text-accent" />,
      glowColor: "#00FFB2",
    },
    {
      title: "AI API Integration",
      description: "Connecting third-party AI APIs (Grok API, Claude API, OpenAI) for intelligent processing, document parsing, dynamic prompting, and tailored outputs.",
      icon: <Cpu size={24} className="text-purple-400" />,
      glowColor: "#D8B4FE",
    },
    {
      title: "App Deployment & hosting",
      description: "Independently hosting clients on Vercel and servers on Render. Configuring database connection strings, environment secrets, and continuous deployment pipelines.",
      icon: <Send size={24} className="text-primary" />,
      glowColor: "#00F5FF",
    },
    {
      title: "Responsive UI/UX Layouts",
      description: "Implementing fluid mobile-first layouts, ensuring seamless responsiveness, performance, and accessibility support across all screen sizes.",
      icon: <Smartphone size={24} className="text-accent" />,
      glowColor: "#00FFB2",
    },
  ];

  return (
    <section id="services" className="py-24 px-4 bg-bg-dark relative overflow-hidden">
      {/* Background glowing particles overlay */}
      <div className="absolute top-1/3 left-10 w-80 h-80 rounded-full bg-secondary/5 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-10 w-80 h-80 rounded-full bg-primary/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-mono tracking-widest uppercase mb-2">// What I Offer</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Professional <span className="text-gradient-accent">Services</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-primary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, idx) => (
            <div
              key={idx}
              className="glass-panel-glow rounded-2xl p-6 border border-white/5 flex flex-col justify-between group hover:translate-y-[-8px] transition-all duration-300"
              style={{
                boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
              }}
            >
              <div>
                {/* Icon wrapper with glow */}
                <div 
                  className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                  style={{
                    border: `1px solid ${service.glowColor}25`,
                    boxShadow: `0 0 15px ${service.glowColor}15`
                  }}
                >
                  {service.icon}
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Glowing bottom line */}
              <div 
                className="w-0 h-[2px] rounded-full mt-6 group-hover:w-full transition-all duration-500"
                style={{ backgroundColor: service.glowColor }}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
