import React, { useState, useEffect, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ArrowDown, Mail, FileText, Briefcase } from "lucide-react";

// 3D React Atom component
function ReactAtom() {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
      groupRef.current.rotation.x = t * 0.05;
    }
  });

  return (
    <group ref={groupRef} scale={0.7}>
      {/* Central Nucleus */}
      <mesh>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshBasicMaterial color="#00F5FF" toneMapped={false} />
      </mesh>

      {/* Orbit 1 */}
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[0.8, 0.02, 16, 100]} />
        <meshBasicMaterial color="#8A2BE2" opacity={0.6} transparent />
      </mesh>

      {/* Orbit 2 */}
      <mesh rotation={[Math.PI / 3, Math.PI / 3, 0]}>
        <torusGeometry args={[0.8, 0.02, 16, 100]} />
        <meshBasicMaterial color="#00FFB2" opacity={0.6} transparent />
      </mesh>

      {/* Orbit 3 */}
      <mesh rotation={[-Math.PI / 3, Math.PI / 3, 0]}>
        <torusGeometry args={[0.8, 0.02, 16, 100]} />
        <meshBasicMaterial color="#00F5FF" opacity={0.6} transparent />
      </mesh>
    </group>
  );
}

// 3D Node Cube component
function NodeCube() {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.3;
      meshRef.current.rotation.y = t * 0.2;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[0.6, 0.6, 0.6]} />
      <meshStandardMaterial 
        color="#339933" 
        roughness={0.1} 
        metalness={0.8}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

// 3D Mongo Crystal component
function MongoCrystal() {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.4;
    }
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[0.5, 0]} />
      <meshStandardMaterial 
        color="#13aa52" 
        roughness={0.2} 
        metalness={0.5}
        flatShading
      />
    </mesh>
  );
}

// 3D JS Plate component
function JSPlate() {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(t) * 0.3;
      meshRef.current.rotation.x = Math.cos(t) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[0.6, 0.6, 0.08]} />
      <meshStandardMaterial color="#f7df1e" roughness={0.3} metalness={0.2} />
    </mesh>
  );
}

// Floating Objects Scene Container
function FloatScene() {
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[2, 5, 2]} intensity={2.5} />
      <pointLight position={[-3, -3, -3]} color="#8A2BE2" intensity={2} />
      <pointLight position={[3, 3, 3]} color="#00F5FF" intensity={2} />

      <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
        <group position={[-2.5, 1.5, -1]}>
          <ReactAtom />
        </group>
      </Float>

      <Float speed={1.2} rotationIntensity={1.2} floatIntensity={1}>
        <group position={[2.5, 1.2, -1]}>
          <NodeCube />
        </group>
      </Float>

      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.2}>
        <group position={[-2, -1.8, -1.5]}>
          <MongoCrystal />
        </group>
      </Float>

      <Float speed={1.4} rotationIntensity={1.5} floatIntensity={1.6}>
        <group position={[2, -1.5, -1]}>
          <JSPlate />
        </group>
      </Float>

      {/* Wireframe Rotating Globe */}
      <Float speed={0.8} floatIntensity={0.5}>
        <mesh position={[0, 0, -4]} rotation={[0.4, 0.2, 0]}>
          <sphereGeometry args={[2.5, 20, 20]} />
          <meshBasicMaterial 
            color="#8A2BE2" 
            wireframe 
            transparent 
            opacity={0.08} 
          />
        </mesh>
      </Float>

      <Stars radius={100} depth={50} count={100} factor={4} saturation={0.5} fade speed={1.5} />
    </>
  );
}

// Custom typing animation hook
function useTypingEffect(words, typeSpeed = 100, eraseSpeed = 50, delay = 2000) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentWord = words[currentWordIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(currentWord.substring(0, currentText.length - 1));
      }, eraseSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText(currentWord.substring(0, currentText.length + 1));
      }, typeSpeed);
    }

    if (!isDeleting && currentText === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typeSpeed, eraseSpeed, delay]);

  return currentText;
}

export default function Hero({ onOpenResume }) {
  const words = ["React Developer", "MERN Stack", "AI Integration", "REST APIs", "Problem Solver"];
  const typedText = useTypingEffect(words);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative w-screen h-screen flex flex-col items-center justify-center overflow-hidden bg-bg-dark"
    >
      {/* 3D R3F Background */}
      <div className="absolute inset-0 w-full h-full -z-5 pointer-events-none">
        <Suspense fallback={null}>
          <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
            <FloatScene />
          </Canvas>
        </Suspense>
      </div>

      {/* Main Text Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl flex flex-col items-center select-none">
        {/* Glow Tagline */}
        <div className="mb-4 inline-flex items-center px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-md glow-primary">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse mr-2"></span>
          <span className="text-xs uppercase tracking-widest text-primary font-mono">Available for Work</span>
        </div>

        <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight mb-2">
          Hi, I'm{" "}
          <span className="text-gradient-rainbow">
            Sharad Tiwari
          </span>
        </h1>

        <h2 className="text-xl md:text-3xl font-medium text-gray-300 mb-4 tracking-wide font-sans">
          Frontend & Full-Stack JavaScript Developer
        </h2>

        {/* Dynamic Typing Title */}
        <div className="h-10 md:h-14 mb-8 flex items-center justify-center">
          <p className="text-2xl md:text-4xl font-mono text-accent">
            &lt;<span className="text-white font-bold">{typedText}</span>
            <span className="animate-pulse font-light">|</span>/&gt;
          </p>
        </div>

        {/* Buttons Grid */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-lg mt-2">
          <button
            onClick={() => scrollToSection("projects")}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 hover:scale-105 hover:shadow-primary/45 transition-all duration-300 border border-white/10 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <Briefcase size={20} className="group-hover:rotate-12 transition-transform" />
            View Projects
          </button>

          <button
            onClick={onOpenResume}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold bg-white/5 border border-white/10 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 flex items-center justify-center gap-2 group text-gray-200 cursor-pointer"
          >
            <FileText size={20} className="group-hover:text-primary transition-colors" />
            Download Resume
          </button>

          <a
            href="https://ai-interview-platform-gamma-woad.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold bg-white/5 border border-white/10 hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 flex items-center justify-center gap-2 group text-gray-200 cursor-pointer"
          >
            <svg 
              viewBox="0 0 24 24" 
              width="20" 
              height="20" 
              stroke="currentColor" 
              strokeWidth="2" 
              fill="none" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="group-hover:text-accent transition-colors"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
            GitHub
          </a>

          <button
            onClick={() => scrollToSection("contact")}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold bg-white/5 border border-white/10 hover:border-secondary/40 hover:bg-secondary/5 transition-all duration-300 flex items-center justify-center gap-2 group text-gray-200 cursor-pointer"
          >
            <Mail size={20} className="group-hover:text-secondary transition-colors" />
            Contact Me
          </button>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div 
        onClick={() => scrollToSection("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-2 group z-10"
      >
        <span className="text-xs uppercase tracking-widest text-gray-400 font-mono group-hover:text-primary transition-colors">Scroll Down</span>
        <div className="w-[30px] h-[50px] rounded-full border-2 border-gray-400 group-hover:border-primary flex items-start justify-center p-1.5 transition-colors">
          <div className="w-1.5 h-3 rounded-full bg-accent animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
