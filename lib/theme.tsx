"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";
const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({ theme: "dark", toggle: () => {} });

function applyTheme(theme: Theme) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem("dsa.theme", theme);
  } catch {
    /* ignore */
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    let t: Theme = "dark";
    try {
      const saved = localStorage.getItem("dsa.theme");
      if (saved === "light" || saved === "dark") t = saved;
      else if (window.matchMedia?.("(prefers-color-scheme: light)").matches) t = "light";
    } catch {
      /* ignore */
    }
    setTheme(t);
    applyTheme(t);
    // Respect OS-level reduced motion by toggling a class we can key off.
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (media?.matches) document.documentElement.classList.add("reduce-motion");
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      applyTheme(next);
      return next;
    });
  }, []);

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
