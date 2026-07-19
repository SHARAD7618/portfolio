import React from "react";
import { Mail, Phone, ChevronUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 px-4 bg-bg-dark border-t border-white/5 relative overflow-hidden no-print">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Logo / Brand */}
        <div className="text-center md:text-left">
          <p className="text-xl font-extrabold tracking-wider text-white">
            SHARAD<span className="text-primary font-light">TIWARI</span>
          </p>
          <p className="text-xs text-gray-500 mt-1 font-mono">
            &copy; {new Date().getFullYear()} • Full-Stack Developer
          </p>
        </div>

        {/* Channels */}
        <div className="flex gap-4">
          <a
            href="https://ai-interview-platform-gamma-woad.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-lg bg-white/3 border border-white/5 hover:border-primary hover:bg-primary/5 flex items-center justify-center text-gray-400 hover:text-primary transition-all cursor-pointer"
            title="GitHub"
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
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-lg bg-white/3 border border-white/5 hover:border-secondary hover:bg-secondary/5 flex items-center justify-center text-gray-400 hover:text-secondary transition-all cursor-pointer"
            title="LinkedIn"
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
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>

          <a
            href="mailto:hsharadtiwari12@gmail.com"
            className="w-9 h-9 rounded-lg bg-white/3 border border-white/5 hover:border-accent hover:bg-accent/5 flex items-center justify-center text-gray-400 hover:text-accent transition-all cursor-pointer"
            title="Email"
          >
            <Mail size={18} />
          </a>

          <a
            href="tel:7618912633"
            className="w-9 h-9 rounded-lg bg-white/3 border border-white/5 hover:border-primary hover:bg-primary/5 flex items-center justify-center text-gray-400 hover:text-primary transition-all cursor-pointer"
            title="Call"
          >
            <Phone size={18} />
          </a>
        </div>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-primary hover:bg-primary/5 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer group"
          title="Back to Top"
        >
          <ChevronUp size={20} className="group-hover:-translate-y-1 transition-transform" />
        </button>

      </div>
    </footer>
  );
}
