"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Rocket, BookOpen, GitBranch, FlaskConical } from "lucide-react";

interface GrowthCard {
  title: string;
  category: string;
  status: "Development" | "Planning" | "Research";
  icon: React.ReactNode;
  color: string;
}

export default function FutureGrowth() {
  const cards: GrowthCard[] = [
    {
      title: "TaskPulse AI Engine",
      category: "Upcoming Projects",
      status: "Development",
      icon: <Rocket size={20} />,
      color: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
    },
    {
      title: "Optimizing MERN Apps",
      category: "Technical Blog",
      status: "Planning",
      icon: <BookOpen size={20} />,
      color: "text-purple-500 bg-purple-500/10 border-purple-500/20",
    },
    {
      title: "Express.js Boilerplate",
      category: "Open Source",
      status: "Research",
      icon: <GitBranch size={20} />,
      color: "text-cyan-500 bg-cyan-500/10 border-cyan-500/20",
    },
    {
      title: "NLP Assistant Widget",
      category: "AI Experiments",
      status: "Development",
      icon: <FlaskConical size={20} />,
      color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    },
  ];

  const getStatusColor = (status: GrowthCard["status"]) => {
    switch (status) {
      case "Development":
        return "bg-amber-500/15 text-amber-600 dark:text-amber-405 border-amber-500/20";
      case "Research":
        return "bg-cyan-500/15 text-cyan-600 dark:text-cyan-405 border-cyan-500/20";
      case "Planning":
        return "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200/30 dark:border-slate-700/30";
    }
  };

  return (
    <section id="growth" className="py-24 px-4 md:px-8 relative overflow-hidden bg-slate-500/5">
      <div className="max-w-5xl mx-auto relative z-20">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <TrendingUp size={12} />
            Future Scope
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Roadmap &amp; Research
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto text-sm font-semibold">
            Upcoming engineering targets, writing topics, and open-source experiments.
          </p>
          <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full" />
        </div>

        {/* Roadmap Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 border border-slate-200/50 dark:border-slate-800/80 hover:border-indigo-500/30 dark:hover:border-indigo-500/20 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between h-full shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className={`p-3 rounded-xl border shrink-0 ${card.color}`}>
                    {card.icon}
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${getStatusColor(card.status)}`}>
                    {card.status}
                  </span>
                </div>
                
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500 block mb-1">
                  {card.category}
                </span>
                <h4 className="text-base font-bold text-slate-850 dark:text-white leading-snug">
                  {card.title}
                </h4>
              </div>
              
              <div className="mt-8 pt-3 border-t border-slate-200/40 dark:border-slate-800/60 text-[10px] text-slate-450 dark:text-slate-500 font-semibold uppercase tracking-wider">
                Roadmap Goal
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
