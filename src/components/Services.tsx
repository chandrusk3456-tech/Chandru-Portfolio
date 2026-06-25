"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Layout, Server, Database } from "lucide-react";

interface ServiceItem {
  title: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
}

export default function Services() {
  const services: ServiceItem[] = [
    {
      title: "Full-Stack Development",
      desc: "End-to-end scalable web product development using React, Node.js, Express, and MongoDB.",
      icon: <Cpu size={20} />,
      color: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
    },
    {
      title: "React.js Development",
      desc: "Pixel-perfect, performance-optimized, and interactive front-end designs utilizing custom hooks.",
      icon: <Layout size={20} />,
      color: "text-purple-500 bg-purple-500/10 border-purple-500/20",
    },
    {
      title: "Node.js Development",
      desc: "Robust, asynchronous, and high-throughput RESTful API architectures and secure JWT controllers.",
      icon: <Server size={20} />,
      color: "text-cyan-500 bg-cyan-500/10 border-cyan-500/20",
    },
    {
      title: "MongoDB Databases",
      desc: "Optimal NoSQL database schema design, index tuning, and secure data storage models.",
      icon: <Database size={20} />,
      color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    },
  ];

  return (
    <div className="glass-card rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/80 shadow-md h-full flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-extrabold text-slate-855 dark:text-white mb-1 tracking-tight">
          Services Offered
        </h3>
        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-6">
          High-performance development solutions.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-2xl border border-slate-200/40 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-950/20 flex gap-3 transition-colors duration-300"
            >
              <div className={`p-2.5 h-10 w-10 rounded-xl border shrink-0 flex items-center justify-center ${service.color}`}>
                {service.icon}
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-800 dark:text-white leading-snug">
                  {service.title}
                </h4>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <div className="mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/60 text-[10px] text-center text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
        MERN Stack Architecture Specialization
      </div>
    </div>
  );
}
