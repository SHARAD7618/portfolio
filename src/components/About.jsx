import React, { useEffect, useState, useRef } from "react";
import { Award, Code, Cpu, Server, Users, GitCommit } from "lucide-react";

// CountUp component using requestAnimationFrame for smooth counting
function CountUp({ end, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return (
    <span ref={elementRef} className="font-mono">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 px-4 bg-bg-dark relative overflow-hidden">
      {/* Background glow flares */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-secondary/10 blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none animate-pulse-slow"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-mono tracking-widest uppercase mb-2">// Introduction</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            About <span className="text-gradient-primary">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Profile Area */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-72 h-72 md:w-80 md:h-80">
              {/* Spinning background rings */}
              <div className="absolute inset-0 rounded-3xl border-2 border-dashed border-primary/40 animate-spin-slow group-hover:border-accent/60 transition-colors"></div>
              <div className="absolute inset-2 rounded-3xl border border-secondary/30 rotate-45 group-hover:rotate-90 transition-transform duration-700"></div>

              {/* Main Avatar Container */}
              <div className="absolute inset-4 rounded-2xl overflow-hidden glass-panel border border-white/10 flex items-center justify-center p-6 group-hover:border-primary/40 transition-colors duration-300">
                {/* Visual Dev Avatar using SVG */}
                <svg
                  className="w-full h-full text-primary/70 group-hover:text-accent/90 transition-colors duration-500"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="50" cy="35" r="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M25 78C25 65.2975 36.1929 55 50 55C63.8071 55 75 65.2975 75 78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  {/* Glowing developer code particles around */}
                  <path d="M12 25L18 20L12 15" stroke="#8A2BE2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M88 25L82 20L88 15" stroke="#00FFB2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="42" y="8" width="16" height="4" rx="2" fill="currentColor" opacity="0.3" />
                </svg>

                {/* Cybernetic overlays */}
                <div className="absolute bottom-4 left-4 right-4 py-2 px-3 rounded-lg bg-black/60 border border-white/5 text-center">
                  <p className="text-[10px] font-mono tracking-widest text-primary uppercase animate-pulse">System Status: Active</p>
                </div>
              </div>

              {/* Decorative Corner Brackets */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary rounded-tl-xl"></div>
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary rounded-tr-xl"></div>
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary rounded-bl-xl"></div>
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary rounded-br-xl"></div>
            </div>
          </div>

          {/* Description & Stats Area */}
          <div className="lg:col-span-7 space-y-8">
            <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Code className="text-primary" /> Full-Stack Software Engineer
              </h3>
              
              <p className="text-gray-300 leading-relaxed">
                I am a dedicated **Full-stack JavaScript developer** experienced in crafting and independently deploying production-ready applications end-to-end using the **MERN Stack** (React.js, Node.js, Express.js, and MongoDB). 
              </p>

              <p className="text-gray-300 leading-relaxed">
                I am highly comfortable integrating advanced **AI APIs** (such as Grok API, Claude, and ChatGPT) to create LLM-powered applications, and writing clean, highly maintainable code. With a solid understanding of **REST APIs**, CORS, and cloud hosting (Vercel & Render), I bridge the gap between design aesthetic and robust engineering.
              </p>

              <p className="text-gray-300 leading-relaxed">
                As a fast learner and a natural team player, I excel at dissecting complex problems and translating ideas into optimized, deployment-ready software workflows.
              </p>
            </div>

            {/* Counters Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              
              {/* Stat 1 */}
              <div className="glass-panel-glow p-4 rounded-xl text-center flex flex-col justify-center items-center">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary mb-2">
                  <Award size={20} />
                </div>
                <p className="text-2xl md:text-3xl font-extrabold text-white">
                  <CountUp end={5} suffix="+" />
                </p>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-mono">Projects Done</p>
              </div>

              {/* Stat 2 */}
              <div className="glass-panel-glow p-4 rounded-xl text-center flex flex-col justify-center items-center">
                <div className="p-2.5 rounded-lg bg-secondary/10 text-secondary mb-2">
                  <Cpu size={20} />
                </div>
                <p className="text-2xl md:text-3xl font-extrabold text-white">
                  <CountUp end={15} suffix="+" />
                </p>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-mono">Technologies</p>
              </div>

              {/* Stat 3 */}
              <div className="glass-panel-glow p-4 rounded-xl text-center flex flex-col justify-center items-center">
                <div className="p-2.5 rounded-lg bg-accent/10 text-accent mb-2">
                  <Server size={20} />
                </div>
                <p className="text-2xl md:text-3xl font-extrabold text-white">
                  <CountUp end={2} suffix="+" />
                </p>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-mono">Deployments</p>
              </div>

             
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
