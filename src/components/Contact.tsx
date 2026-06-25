"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, Sparkles, CheckCircle } from "lucide-react";
import { Linkedin } from "@/components/BrandIcons";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    requirement: "Full-Time Hiring",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({
        name: "",
        email: "",
        requirement: "Full-Time Hiring",
        message: "",
      });
    }, 4000);
  };

  const contactMethods = [
    {
      title: "Email",
      value: "Developerchandru25@gmail.com",
      href: "mailto:Developerchandru25@gmail.com?subject=Work Inquiry",
      icon: <Mail className="text-indigo-500" size={18} />,
    },
    {
      title: "LinkedIn",
      value: "linkedin.com/in/chandru...",
      href: "https://linkedin.com/in/chandru-ramachandran-589283204",
      icon: <Linkedin className="text-blue-500" size={18} />,
    },
    {
      title: "Phone",
      value: "+91 6382371831",
      href: "tel:6382371831",
      icon: <Phone className="text-cyan-500" size={18} />,
    },
  ];

  return (
    <section id="contact" className="py-24 px-4 md:px-8 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-20">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Send size={12} />
            Contact Channel
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Get In Touch
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto text-sm font-semibold">
            Start a technical alignment or hiring conversation.
          </p>
          <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Large Layout Container */}
        <div className="glass-card rounded-3xl p-8 md:p-12 border border-slate-200/50 dark:border-slate-800/80 shadow-xl relative overflow-hidden">
          {submitted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-white/95 dark:bg-slate-900/95 z-20 rounded-3xl flex flex-col items-center justify-center text-center p-6"
            >
              <motion.div
                initial={{ scale: 0.8, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="p-3 bg-green-500/10 text-green-500 rounded-full mb-3 border border-green-500/20"
              >
                <CheckCircle size={24} />
              </motion.div>
              <h4 className="text-lg font-bold text-slate-850 dark:text-white mb-1">Message Sent!</h4>
              <p className="text-sm font-semibold text-slate-550 dark:text-slate-400 max-w-xs leading-relaxed">
                Thank you, {form.name}. I have received your inquiry and will respond within 24 hours.
              </p>
            </motion.div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/20 border border-slate-200 dark:border-slate-800 text-sm font-semibold focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@corp.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/20 border border-slate-200 dark:border-slate-800 text-sm font-semibold focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Category</label>
                <select
                  value={form.requirement}
                  onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/20 border border-slate-200 dark:border-slate-800 text-sm font-semibold focus:outline-none focus:border-indigo-500 transition-colors text-slate-600 dark:text-slate-350 cursor-pointer"
                >
                  <option value="Full-Time Hiring">Full-Time Hiring</option>
                  <option value="Contract / Freelance">Contract / Freelance</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Message</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="We would love to schedule a technical chat about..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/20 border border-slate-200 dark:border-slate-800 text-sm font-semibold focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-500/15 hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
              >
                <Sparkles size={14} />
                Send Inquiry Message
              </button>
            </form>

            {/* Social cards */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-550 uppercase tracking-wider mb-2">Direct Portals</h4>
              {contactMethods.map((method, idx) => (
                <a
                  key={idx}
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-slate-200/40 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-950/20 hover:border-indigo-500/30 flex items-center gap-4 transition-all duration-300"
                >
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    {method.icon}
                  </div>
                  <div className="truncate">
                    <span className="block text-[9px] font-extrabold text-slate-450 dark:text-slate-500 uppercase tracking-wider">{method.title}</span>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block truncate mt-0.5">{method.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
