"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Download, Maximize2, Minimize2, MapPin, Mail, Phone, Globe } from "lucide-react";

export default function Resume() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleFullscreen = () => setIsFullscreen(!isFullscreen);

  const ResumePreview = () => (
    <div className="w-full bg-white text-slate-800 p-6 md:p-8 rounded-2xl shadow-inner border border-slate-200 text-left font-sans select-none min-h-[500px] flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b-2 border-indigo-500/10 mb-6 gap-4">
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Chandru R</h3>
            <p className="text-sm font-semibold text-indigo-650 uppercase tracking-wider mt-0.5">MERN Stack Developer</p>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1"><MapPin size={10} /> Bangalore, India</span>
            <span className="flex items-center gap-1"><Mail size={10} /> Developerchandru25@gmail.com</span>
            <span className="flex items-center gap-1"><Phone size={10} /> +91 6382371831</span>
            <span className="flex items-center gap-1"><Globe size={10} /> linkedin.com/in/dev-chandru</span>
          </div>
        </div>

        {/* Grid summary */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left Column: Details */}
          <div className="md:col-span-8 space-y-6">
            
            {/* Experience */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Professional Experience</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-start">
                    <h5 className="text-sm font-bold text-slate-800">Senior Analyst — Vee Healthtek</h5>
                    <span className="text-xs font-semibold text-slate-405">Nov 2021 - Jun 2025</span>
                  </div>
                  <ul className="text-[11px] text-slate-600 mt-1.5 list-disc pl-4 space-y-1">
                    <li>Processed and reviewed healthcare records with a strong focus on accuracy, quality, and compliance standards.</li>
                    <li>Analyzed data and resolved discrepancies, demonstrating strong problem-solving and analytical skills.</li>
                    <li>Managed high-volume workloads while consistently meeting productivity and quality targets within strict deadlines.</li>
                    <li>Collaborated with cross-functional teams to improve workflow efficiency and ensure smooth operational processes.</li>
                    <li>Developed strong communication, attention-to-detail, time-management, and organizational skills transferable to software development roles.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Projects */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Key Projects</h4>
              <div className="space-y-3">
                <div>
                  <h5 className="text-xs font-bold text-slate-800">Udemy Clone Project (HTML5, CSS3, JavaScript)</h5>
                  <p className="text-[11px] text-slate-650 mt-0.5">Developed a responsive e-learning platform inspired by Udemy. Designed course listing, navigation, and category sections with a user-friendly interface. Optimized responsiveness for mobile devices.</p>
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-800">Weather Report Application (React.js, REST API)</h5>
                  <p className="text-[11px] text-slate-650 mt-0.5">Built a weather forecasting application using real-time API integration. Implemented dynamic search functionality to fetch location-based weather data.</p>
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-800">Login Page with Frontend + Backend (MERN Stack)</h5>
                  <p className="text-[11px] text-slate-650 mt-0.5">Developed a full-stack user authentication system with secure login/registration workflows, form validation, and MongoDB integration.</p>
                </div>
              </div>
            </div>

            {/* Education */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Education</h4>
              <div className="flex justify-between items-start">
                <div>
                  <h5 className="text-sm font-bold text-slate-800">Bachelor of Commerce (B.COM)</h5>
                  <p className="text-xs text-slate-500">Mahendra Arts and Science College (CGPA: 7.8)</p>
                </div>
                <span className="text-xs font-semibold text-slate-400">2018 - 2021</span>
              </div>
            </div>

          </div>

          {/* Right Column: Stack & Certifications */}
          <div className="md:col-span-4 space-y-6 border-t md:border-t-0 md:border-l border-slate-200 md:pl-6 pt-6 md:pt-0">
            {/* Technical Skills */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Core Stack</h4>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "React.js",
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                  "JavaScript (ES6+)",
                  "HTML5",
                  "CSS3",
                  "Tailwind CSS",
                  "Redux",
                  "State Management",
                  "REST APIs",
                  "CRUD Operations",
                  "Authentication",
                  "API Integration",
                  "Git & GitHub"
                ].map((tech) => (
                  <span key={tech} className="text-[10px] font-bold px-2 py-1 rounded bg-slate-100 text-slate-600 border border-slate-200/50">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Credentials</h4>
              <ul className="text-xs space-y-1.5 text-slate-650 font-medium">
                <li>• MERN Stack Development - EMC</li>
                <li>• Python Fundamentals - CITA IT Academy</li>
                <li>• Generative AI Developer - Be10X</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="text-[10px] text-slate-450 text-center border-t border-slate-150 pt-4 mt-6">
        Generated electronically. Download to view the original resume.
      </div>
    </div>
  );

  return (
    <section id="resume" className="py-24 px-4 md:px-8 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-20">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-650 dark:text-purple-405 text-xs font-semibold uppercase tracking-wider">
            <FileText size={12} />
            Curriculum Vitae
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Interactive Resume Viewer
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full" />
        </div>

        {/* Viewer Container */}
        <div className="space-y-6">
          
          {/* Controls Bar */}
          <div className="flex items-center justify-between p-4 glass-card rounded-2xl border border-slate-200/40 dark:border-slate-800/60 shadow-md">
            <span className="text-xs md:text-sm font-bold text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <FileText size={16} className="text-indigo-500 animate-pulse" />
              chandru_r_resume.pdf
            </span>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleFullscreen}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-350 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold border border-slate-200/20 dark:border-slate-700/20"
                title="Fullscreen Preview"
              >
                <Maximize2 size={14} />
                <span className="hidden sm:inline">Fullscreen</span>
              </button>
              <a
                href="/chandru_r_resume.pdf"
                download="Chandru_R_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-505 text-white transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold shadow-md shadow-indigo-500/15"
              >
                <Download size={14} />
                Download PDF
              </a>
            </div>
          </div>

          {/* Interactive HTML Resume Render */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 rounded-2xl blur-lg -z-10 opacity-70 group-hover:opacity-100 transition-opacity" />
            <ResumePreview />
          </div>

          {/* Recruiter specific CTA banner */}
          <div className="glass-card rounded-2xl p-6 border border-indigo-500/20 dark:border-indigo-500/25 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-cyan-500/5 flex flex-col md:flex-row items-center justify-between gap-4 mt-12 text-center md:text-left">
            <div>
              <h4 className="text-lg font-extrabold text-slate-800 dark:text-white mb-1">
                Interested in working together?
              </h4>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                Let&apos;s schedule a brief conversation to explore technical alignment.
              </p>
            </div>
            <a
              href="mailto:Developerchandru25@gmail.com?subject=Work Inquiry - Chandru R"
              className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/15 transition-all cursor-pointer shrink-0"
            >
              Get In Touch
            </a>
          </div>

        </div>
      </div>

      {/* Fullscreen Overlay Modal */}
      {mounted && createPortal(
        <AnimatePresence>
          {isFullscreen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/85 backdrop-blur-md z-[100] flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl p-4 md:p-6"
              >
                {/* Close Button */}
                <button
                  onClick={toggleFullscreen}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer border border-slate-200"
                >
                  <Minimize2 size={16} />
                </button>

                <div className="pt-8 text-slate-800">
                  <ResumePreview />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
