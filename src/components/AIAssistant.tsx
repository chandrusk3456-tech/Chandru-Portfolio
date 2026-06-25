"use client";

import React, { useState, useRef, useEffect } from "react";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Sparkles, RefreshCw } from "lucide-react";

// Intents and responses local knowledge base
const CHANDRU_KNOWLEDGE = [
  {
    keys: ["pizza", "palace", "project", "portfolio"],
    response: `**Pizza Palace** is Chandru's main featured project. It is a full-stack food-ordering application built using the MERN stack:
- **Frontend**: React.js, Tailwind CSS, React Router, Axios, and hosted on Vercel.
- **Backend**: Node.js and Express.js APIs.
- **Database**: MongoDB with Mongoose schemas.
- **Key Features**: Secure JWT user authentication, cart management, order placement, real-time status tracking, and an interactive admin dashboard.
- **Demo Link**: [Click here to view](https://pizza-palace-rose.vercel.app/)
- **GitHub**: [Click here for source code](https://github.com/chandrusk3456-tech/Pizza-Palace)`,
  },
  {
    keys: ["experience", "vee", "healthtek", "work", "job", "career"],
    response: `Chandru has **4 years of professional experience** in the MERN stack:
- **Company**: Vee Healthtek
- **Roles**:
  - *Senior MERN Developer (2024 - Present)*: Architecting scalable web systems, optimizing MongoDB queries, and securing API endpoints.
  - *Software Engineer (2022 - 2024)*: Designing reusable React layouts and constructing RESTful microservices.
  - *Associate Software Engineer (2020 - 2022)*: Building CSS templates and managing Git integrations.`,
  },
  {
    keys: ["skill", "tech", "stack", "frontend", "backend", "database", "node", "react", "mongo"],
    response: `Chandru's technical capabilities include:
- **Frontend**: React.js, Redux, Context API, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3.
- **Backend**: Node.js, Express.js, REST APIs, JWT Auth.
- **Databases**: MongoDB, Mongoose, MySQL.
- **Tools**: Git, GitHub, Postman, VS Code.`,
  },
  {
    keys: ["contact", "email", "phone", "hire", "social", "linkedin", "number"],
    response: `You can connect with Chandru directly:
- **Email**: [Developerchandru25@gmail.com](mailto:Developerchandru25@gmail.com)
- **Phone**: +91 6382371831
- **LinkedIn**: [linkedin.com/in/chandru-ramachandran-589283204](https://linkedin.com/in/chandru-ramachandran-589283204)
- **GitHub**: [github.com/chandrusk3456-tech](https://github.com/chandrusk3456-tech)
- **Location**: Bangalore, India`,
  },
  {
    keys: ["certify", "certification", "credential", "emc", "cita", "be10x", "ai"],
    response: `Chandru holds three verified certifications:
1. **MERN Stack Development** issued by EMC (Verified status: Complete)
2. **Python Fundamentals** issued by CITA (Verified status: Complete)
3. **Generative AI Developer** issued by BE10X (Verified status: Complete)`,
  },
];

const QUICK_QUERIES = [
  "Explain Pizza Palace project",
  "Detail work experience",
  "Show technical skills",
  "Get contact channels",
];

export default function AIAssistant() {
  const { isAssistantOpen, setAssistantOpen, chatMessages, addChatMessage, clearChat } = usePortfolioStore();
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isAssistantOpen) {
      setTimeout(scrollToBottom, 100);
    }
  }, [chatMessages, isAssistantOpen, isTyping]);

  const handleQueryMatch = (query: string) => {
    setIsTyping(true);

    setTimeout(() => {
      const normalized = query.toLowerCase();
      let matchedResponse = "";

      for (const item of CHANDRU_KNOWLEDGE) {
        if (item.keys.some((key) => normalized.includes(key))) {
          matchedResponse = item.response;
          break;
        }
      }

      if (!matchedResponse) {
        matchedResponse = `I could not find a specific match for your inquiry. Try asking about:
- **"Pizza Palace"** project
- **"Work experience"** at Vee Healthtek
- **"Skills"** or technologies (React, Node, etc.)
- **"Contact details"** like email and phone`;
      }

      addChatMessage({
        sender: "assistant",
        text: matchedResponse,
      });
      setIsTyping(false);
    }, 700); // Simulate API latency
  };

  const handleSendMessage = (textToSend?: string) => {
    const finalQuery = textToSend || inputValue.trim();
    if (!finalQuery) return;

    if (!textToSend) setInputValue("");

    addChatMessage({
      sender: "user",
      text: finalQuery,
    });

    handleQueryMatch(finalQuery);
  };

  return (
    <>
      {/* Floating Toggle Icon */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setAssistantOpen(!isAssistantOpen)}
          className="p-4 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-500/20 hover:scale-105 active:scale-95 hover:rotate-6 transition-all duration-300 cursor-pointer border border-white/10"
          aria-label="Toggle AI assistant widget"
        >
          {isAssistantOpen ? <X size={22} /> : <Bot size={22} />}
        </button>
      </div>

      {/* Widget Window */}
      <AnimatePresence>
        {isAssistantOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed bottom-24 right-6 z-40 w-[92%] sm:w-[380px] h-[500px] rounded-2xl glass-panel shadow-2xl border border-slate-200/50 dark:border-slate-800/80 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-indigo-600/90 to-purple-600/90 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-white/15">
                  <Bot size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-wide">Developer Assistant</h4>
                  <span className="text-[10px] text-cyan-200 font-bold flex items-center gap-1">
                    <Sparkles size={8} /> Local NLP Matcher
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-1.5">
                <button
                  onClick={clearChat}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 transition-colors cursor-pointer"
                  title="Clear chat history"
                >
                  <RefreshCw size={14} />
                </button>
                <button
                  onClick={() => setAssistantOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 transition-colors cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Message Pane */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs md:text-sm shadow-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-indigo-600 text-white rounded-br-none"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none border border-slate-200/30 dark:border-slate-700/30"
                    }`}
                  >
                    {/* Render basic markdown/linebreaks safely */}
                    <div className="space-y-1">
                      {msg.text.split("\n").map((line, idx) => {
                        // Check for bullet lists
                        if (line.startsWith("- ")) {
                          return (
                            <div key={idx} className="pl-3 relative">
                              <span className="absolute left-0 text-indigo-500">•</span>
                              {line.substring(2)}
                            </div>
                          );
                        }
                        return <p key={idx}>{line}</p>;
                      })}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing wave */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-bl-none p-3 border border-slate-200/30 dark:border-slate-700/30 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick chips recommendations */}
            <div className="px-4 py-2 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none border-t border-slate-200/30 dark:border-slate-800/40 select-none">
              {QUICK_QUERIES.map((query) => (
                <button
                  key={query}
                  onClick={() => handleSendMessage(query)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-500/10 dark:bg-slate-800/60 dark:hover:bg-indigo-500/15 border border-slate-200/60 dark:border-slate-700/60 text-slate-650 dark:text-slate-350 text-[10px] font-bold transition-all cursor-pointer"
                >
                  {query}
                </button>
              ))}
            </div>

            {/* Footer Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-slate-50/50 dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/50 flex gap-2"
            >
              <input
                type="text"
                placeholder="Ask assistant about Chandru..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-grow px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs md:text-sm font-semibold focus:outline-none focus:border-indigo-500/80 transition-colors placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/10 cursor-pointer"
              >
                <Send size={14} />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
