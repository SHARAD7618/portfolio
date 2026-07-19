import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Send, AlertCircle, CheckCircle } from "lucide-react";

export default function Contact() {
  const formRef = useRef();
  const [formState, setFormState] = useState({
    user_name: "",
    user_email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState("idle"); // idle, sending, success, error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    // Standard EmailJS sendForm configuration
    // Fallback: If user hasn't set up EmailJS dashboard service yet, we mock a successful delivery 
    // and print parameters in console, ensuring it is immediately mock-functional without crashes.
    const serviceId = "YOUR_SERVICE_ID";
    const templateId = "YOUR_TEMPLATE_ID";
    const publicKey = "YOUR_PUBLIC_KEY";

    if (serviceId === "YOUR_SERVICE_ID" || templateId === "YOUR_TEMPLATE_ID") {
      // Mocking EmailJS send operation
      setTimeout(() => {
        console.log("Mock EmailJS Send Payload:", formState);
        setStatus("success");
        setFormState({ user_name: "", user_email: "", subject: "", message: "" });
      }, 1500);
    } else {
      emailjs
        .sendForm(serviceId, templateId, formRef.current, {
          publicKey: publicKey,
        })
        .then(
          () => {
            setStatus("success");
            setFormState({ user_name: "", user_email: "", subject: "", message: "" });
          },
          (error) => {
            console.error("EmailJS Error:", error);
            setStatus("error");
          }
        );
    }
  };

  return (
    <section id="contact" className="py-24 px-4 bg-bg-dark relative overflow-hidden">
      {/* Background glowing rings */}
      <div className="absolute bottom-1/10 left-1/10 w-96 h-96 rounded-full bg-secondary/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-mono tracking-widest uppercase mb-2">// Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Contact <span className="text-gradient-accent">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-primary mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6">
              <h3 className="text-2xl font-bold text-white mb-2">Let's build something epic!</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Whether you have a full-stack developer role, an AI-powered project idea, or just want to connect, feel free to drop a message. I am responsive to emails and calls.
              </p>

              {/* Channels List */}
              <div className="space-y-4 pt-4">
                
                {/* Email */}
                <a 
                  href="mailto:hsharadtiwari12@gmail.com" 
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/3 hover:border-primary/20 hover:bg-primary/5 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Email Me</p>
                    <p className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">
                      hsharadtiwari12@gmail.com
                    </p>
                  </div>
                </a>

                {/* Phone */}
                <a 
                  href="tel:7618912633" 
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/3 hover:border-secondary/20 hover:bg-secondary/5 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-secondary/10 text-secondary group-hover:scale-110 transition-transform">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Call / WhatsApp</p>
                    <p className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">
                      +91 7618912633
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/3">
                  <div className="p-3 rounded-lg bg-accent/10 text-accent">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Location</p>
                    <p className="text-sm font-semibold text-gray-200">
                      India
                    </p>
                  </div>
                </div>

              </div>

              {/* Social links */}
              <div className="pt-6 border-t border-white/5 flex gap-4">
                <a
                  href="https://ai-interview-platform-gamma-woad.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-primary hover:bg-primary/5 flex items-center justify-center text-gray-400 hover:text-primary transition-all cursor-pointer"
                  title="GitHub Profile"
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
                  >
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-secondary hover:bg-secondary/5 flex items-center justify-center text-gray-400 hover:text-secondary transition-all cursor-pointer"
                  title="LinkedIn Profile"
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
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
              </div>

            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 rounded-2xl border border-white/5 text-left">
              
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-mono text-gray-400 tracking-wider">Your Name</label>
                    <input
                      type="text"
                      name="user_name"
                      required
                      value={formState.user_name}
                      onChange={handleChange}
                      className="w-full bg-white/3 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:bg-primary/2 transition-all"
                      placeholder="Sharad Tiwari"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-mono text-gray-400 tracking-wider">Your Email</label>
                    <input
                      type="email"
                      name="user_email"
                      required
                      value={formState.user_email}
                      onChange={handleChange}
                      className="w-full bg-white/3 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:bg-primary/2 transition-all"
                      placeholder="hello@example.com"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label className="text-xs uppercase font-mono text-gray-400 tracking-wider">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formState.subject}
                    onChange={handleChange}
                    className="w-full bg-white/3 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:bg-primary/2 transition-all"
                    placeholder="MERN Development Opportunity"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-xs uppercase font-mono text-gray-400 tracking-wider">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full bg-white/3 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:bg-primary/2 transition-all resize-none"
                    placeholder="Write your message here..."
                  />
                </div>

                {/* Feedback states */}
                {status === "success" && (
                  <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center gap-3 text-sm">
                    <CheckCircle size={18} className="shrink-0" />
                    <p>Message sent successfully! I will respond shortly.</p>
                  </div>
                )}

                {status === "error" && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3 text-sm">
                    <AlertCircle size={18} className="shrink-0" />
                    <p>Could not send message. Please email me directly.</p>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 hover:scale-102 hover:shadow-primary/40 disabled:scale-100 disabled:opacity-50 disabled:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={16} />
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
