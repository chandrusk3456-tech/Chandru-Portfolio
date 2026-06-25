"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, FileText, Database, Cpu, Code } from "lucide-react";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX - window.innerWidth / 2) / 25;
      const y = (clientY - window.innerHeight / 2) / 25;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden"
    >
      <div className="relative z-20 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Text Info */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-6">
          
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-semibold tracking-wide uppercase"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Available for Opportunities
          </motion.div>

          {/* Headline */}
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight"
            >
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                Chandru R
              </span>
            </motion.h1>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl sm:text-3xl font-bold text-slate-700 dark:text-slate-200"
            >
              MERN Stack Developer
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="max-w-xl mx-auto lg:mx-0 text-base md:text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed"
            >
              Building Scalable AI-Powered Applications with modern JavaScript frameworks. Over 1 year of crafting premium web products.
            </motion.p>
          </div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center lg:justify-start gap-2 text-slate-500 dark:text-slate-400 text-sm font-semibold"
          >
            <MapPin size={16} className="text-cyan-500 animate-bounce" />
            <span>Bangalore, India</span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <button
              onClick={() => scrollToSection("projects")}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold flex items-center gap-2 shadow-lg shadow-indigo-500/20 dark:shadow-indigo-500/10 hover:scale-[1.03] active:scale-95 transition-all duration-200 cursor-pointer"
            >
              View Projects
              <ArrowRight size={16} />
            </button>
            
            <button
              onClick={() => scrollToSection("resume")}
              className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 border border-slate-200/50 dark:border-slate-700/60 text-slate-800 dark:text-white font-semibold flex items-center gap-2 hover:scale-[1.03] active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <FileText size={16} className="text-purple-500" />
              Download Resume
            </button>
            
            <button
              onClick={() => scrollToSection("contact")}
              className="px-6 py-3 rounded-xl bg-transparent hover:bg-indigo-500/5 text-indigo-600 dark:text-indigo-400 font-semibold hover:glow border border-indigo-500/20 dark:border-indigo-500/30 hover:scale-[1.03] active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* Profile Image & Floating Badges */}
        <div className="lg:col-span-5 flex justify-center relative py-12">
          
          {/* Avatar Area */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.2 }}
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-88 md:h-88 rounded-full glow-border p-1 bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-500 flex items-center justify-center shadow-2xl"
          >
            <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 border-4 border-slate-950 flex items-center justify-center relative">
              <Image
                src="/developer_avatar.jpg?v=2"
                alt="Chandru R Portrait"
                fill
                priority
                sizes="(max-width: 768px) 280px, 350px"
                className="object-cover scale-[1.05]"
              />
            </div>

            {/* Glowing background ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-500 opacity-20 blur-xl animate-pulse -z-10" />
          </motion.div>

          {/* Floating tech icons with mouse parallax movement */}
          {/* React */}
          <div
            style={{
              transform: `translate(${mousePosition.x * -1.2}px, ${mousePosition.y * -1.2}px)`,
              transition: "transform 0.1s ease-out",
            }}
            className="absolute top-10 left-[10%] p-3.5 rounded-2xl glass-card border border-cyan-500/30 text-cyan-400 animate-float-slow shadow-lg"
          >
            <Code size={24} />
          </div>

          {/* Node */}
          <div
            style={{
              transform: `translate(${mousePosition.x * 1.5}px, ${mousePosition.y * 1.5}px)`,
              transition: "transform 0.1s ease-out",
            }}
            className="absolute bottom-12 left-[15%] p-3.5 rounded-2xl glass-card border border-green-500/30 text-green-400 animate-float-medium shadow-lg"
          >
            <Cpu size={24} />
          </div>

          {/* MongoDB */}
          <div
            style={{
              transform: `translate(${mousePosition.x * -0.8}px, ${mousePosition.y * -0.8}px)`,
              transition: "transform 0.1s ease-out",
            }}
            className="absolute top-24 right-[10%] p-3.5 rounded-2xl glass-card border border-emerald-500/30 text-emerald-400 animate-float-fast shadow-lg"
          >
            <Database size={24} />
          </div>

          {/* Express/JS */}
          <div
            style={{
              transform: `translate(${mousePosition.x * 1.0}px, ${mousePosition.y * 1.0}px)`,
              transition: "transform 0.1s ease-out",
            }}
            className="absolute bottom-20 right-[12%] p-3.5 rounded-2xl glass-card border border-indigo-500/30 text-indigo-400 animate-float-medium shadow-lg"
          >
            <span className="font-extrabold text-sm tracking-tighter">MERN</span>
          </div>

        </div>
      </div>
    </section>
  );
}
