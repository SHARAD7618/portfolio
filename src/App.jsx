import React, { useState, useEffect } from "react";
import CustomCursor from "./components/CustomCursor";
import BackgroundParticles from "./components/BackgroundParticles";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Services from "./components/Services";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import ResumeModal from "./components/ResumeModal";
import Footer from "./components/Footer";
import { Menu, X } from "lucide-react";

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Track scrolling to set active menu links
  useEffect(() => {
    const sections = ["hero", "about", "tech-stack", "projects", "timeline", "services", "contact"];
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { label: "Home", id: "hero" },
    { label: "About", id: "about" },
    { label: "Skills", id: "tech-stack" },
    { label: "Projects", id: "projects" },
    { label: "Timeline", id: "timeline" },
    { label: "Services", id: "services" },
    { label: "Contact", id: "contact" }
  ];

  return (
    <div className="relative min-h-screen bg-bg-dark text-gray-200 selection:bg-primary/30 selection:text-white">
      {/* Premium Cursor & Backdrop */}
      <CustomCursor />
      <BackgroundParticles />

      {/* Navigation Header (Excluded from Print) */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-bg-dark/70 backdrop-blur-md border-b border-white/5 py-4 px-6 flex justify-between items-center no-print">
        {/* Brand Logo */}
        <div 
          onClick={() => scrollToSection("hero")}
          className="text-lg font-extrabold tracking-wider text-white cursor-pointer select-none"
        >
          SHARAD<span className="text-primary font-light">TIWARI</span>
        </div>

        {/* Desktop Menu links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`text-xs font-mono tracking-widest uppercase transition-all hover:text-primary cursor-pointer relative py-1 ${
                activeSection === link.id ? "text-primary font-bold" : "text-gray-400"
              }`}
            >
              {link.label}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full animate-pulse shadow-md shadow-primary" />
              )}
            </button>
          ))}
          
          <button
            onClick={() => setResumeOpen(true)}
            className="px-4 py-2 text-xs font-mono uppercase tracking-widest bg-primary/10 border border-primary/40 hover:bg-primary hover:text-slate-950 rounded-xl transition-all cursor-pointer font-bold"
          >
            Resume
          </button>
        </div>

        {/* Mobile Menu burger button */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setResumeOpen(true)}
            className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest bg-primary/10 border border-primary/40 hover:bg-primary hover:text-slate-950 rounded-lg transition-all cursor-pointer font-bold"
          >
            Resume
          </button>
          
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg bg-white/5 text-gray-300 hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer (Excluded from Print) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-bg-dark/95 backdrop-blur-lg flex flex-col justify-center items-center gap-8 no-print md:hidden">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`text-lg font-mono tracking-widest uppercase py-2 cursor-pointer ${
                activeSection === link.id ? "text-primary font-extrabold" : "text-gray-400"
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setResumeOpen(true);
            }}
            className="px-6 py-3 font-mono uppercase tracking-widest bg-primary text-slate-950 rounded-xl transition-all cursor-pointer font-bold"
          >
            Open Resume
          </button>
        </div>
      )}

      {/* Sections Wrapper */}
      <main className="pt-16">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <TechStack />
        <Projects />
        <Timeline />
        <Services />
        <Certificates />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Resume Sheet Overlay */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
