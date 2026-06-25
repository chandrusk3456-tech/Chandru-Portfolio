"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
}

interface PortfolioState {
  theme: "dark" | "light";
  toggleTheme: () => void;
  setTheme: (theme: "dark" | "light") => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  isAssistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  chatMessages: ChatMessage[];
  addChatMessage: (message: Omit<ChatMessage, "id" | "timestamp">) => void;
  clearChat: () => void;
  token: string | null;
  user: { email: string } | null;
  login: (token: string, email: string) => void;
  logout: () => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  sender: "assistant",
  text: "Hi there! I am Chandru's AI Assistant. Ask me anything about his experience, technical skills, projects, or how to contact him! How can I help you today?",
  timestamp: "", // Static to prevent server/client timestamp mismatch
};

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set) => ({
      theme: "dark",
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
      setTheme: (theme) => set({ theme }),
      activeSection: "home",
      setActiveSection: (activeSection) => set({ activeSection }),
      isAssistantOpen: false,
      setAssistantOpen: (isAssistantOpen) => set({ isAssistantOpen }),
      token: null,
      user: null,
      login: (token, email) => set({ token, user: { email } }),
      logout: () => set({ token: null, user: null }),
      chatMessages: [WELCOME_MESSAGE],
      addChatMessage: (msg) =>
        set((state) => ({
          chatMessages: [
            ...state.chatMessages,
            {
              ...msg,
              id: Math.random().toString(36).substring(7),
              timestamp: new Date().toISOString(),
            },
          ],
        })),
      clearChat: () =>
        set({
          chatMessages: [
            {
              ...WELCOME_MESSAGE,
              text: "Chat cleared! How can I help you learn about Chandru's skills and projects?",
            },
          ],
        }),
    }),
    {
      name: "chandru-portfolio-store",
      skipHydration: true, // Prevent SSR/client mismatch — we rehydrate manually
      partialize: (state) => ({
        theme: state.theme,
        chatMessages: state.chatMessages,
        token: state.token,
        user: state.user,
      }),
    }
  )
);

