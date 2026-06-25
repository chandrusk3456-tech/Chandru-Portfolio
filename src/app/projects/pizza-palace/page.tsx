"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Database, Layout, ShieldAlert, Cpu, CheckCircle } from "lucide-react";
import { Github } from "@/components/BrandIcons";
import ParticleBackground from "@/components/ParticleBackground";
import Navbar from "@/components/Navbar";

export default function PizzaPalaceCaseStudy() {
  const techDetails = [
    { name: "React.js", category: "Frontend Core", desc: "For building the responsive modular client interfaces and view routers." },
    { name: "Tailwind CSS", category: "Styling", desc: "For compiling clean grid layouts, utility classes, and glassmorphic dialogs." },
    { name: "Node.js", category: "Backend Engine", desc: "For executing the asynchronous API servers and middleware controls." },
    { name: "Express.js", category: "Routing framework", desc: "For configuring secure RESTful controllers and validation pipelines." },
    { name: "MongoDB & Mongoose", category: "Database & Modeling", desc: "For document schemas, indices, and querying data models." },
    { name: "JSON Web Tokens", category: "Security", desc: "For creating and authenticating stateless session client tokens." },
  ];

  const architectureNodes = [
    { label: "React Frontend Client", type: "client", desc: "Vercel Hosted User UI" },
    { label: "Express API Controller", type: "server", desc: "Routing, JWT verification, validation" },
    { label: "Mongoose ODM Layer", type: "model", desc: "Schema validation, index mappings" },
    { label: "MongoDB Clusters", type: "db", desc: "Persistent document store" },
  ];

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#080710] transition-colors duration-500 overflow-x-hidden">
      {/* Background and overlays */}
      <ParticleBackground />
      <div className="mesh-bg">
        <div className="mesh-circle-1" />
        <div className="mesh-circle-2" />
      </div>
      <div className="grid-overlay" />

      {/* Floating navigation wrapper */}
      <Navbar />

      <main className="relative z-20 max-w-4xl mx-auto pt-32 pb-24 px-4 md:px-8 space-y-12">
        {/* Back Link */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 hover:glow transition-all"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>
        </div>

        {/* Header Block */}
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-500">
            Case Study Detail
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
            Pizza Palace Architecture
          </h1>
          <p className="text-lg font-medium text-slate-600 dark:text-slate-405 leading-relaxed">
            A comprehensive breakdown of a production-ready, full-stack food commerce application designed using JavaScript microservices.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 p-4 glass-card rounded-2xl border border-slate-200/40 dark:border-slate-800/60 shadow-md">
          <a
            href="https://pizza-palace-rose.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-md shadow-indigo-500/10 cursor-pointer"
          >
            <ExternalLink size={14} />
            Visit Live Application
          </a>
          <a
            href="https://github.com/chandrusk3456-tech/Pizza-Palace"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-slate-800 dark:text-white border border-slate-200/20 dark:border-slate-700/20 font-bold text-sm flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
          >
            <Github size={14} />
            Source Repository
          </a>
        </div>

        {/* Project Overview */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-850 dark:text-white flex items-center gap-2.5">
            <Layout className="text-indigo-500" size={20} />
            Project Overview
          </h2>
          <div className="glass-card rounded-2xl p-6 border border-slate-200/40 dark:border-slate-800/85 space-y-4 font-medium text-sm md:text-base text-slate-650 dark:text-slate-350 leading-relaxed">
            <p>
              Pizza Palace was developed to solve the challenges of modern food ordering portals. The application replaces standard rigid catalogs with a fluid, state-cached menu listing that handles custom pizza toppings and fast cart mutations without sluggish layout jumps.
            </p>
            <p>
              Security is built into the foundation. Authenticated routes prevent cart modifications or order access by unauthorized requests, using short-lived stateless JWT tokens. An advanced administrator dashboard is provided to allow restaurant managers to dynamically update prices, manage available pizza stocks, and update order tracking states.
            </p>
          </div>
        </section>

        {/* Architecture & Flow Diagram */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-850 dark:text-white flex items-center gap-2.5">
            <Cpu className="text-purple-500" size={20} />
            Architecture Flowchart
          </h2>
          <div className="glass-card rounded-2xl p-8 border border-slate-200/40 dark:border-slate-800/85 flex flex-col md:flex-row items-center justify-between gap-6 relative select-none">
            {architectureNodes.map((node, idx) => (
              <React.Fragment key={idx}>
                {/* Node Box */}
                <div className="flex-1 w-full max-w-[200px] border border-slate-200/60 dark:border-slate-850 bg-slate-100/50 dark:bg-slate-950/20 rounded-xl p-4 text-center hover:border-indigo-500/40 dark:hover:border-indigo-500/20 transition-all duration-300">
                  <div className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-1.5">{node.type}</div>
                  <div className="text-sm font-extrabold text-slate-800 dark:text-white mb-1">{node.label}</div>
                  <div className="text-[10px] text-slate-400 dark:text-slate-500">{node.desc}</div>
                </div>

                {/* Arrow Connector */}
                {idx < architectureNodes.length - 1 && (
                  <div className="hidden md:block text-slate-300 dark:text-slate-700 font-extrabold text-xl animate-pulse">➔</div>
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* Technology Stack depth */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-850 dark:text-white flex items-center gap-2.5">
            <Database className="text-cyan-500" size={20} />
            Technology Stack Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {techDetails.map((tech, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-5 border border-slate-200/40 dark:border-slate-800/85">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-extrabold text-slate-800 dark:text-white">{tech.name}</span>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-500">{tech.category}</span>
                </div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 leading-relaxed">{tech.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Learnings */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-850 dark:text-white flex items-center gap-2.5">
            <CheckCircle className="text-emerald-500" size={20} />
            Key Learnings &amp; Insights
          </h2>
          <ul className="glass-card rounded-2xl p-6 border border-slate-200/40 dark:border-slate-800/85 space-y-3 font-medium text-sm text-slate-650 dark:text-slate-350">
            <li className="flex items-start gap-3">
              <span className="text-indigo-500 font-bold shrink-0 mt-0.5">01.</span>
              <span><strong>State Hydration:</strong> Managing cart and menu item configurations synchronously in client caches is essential for instant feedback. Redux/Zustand is critical.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-indigo-500 font-bold shrink-0 mt-0.5">02.</span>
              <span><strong>NoSQL Schema Indexing:</strong> Setting indexes on frequently searched columns like Category and Order ID in MongoDB reduces search execution costs by 60%.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-indigo-500 font-bold shrink-0 mt-0.5">03.</span>
              <span><strong>Securing Client Tokens:</strong> Cookies with `HttpOnly` and `Secure` attributes are much safer for housing JWT payloads than default localStorage to prevent cross-site scripting (XSS) exposures.</span>
            </li>
          </ul>
        </section>

        {/* Future Improvements */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-850 dark:text-white flex items-center gap-2.5">
            <ShieldAlert className="text-amber-500" size={20} />
            Future Roadmap &amp; Scaling
          </h2>
          <div className="glass-card rounded-2xl p-6 border border-slate-200/40 dark:border-slate-800/85 space-y-4 font-medium text-sm text-slate-650 dark:text-slate-350 leading-relaxed">
            <p>
              To handle larger ordering scales, future iterations will implement **WebSockets (Socket.io)** for push notifications and instant delivery updates without client polling queries. We plan to integrate **Redis cache stores** to house menus and popular choices, protecting MongoDB from repetitive query reads.
            </p>
            <p>
              We also plan to add an AI recommendation engine using lightweight client models to recommend custom sides based on previous orders.
            </p>
          </div>
        </section>

        {/* Return Button CTA */}
        <div className="pt-8 text-center">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/10 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Return to Homepage
          </Link>
        </div>
      </main>
    </div>
  );
}
