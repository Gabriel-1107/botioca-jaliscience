import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translations, type Lang, type T } from "@/lib/i18n";

type Theme = "light" | "dark";

interface AppCtx {
  theme: Theme;
  toggleTheme: () => void;
  lang: Lang;
  toggleLang: () => void;
  t: T;
}

const Ctx = createContext<AppCtx | null>(null);

function getInitialTheme(): Theme {
  try {
    const s = localStorage.getItem("bj-theme");
    if (s === "dark" || s === "light") return s;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch { return "light"; }
}

function getInitialLang(): Lang {
  try {
    return localStorage.getItem("bj-lang") === "en" ? "en" : "es";
  } catch { return "es"; }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [lang,  setLang]  = useState<Lang>(getInitialLang);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("bj-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("bj-lang", lang);
  }, [lang]);

  const toggleTheme = () => setTheme(t => t === "light" ? "dark" : "light");
  const toggleLang  = () => setLang(l => l === "es" ? "en" : "es");

  return (
    <Ctx.Provider value={{ theme, toggleTheme, lang, toggleLang, t: translations[lang] }}>
      {children}
    </Ctx.Provider>
  );
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
