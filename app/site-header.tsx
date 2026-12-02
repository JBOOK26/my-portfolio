"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Theme = "dark" | "light";

const themeStorageKey = "portfolio-theme";
const themeChangeEvent = "portfolio-theme-change";
const navigation = ["Projects", "About", "Skills", "Activity", "Tour", "Contact"];

function subscribeToTheme(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(themeChangeEvent, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(themeChangeEvent, onStoreChange);
  };
}

function getThemeSnapshot(): Theme {
  try {
    return window.localStorage.getItem(themeStorageKey) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

export default function SiteHeader() {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.dataset.theme = getThemeSnapshot();
  }, [theme]);

  useEffect(() => {
    if (!menuOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }

    const desktop = window.matchMedia("(min-width: 1001px)");
    function handleViewportChange(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    desktop.addEventListener("change", handleViewportChange);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      desktop.removeEventListener("change", handleViewportChange);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem(themeStorageKey, nextTheme);
    window.dispatchEvent(new Event(themeChangeEvent));
  }

  return (
    <header
      className="site-header"
      ref={headerRef}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          closeMenu();
          menuButtonRef.current?.focus();
        }
      }}
    >
      <Link className="brand header-brand" href="/" onClick={closeMenu} aria-label="Justin Bucod's portfolio home">
        <span className="header-brand-copy"><strong>Justin Bucod<span className="brand-dot">.</span></strong><small>IT student &amp; developer</small></span>
      </Link>

      <nav
        id="primary-navigation"
        className={menuOpen ? "nav-links nav-open" : "nav-links"}
        aria-label="Main navigation"
      >
        {navigation.map((item) => (
          <Link key={item} href={`/#${item.toLowerCase()}`} onClick={closeMenu}>
            {item}
          </Link>
        ))}

        <Link className="nav-resume" href="/resume" onClick={closeMenu} aria-current={pathname === "/resume" ? "page" : undefined}>
          View resume
        </Link>
      </nav>

      <div className="header-controls">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>

        <button
          ref={menuButtonRef}
          type="button"
          className="icon-button menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          <span>Menu</span>
        </button>
      </div>
    </header>
  );
}
