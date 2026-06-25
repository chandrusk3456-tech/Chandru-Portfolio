"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle, Brain, Terminal, Code } from "lucide-react";

interface CertificationItem {
  title: string;
  issuer: string;
  status: string;
  icon: React.ReactNode;
  color: string;
}

export default function Certifications() {
  const certs: CertificationItem[] = [
    {
      title: "MERN Stack Development",
      issuer: "EMC",
      status: "Completed",
      icon: <Terminal size={24} />,
      color: "border-indigo-500/30 text-indigo-500 bg-indigo-500/10",
    },
    {
      title: "Python Fundamentals",
      issuer: "CITA",
      status: "Completed",
      icon: <Code size={24} />,
      color: "border-purple-500/30 text-purple-500 bg-purple-500/10",
    },
    {
      title: "Generative AI Developer",
      issuer: "BE10X",
      status: "Completed",
      icon: <Brain size={24} />,
      color: "border-cyan-500/30 text-cyan-500 bg-cyan-500/10",
    },
  ];

  return (
    <section id="certifications" className="py-24 px-4 md:px-8 relative overflow-hidden bg-slate-500/5">
      <div className="max-w-5xl mx-auto relative z-20">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Award size={12} />
            Credentials
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Professional Certifications
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto text-sm font-semibold">
            Specialized credentials proving core skills and AI knowledge.
          </p>
          <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full" />
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certs.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 border border-slate-200/50 dark:border-slate-800/80 hover:border-indigo-500/30 dark:hover:border-indigo-500/20 hover:scale-[1.03] transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-3.5 rounded-xl border ${cert.color} group-hover:scale-105 transition-transform duration-300`}>
                    {cert.icon}
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-green-500/10 dark:bg-green-500/15 text-xs font-bold text-green-600 dark:text-green-400 border border-green-500/10">
                    <CheckCircle size={10} />
                    Verified
                  </span>
                </div>

                {/* Info */}
                <h3 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-indigo-500 transition-colors mb-1.5 leading-snug">
                  {cert.title}
                </h3>
                <span className="text-sm font-semibold text-slate-400 dark:text-slate-500">
                  Issued by {cert.issuer}
                </span>
              </div>

              {/* Status Banner */}
              <div className="mt-8 pt-4 border-t border-slate-200/40 dark:border-slate-800/60 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Status
                </span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-350">
                  {cert.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
