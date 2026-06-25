"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle } from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  responsibilities: string[];
  achievements: string[];
  techStack: string[];
}

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      role: "MERN Stack Developer (Transition & Technical Upskilling)",
      company: "Project-Based & Self-Directed",
      duration: "Jun 2025 - Present",
      responsibilities: [
        "Built and deployed 10+ responsive web applications using React.js, Node.js, Express.js, and MongoDB.",
        "Designed optimized RESTful API structures and integrated backend logic with clean React frontends.",
        "Implemented secure user authentication workflows via JSON Web Tokens (JWT) and data validation policies.",
        "Specialized in modern responsive UI design, modular component architecture, and Tailwind CSS."
      ],
      achievements: [
        "Developed 'Pizza Palace', a full-stack food commerce engine featuring inventory management and live tracking.",
        "Earned verified credentials in MERN Stack Development, Python Programming, and AI Developer frameworks."
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript (ES6+)", "Tailwind CSS", "Redux", "Git", "GitHub"],
    },
    {
      role: "Senior Analyst (Healthcare Operations & Medical Billing)",
      company: "Vee Healthtek",
      duration: "Nov 2021 - Jun 2025",
      responsibilities: [
        "Processed and reviewed healthcare billing records with a strong focus on accuracy, quality assurance, and compliance standards.",
        "Analyzed data sets and resolved complex discrepancies, leveraging structured logical and analytical problem-solving skills.",
        "Managed high-volume transactional workloads while consistently meeting productivity targets under strict deadlines.",
        "Collaborated with operational teams to improve system workflow efficiency and operational performance."
      ],
      achievements: [
        "Acquired deep logical validation and analytical experience directly transferable to code design and debugging.",
        "Consistently maintained excellent quality audit scores and efficiency ratings within healthcare billing."
      ],
      techStack: ["Medical Billing", "Data Analysis", "Process Compliance", "Workflow Optimization", "Quality Assurance"],
    }
  ];

  return (
    <section id="experience" className="py-24 px-4 md:px-8 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-20">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Briefcase size={12} />
            Professional Path
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Work Experience
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-semibold max-w-sm mx-auto text-sm">
            MERN Stack Developer transitioning from a professional corporate background
          </p>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-slate-200 dark:border-slate-800/80 pl-6 md:pl-8 ml-4 md:ml-8 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[35px] md:-left-[43px] top-1.5 h-6 w-6 rounded-full border-4 border-background bg-indigo-500 flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-cyan-400" />

              {/* Content Panel */}
              <div className="glass-card rounded-2xl p-6 md:p-8 border border-slate-200/50 dark:border-slate-800/80 hover:border-indigo-500/30 dark:hover:border-indigo-500/20 shadow-md group-hover:shadow-lg transition-all duration-300">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4 pb-4 border-b border-slate-200/40 dark:border-slate-800/50">
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-800 dark:text-white group-hover:text-indigo-500 transition-colors">
                      {exp.role}
                    </h3>
                    <span className="text-sm text-indigo-600 dark:text-indigo-400 font-bold">
                      {exp.company}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-xs font-bold text-slate-500 dark:text-slate-400 self-start md:self-auto border border-slate-200/30 dark:border-slate-700/30">
                    <Calendar size={12} />
                    {exp.duration}
                  </span>
                </div>

                {/* Body Details */}
                <div className="space-y-4">
                  {/* Responsibilities */}
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-2">
                      Core Responsibilities
                    </h4>
                    <ul className="space-y-1.5">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm font-semibold text-slate-650 dark:text-slate-350">
                          <CheckCircle size={14} className="text-indigo-500 shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-2">
                      Key Accomplishments
                    </h4>
                    <ul className="space-y-1.5">
                      {exp.achievements.map((ach, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm font-semibold text-slate-650 dark:text-slate-350">
                          <CheckCircle size={14} className="text-cyan-500 shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack tags */}
                  <div className="pt-2">
                    <h4 className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-2">
                      Technologies Leveraged
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-indigo-500/5 dark:bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border border-indigo-500/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
