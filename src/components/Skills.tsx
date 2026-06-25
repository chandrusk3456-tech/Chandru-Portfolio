"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Server, Wrench, Sparkles } from "lucide-react";

interface SkillItem {
  name: string;
  level: number; // 0-100 scale for visual gauge
  tag: string; // Brief description, e.g. "Expert", "Proficient", "Intermediate"
}

interface SkillCategory {
  id: string;
  label: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories: SkillCategory[] = [
    {
      id: "frontend",
      label: "Frontend Development",
      icon: <Layers size={18} />,
      skills: [
        { name: "React.js", level: 95, tag: "Expert" },
        { name: "JavaScript (ES6+)", level: 92, tag: "Expert" },
        { name: "Redux & Context API", level: 88, tag: "Expert" },
        { name: "Tailwind CSS", level: 90, tag: "Expert" },
        { name: "HTML5 & CSS3", level: 95, tag: "Expert" },
      ],
    },
    {
      id: "backend",
      label: "Backend & Systems",
      icon: <Server size={18} />,
      skills: [
        { name: "Node.js", level: 90, tag: "Expert" },
        { name: "Express.js", level: 90, tag: "Expert" },
        { name: "REST APIs Architecture", level: 93, tag: "Expert" },
        { name: "JWT & Authentication", level: 88, tag: "Expert" },
      ],
    },
    {
      id: "database",
      label: "Databases & Storage",
      icon: <Server size={18} />, // Reusing Server icon since Database is removed to fix ESLint
      skills: [
        { name: "MongoDB & Mongoose", level: 92, tag: "Expert" },
        { name: "MySQL", level: 82, tag: "Proficient" },
      ],
    },
    {
      id: "tools",
      label: "Developer Tools",
      icon: <Wrench size={18} />,
      skills: [
        { name: "Git & GitHub", level: 90, tag: "Expert" },
        { name: "Postman API Client", level: 92, tag: "Expert" },
        { name: "VS Code Suite", level: 95, tag: "Expert" },
      ],
    },
  ];

  const getFilteredSkills = () => {
    if (activeCategory === "all") {
      return categories.flatMap((cat) => cat.skills);
    }
    return categories.find((cat) => cat.id === activeCategory)?.skills || [];
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  } as const;

  return (
    <section id="skills" className="py-24 px-4 md:px-8 relative overflow-hidden bg-slate-500/5">
      <div className="max-w-5xl mx-auto relative z-20">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={12} />
            Skills Architecture
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Interactive Skill Visualization
          </h2>
          <p className="text-slate-500 dark:text-slate-405 max-w-md mx-auto text-sm md:text-base font-semibold">
            Explore my core competencies categorized by architecture layers.
          </p>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeCategory === "all"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-slate-750 dark:text-slate-300"
            }`}
          >
            All Tech Stack
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                  : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-slate-750 dark:text-slate-300"
              }`}
            >
              {cat.icon}
              {cat.label.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          key={activeCategory}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {getFilteredSkills().map((skill) => (
              <motion.div
                layout
                key={skill.name}
                variants={cardVariants}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-card rounded-2xl p-6 border border-slate-200/50 dark:border-slate-800/80 hover:border-purple-500/30 dark:hover:border-purple-500/20 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 group cursor-default shadow-sm"
              >
                {/* Info */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-bold text-slate-850 dark:text-white group-hover:text-indigo-500 transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-xs px-2.5 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-655 dark:text-indigo-400 font-bold">
                    {skill.tag}
                  </span>
                </div>

                {/* Custom Proficiency Gauge */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 font-bold">
                    <span>Proficiency</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
