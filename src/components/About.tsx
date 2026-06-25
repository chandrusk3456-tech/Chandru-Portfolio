"use client";

import React from "react";
import { motion } from "framer-motion";
import { User, ShieldCheck, Zap, Briefcase } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Years of Experience", value: "1+" },
    { label: "Current Company", value: "Vee Healthtek" },
    { label: "Primary Stack", value: "MERN Stack" },
    { label: "Projects Completed", value: "10+" },
  ];

  return (
    <section id="about" className="py-24 px-4 md:px-8 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-20">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <User size={12} />
            About Me
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            My Story &amp; Developer Journey
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Detailed Paragraphs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-slate-700 dark:text-slate-300 font-medium text-base md:text-lg leading-relaxed"
          >
            <p>
              I am a dedicated <strong className="text-indigo-600 dark:text-indigo-400 font-bold">MERN Stack Developer</strong> with 1 year of professional experience building and scaling robust web applications. 
            </p>
            <p>
              My expertise centers around the modern JavaScript ecosystem. I design and launch complete end-to-end applications utilizing <strong className="text-indigo-600 dark:text-indigo-400 font-bold">React.js, Node.js, Express.js, and MongoDB</strong>. I specialize in crafting clean RESTful APIs, securing applications with JWT/OAuth authentication protocols, and architecting fluid, responsive frontend user interfaces.
            </p>
            <p>
              Beyond standard development, I am deeply interested in integrating artificial intelligence into web architectures, scaling databases (MongoDB and MySQL), and deploying scalable microservices. I am passionate about optimizing web performance, achieving pixel-perfect CSS alignments, and writing maintainable, reusable code.
            </p>
          </motion.div>

          {/* Stats & Key Qualities */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-5 border border-slate-200/50 dark:border-slate-800/80 hover:border-indigo-500/30 dark:hover:border-indigo-500/20 hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1 font-semibold leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Quality list */}
            <div className="glass-card rounded-2xl p-6 space-y-4 border border-slate-200/50 dark:border-slate-800/80">
              <h3 className="font-bold text-base text-slate-800 dark:text-white">Core Competencies</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-500">
                    <Zap size={16} />
                  </div>
                  <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                    Optimized Web Application Performance
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                    <ShieldCheck size={16} />
                  </div>
                  <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                    Secure JWT Authentication &amp; API Policies
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-500">
                    <Briefcase size={16} />
                  </div>
                  <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                    Full-Lifecycle App Deployment &amp; CI/CD
                  </span>
                </div>
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
