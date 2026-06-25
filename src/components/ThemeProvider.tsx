"use client";

import React, { useEffect } from "react";
import { usePortfolioStore } from "@/store/usePortfolioStore";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = usePortfolioStore((state) => state.theme);

  // Apply theme class to <html> element on client only
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
    }
  }, [theme]);

  // Always render children directly — no conditional wrapper div
  // This prevents the server vs client HTML structure mismatch
  return <>{children}</>;
}
