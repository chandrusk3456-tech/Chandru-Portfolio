"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Layout, ExternalLink, ShieldCheck, ShoppingCart, ShoppingBag, Eye } from "lucide-react";
import { Github } from "@/components/BrandIcons";

export default function FeaturedProject() {
  const techStack = [
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT",
    "Vercel",
  ];

  const features = [
    "User Authentication via secure JWT",
    "Dynamic Shopping Cart Management",
    "Real-time Order Placement & Processing",
    "Comprehensive Admin Dashboard",
    "Pizza Catalog & Inventory Management",
    "Interactive Live Order Tracking Status",
  ];

  return (
    <section id="projects" className="py-24 px-4 md:px-8 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-20">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Layout size={12} />
            Showcase
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Featured Project
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto text-sm font-semibold">
            Deep dive into my major full-stack engineering work.
          </p>
          <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Project Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Card Left: Information */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Title & Tagline */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-500">
                Full-Stack Food Ordering Platform
              </span>
              <h3 className="text-3xl font-extrabold text-slate-850 dark:text-white">
                Pizza Palace
              </h3>
            </div>

            {/* Description */}
            <p className="text-slate-650 dark:text-slate-400 font-medium text-base md:text-lg leading-relaxed">
              Pizza Palace is a premium full-stack food commerce portal built on the MERN stack. It streamlines the customer journey from menus to live tracking, backed by an advanced manager dashboard.
            </p>

            {/* Features Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-indigo-500 shrink-0" />
                  <span className="text-sm font-semibold text-slate-650 dark:text-slate-350">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-350 border border-slate-200/50 dark:border-slate-700/30"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links CTAs */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/projects/pizza-palace"
                className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold flex items-center gap-2 shadow-lg shadow-indigo-500/20 hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <Eye size={16} />
                View Case Study
              </Link>

              <a
                href="https://pizza-palace-rose.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/85 text-slate-850 dark:text-white border border-slate-200/50 dark:border-slate-700/50 font-semibold flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <ExternalLink size={16} className="text-cyan-405" />
                Live Demo
              </a>

              <a
                href="https://github.com/chandrusk3456-tech/Pizza-Palace"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-transparent hover:bg-indigo-500/5 text-indigo-650 dark:text-indigo-400 border border-indigo-500/25 dark:border-indigo-500/35 hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
                aria-label="View source code on GitHub"
              >
                <Github size={16} />
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Card Right: Browser mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-6 w-full"
          >
            {/* Mockup Frame */}
            <div className="w-full rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-100 dark:bg-slate-900/60 overflow-hidden shadow-2xl relative group">
              {/* Browser Header Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-200/60 dark:bg-slate-950/60 border-b border-slate-200/50 dark:border-slate-800/50">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="text-xs font-bold text-slate-400 dark:text-slate-500 px-6 py-1 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 w-48 text-center truncate">
                  pizza-palace-rose.vercel.app
                </div>
                <div className="w-6" /> {/* Spacer */}
              </div>

              {/* Browser Content mock */}
              <div className="p-6 bg-white dark:bg-slate-900 text-slate-850 dark:text-slate-200 min-h-[300px] flex flex-col gap-6 relative select-none">
                
                {/* Navbar mock */}
                <div className="flex justify-between items-center pb-3 border-b border-slate-200/50 dark:border-slate-800/50">
                  <span className="font-extrabold text-sm text-red-500 tracking-tight">🍕 PizzaPalace</span>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold text-slate-400">Catalog</span>
                    <span className="text-[10px] font-bold text-slate-400">Dashboard</span>
                    <div className="relative p-1 bg-red-500/10 text-red-500 rounded-lg">
                      <ShoppingCart size={12} />
                      <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[8px] h-3.5 w-3.5 rounded-full flex items-center justify-center font-bold">3</span>
                    </div>
                  </div>
                </div>

                {/* Body Mockup Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Pizza Card 1 */}
                  <div className="border border-slate-200/50 dark:border-slate-800/60 rounded-xl p-3 bg-slate-50/50 dark:bg-slate-950/20">
                    <div className="h-20 w-full rounded-lg bg-gradient-to-tr from-amber-500 to-orange-500 mb-2.5 flex items-center justify-center text-white text-2xl">🍕</div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[11px] font-bold">Spicy Pepperoni</span>
                      <span className="text-[10px] font-extrabold text-green-500">$14.99</span>
                    </div>
                    <div className="h-1.5 w-16 bg-slate-200 dark:bg-slate-800 rounded-full mb-3" />
                    <button className="w-full py-1.5 rounded-lg bg-red-500 text-white text-[9px] font-extrabold cursor-default flex items-center justify-center gap-1">
                      <ShoppingBag size={8} /> Add to Cart
                    </button>
                  </div>

                  {/* Pizza Card 2 */}
                  <div className="border border-slate-200/50 dark:border-slate-800/60 rounded-xl p-3 bg-slate-50/50 dark:bg-slate-950/20">
                    <div className="h-20 w-full rounded-lg bg-gradient-to-tr from-yellow-400 to-yellow-600 mb-2.5 flex items-center justify-center text-white text-2xl">🧀</div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[11px] font-bold">Classic Double Cheese</span>
                      <span className="text-[10px] font-extrabold text-green-500">$12.99</span>
                    </div>
                    <div className="h-1.5 w-20 bg-slate-200 dark:bg-slate-800 rounded-full mb-3" />
                    <button className="w-full py-1.5 rounded-lg bg-red-500 text-white text-[9px] font-extrabold cursor-default flex items-center justify-center gap-1">
                      <ShoppingBag size={8} /> Add to Cart
                    </button>
                  </div>
                </div>

                {/* Floating Tracker Badge Overlay */}
                <div className="absolute bottom-4 right-4 bg-slate-900 text-white border border-slate-800/80 shadow-xl rounded-xl p-3 flex items-center gap-3 animate-float-medium max-w-[200px]">
                  <div className="h-7 w-7 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center text-green-400 font-bold text-xs">✓</div>
                  <div>
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Status</div>
                    <div className="text-[11px] font-bold text-green-400">Order Out for Delivery</div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
