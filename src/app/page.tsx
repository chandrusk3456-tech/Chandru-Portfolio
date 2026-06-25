"use client";

import React from "react";
import ThemeProvider from "@/components/ThemeProvider";
import StructuredData from "@/components/StructuredData";
import ParticleBackground from "@/components/ParticleBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import FeaturedProject from "@/components/FeaturedProject";
import Resume from "@/components/Resume";
import FutureGrowth from "@/components/FutureGrowth";
import Contact from "@/components/Contact";
import AIAssistant from "@/components/AIAssistant";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { Mail, ArrowUp } from "lucide-react";
import { Github, Linkedin } from "@/components/BrandIcons";

export default function Home() {
  // Rehydrate Zustand store from localStorage on client mount
  React.useEffect(() => {
    usePortfolioStore.persist.rehydrate();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <ThemeProvider>
      {/* Schema.org Meta data */}
      <StructuredData />

      {/* Screen Backdrop overlays */}
      <ParticleBackground />
      
      {/* Mesh Glow circles */}
      <div className="mesh-bg">
        <div className="mesh-circle-1" />
        <div className="mesh-circle-2" />
        <div className="mesh-circle-3" />
      </div>

      {/* Grid overlay */}
      <div className="grid-overlay" />

      {/* Shell Layout wrapper */}
      <div className="relative min-h-screen text-slate-800 dark:text-slate-200 transition-colors duration-500 overflow-x-hidden">
        
        {/* Floating Navbar */}
        <Navbar />

        {/* Stacked Layout container */}
        <main className="relative z-20 space-y-4">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <FeaturedProject />
          <Certifications />
          <Resume />
          <FutureGrowth />
          <Contact />
        </main>

        {/* Footer */}
        <footer className="relative z-20 border-t border-slate-200/50 dark:border-slate-800/80 bg-slate-100/30 dark:bg-slate-950/20 py-12 px-4 md:px-8 select-none text-center">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center md:items-start gap-1">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                CHANDRU R
              </span>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-550">
                Premium Developer Portfolio • © {new Date().getFullYear()}
              </span>
            </div>

            {/* Socials quicklinks */}
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/chandrusk3456-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-150/40 hover:bg-slate-200 dark:bg-slate-800/40 dark:hover:bg-slate-850 border border-slate-200/20 dark:border-slate-700/20 text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:scale-105 transition-all"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
              </a>
              <a
                href="https://linkedin.com/in/chandru-ramachandran-589283204"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-150/40 hover:bg-slate-200 dark:bg-slate-800/40 dark:hover:bg-slate-850 border border-slate-200/20 dark:border-slate-700/20 text-slate-550 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:scale-105 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:Developerchandru25@gmail.com"
                className="p-2.5 rounded-xl bg-slate-150/40 hover:bg-slate-200 dark:bg-slate-800/40 dark:hover:bg-slate-850 border border-slate-200/20 dark:border-slate-700/20 text-slate-550 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:scale-105 transition-all"
                aria-label="Email Channel"
              >
                <Mail size={16} />
              </a>
              
              <button
                onClick={scrollToTop}
                className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500 hover:text-white transition-all cursor-pointer hover:scale-105 ml-2"
                title="Scroll to top"
              >
                <ArrowUp size={16} />
              </button>
            </div>
          </div>
        </footer>

        {/* Floating AI Bot Assistant */}
        <AIAssistant />

      </div>
    </ThemeProvider>
  );
}
