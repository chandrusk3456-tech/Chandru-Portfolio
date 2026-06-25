"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, Sparkles, CheckCircle, AlertCircle, Sun, Moon } from "lucide-react";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { signMockJWT } from "@/utils/jwt";

export default function AuthScreen() {
  const { login, theme, toggleTheme } = usePortfolioStore();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Mock registered users database in localStorage
  const getRegisteredUsers = (): Record<string, string> => {
    try {
      const users = localStorage.getItem("portfolio_mock_users");
      return users ? JSON.parse(users) : { "admin@gmail.com": "password123" };
    } catch {
      return { "admin@gmail.com": "password123" };
    }
  };

  const registerUser = (emailKey: string, pass: string) => {
    try {
      const users = getRegisteredUsers();
      users[emailKey.toLowerCase()] = pass;
      localStorage.setItem("portfolio_mock_users", JSON.stringify(users));
    } catch (e) {
      console.error(e);
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (isSignUp) {
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }

      setIsLoading(true);
      setTimeout(() => {
        const users = getRegisteredUsers();
        if (users[email.toLowerCase()]) {
          setError("Email is already registered. Try signing in.");
          setIsLoading(false);
          return;
        }

        registerUser(email, password);
        setIsLoading(false);
        setSuccess("Account created successfully!");
        
        // Log in immediately
        setTimeout(() => {
          const token = signMockJWT(email);
          login(token, email);
        }, 1500);
      }, 1200);
    } else {
      setIsLoading(true);
      setTimeout(() => {
        const users = getRegisteredUsers();
        const storedPassword = users[email.toLowerCase()];

        if (!storedPassword || storedPassword !== password) {
          setError("Invalid email address or password.");
          setIsLoading(false);
          return;
        }

        setIsLoading(false);
        setSuccess("Verification successful!");
        
        setTimeout(() => {
          const token = signMockJWT(email);
          login(token, email);
        }, 1500);
      }, 1200);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-[60] bg-slate-900/30 dark:bg-black/40">
      {/* Floating Theme Button in top right */}
      <div className="absolute top-6 right-6 z-[65]">
        <button
          onClick={toggleTheme}
          className="p-3 rounded-2xl bg-white/40 dark:bg-slate-950/40 hover:bg-white/60 dark:hover:bg-slate-900 border border-slate-200/20 dark:border-slate-800/80 text-slate-800 dark:text-amber-400 transition-all duration-200 cursor-pointer shadow-lg hover:scale-105"
          aria-label="Toggle Theme"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} className="text-indigo-600" />}
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="relative isolate w-full max-w-md rounded-3xl glass-card p-8 md:p-10 border border-slate-200/50 dark:border-slate-800/80 shadow-2xl"
      >
        {/* Decorative glows */}
        <div className="absolute -top-12 -left-12 w-24 h-24 rounded-full bg-indigo-500/10 blur-xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-24 h-24 rounded-full bg-cyan-500/10 blur-xl pointer-events-none" />

        {success ? (
          <div className="text-center py-8 space-y-4">
            <motion.div
              initial={{ scale: 0.8, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="w-16 h-16 bg-green-500/10 text-green-550 dark:text-green-400 rounded-full flex items-center justify-center mx-auto border border-green-500/20"
            >
              <CheckCircle size={32} />
            </motion.div>
            <h3 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              Access Approved
            </h3>
            <p className="text-sm font-semibold text-slate-550 dark:text-slate-400 leading-relaxed">
              {success} Preparing developer workspace...
            </p>
            <div className="pt-4">
              <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mx-auto" />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Logo/Brand */}
            <div className="text-center space-y-2">
              <span className="font-extrabold text-2xl tracking-tighter bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                CHANDRU R
              </span>
              <h2 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">
                {isSignUp ? "Create Workspace Account" : "Access Workspace Portal"}
              </h2>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 leading-relaxed max-w-[280px] mx-auto">
                {isSignUp
                  ? "Register to review premium MERN stack architecture case studies."
                  : "Authenticate via secure client-side JWT keys."}
              </p>
            </div>

            {/* Error Alert */}
            <AnimatePresence mode="popLayout">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3.5 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 flex items-start gap-2.5 text-xs font-semibold leading-relaxed"
                >
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Auth Form */}
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-450 dark:text-slate-550 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-550">
                    <Lock size={16} />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-650 dark:hover:text-slate-350 cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {isSignUp && (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-455 dark:text-slate-550 uppercase tracking-wider">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
                      <Lock size={16} />
                    </span>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-colors"
                    />
                  </div>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/15 hover:scale-[1.01] active:scale-95 transition-all cursor-pointer disabled:opacity-50 disabled:scale-100"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Sparkles size={14} />
                    {isSignUp ? "Create Account" : "Access Portfolio"}
                  </>
                )}
              </button>
            </form>

            {/* Toggle Link */}
            <div className="text-center pt-2">
              <button
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError(null);
                }}
                className="text-xs font-bold text-slate-550 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors cursor-pointer"
              >
                {isSignUp
                  ? "Already have an account? Access Portal"
                  : "Don't have an account? Register"}
              </button>
            </div>

            {/* Default credentials banner */}
            {!isSignUp && (
              <div className="p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/10 text-[10px] text-center text-slate-450 dark:text-slate-500 font-semibold uppercase tracking-wider leading-relaxed">
                Demo access: <strong className="text-indigo-550 dark:text-indigo-400">admin@gmail.com</strong> / <strong className="text-indigo-550 dark:text-indigo-400">password123</strong>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
