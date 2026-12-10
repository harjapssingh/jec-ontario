import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import { navigation } from "../content/site";

type Theme = "light" | "dark";

export default function SiteHeader({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const { pathname } = useLocation();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const isHome = pathname === "/";

  useEffect(() => {
    menuRef.current?.removeAttribute("open");
  }, [pathname]);

  return (
    <header className={`site-header${isHome ? " site-header--over-image" : ""}`}>
      <div className="site-header__inner">
        <Link className="brand" to="/" aria-label="JEC Ontario home">
          <img className="brand__mark" src="/images/jec-mark-white.png" alt="" width="44" height="44" />
          <span className="brand__name">JEC <em>Ontario</em></span>
        </Link>

        <div className="site-header__controls">
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? "nav-link is-active" : "nav-link"}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z"/></svg>
            )}
          </button>

          <details className="mobile-menu" ref={menuRef}>
            <summary><span>Menu</span><span className="mobile-menu__glyph" aria-hidden="true" /></summary>
            <nav className="mobile-menu__panel" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <NavLink key={item.to} to={item.to} onClick={() => menuRef.current?.removeAttribute("open")}>
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
