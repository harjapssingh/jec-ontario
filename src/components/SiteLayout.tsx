import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        let id = hash.slice(1);
        try { id = decodeURIComponent(id); } catch { /* Keep the literal hash if a URL contains malformed escapes. */ }
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
            block: "start",
          });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);
  return null;
}

type Theme = "light" | "dark";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  let theme: Theme;
  try {
    const saved = window.localStorage.getItem("jec-theme");
    theme = saved === "light" || saved === "dark"
      ? saved
      : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  return theme;
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [hasToggledTheme, setHasToggledTheme] = useState(false);
  const themeTransitionTimer = useRef<number | undefined>(undefined);
  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add("theme-transitioning");
    window.clearTimeout(themeTransitionTimer.current);
    themeTransitionTimer.current = window.setTimeout(() => root.classList.remove("theme-transitioning"), 560);
    setHasToggledTheme(true);
    setTheme((current) => current === "dark" ? "light" : "dark");
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try { window.localStorage.setItem("jec-theme", theme); } catch { /* Theme still works for this visit. */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0d1820" : "#ffffff");
  }, [theme]);
  useEffect(() => {
    const titles: Record<string, string> = {
      "/": "Home",
      "/about": "About",
      "/team": "Team",
      "/events": "Events",
      "/sponsors": "Sponsors",
      "/press": "JEC Press",
      "/contact": "Contact",
    };
    const normalizedPath = pathname === "/" ? pathname : pathname.replace(/\/+$/, "");
    const page = titles[normalizedPath];
    document.title = page
      ? `${page} | JEC Ontario — Equal opportunity through financial literacy`
      : "Page not found | JEC Ontario";
  }, [pathname]);
  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top" />
      <SiteHeader theme={theme} animateThemeIcon={hasToggledTheme} onToggleTheme={toggleTheme} />
      <main key={pathname} id="main" className="page-enter">{children}</main>
      <SiteFooter />
    </>
  );
}
