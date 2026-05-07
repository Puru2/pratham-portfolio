"use client";
import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import Image from "next/image";

const links = ["About", "Projects", "Skills", "Contact"];

function getInitialTheme(): string {
    if (typeof window === "undefined") return "dark";
    try {
        return (
            localStorage.getItem("theme") ||
            (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
        );
    } catch {
        return "dark";
    }
}

export default function Navbar() {
    const [theme, setTheme] = useState<string>("dark"); // SSR-safe default
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    // Sync theme from DOM on mount (no setState cascades)
    useEffect(() => {
        const t = getInitialTheme();
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTheme(t);
        document.documentElement.setAttribute("data-theme", t);
    }, []);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handler, { passive: true });
        return () => window.removeEventListener("scroll", handler);
    }, []);

    const toggleTheme = () => {
        const next = theme === "dark" ? "light" : "dark";
        setTheme(next);
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch { }
    };

    return (
        <header style={{
            position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
            background: scrolled ? "color-mix(in oklab, var(--bg) 85%, transparent)" : "transparent",
            backdropFilter: scrolled ? "blur(16px)" : "none",
            borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
            transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
        }}>
            <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
                {/* Logo */}
                <a href="#" style={{
                    display: "flex", alignItems: "center", gap: "0.5rem",
                    fontFamily: "var(--font-display)", fontWeight: 800,
                    fontSize: "1.25rem", letterSpacing: "-0.02em", color: "var(--text)",
                }}>
                    <Image
                        src="/icon.png"
                        alt="Pratham Aggarwal logo"
                        width={32}
                        height={32}
                        style={{ borderRadius: 8 }}
                    />
                    Pratham Aggarwal
                </a>

                {/* Desktop nav */}
                <nav style={{ display: "flex", alignItems: "center", gap: "var(--space-8)" }} className="desktop-nav" aria-label="Main navigation">
                    {links.map(link => (
                        <a key={link} href={`#${link.toLowerCase()}`} style={{
                            fontSize: "var(--text-sm)", fontWeight: 500, color: "var(--text-muted)",
                            transition: "color 0.2s",
                        }}
                            onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
                            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
                        >{link}</a>
                    ))}
                    <button onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} style={{
                        padding: "var(--space-2)", borderRadius: "var(--radius-md)", color: "var(--text-muted)",
                        border: "1px solid var(--border)", display: "flex", alignItems: "center", transition: "all 0.2s",
                    }}
                        onMouseEnter={e => { e.currentTarget.style.color = "var(--primary)"; e.currentTarget.style.borderColor = "var(--primary)"; }}
                        onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.borderColor = "var(--border)"; }}
                    >
                        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                    </button>
                </nav>

                {/* Mobile controls */}
                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }} className="mobile-controls">
                    <button onClick={toggleTheme} aria-label="Toggle theme" style={{
                        padding: "var(--space-2)", borderRadius: "var(--radius-md)", color: "var(--text-muted)",
                        border: "1px solid var(--border)", display: "flex",
                    }}>
                        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                    </button>
                    <button onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu" style={{ padding: "var(--space-2)", display: "flex", color: "var(--text)" }}>
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile dropdown */}
            {menuOpen && (
                <div style={{
                    background: "var(--surface)", borderTop: "1px solid var(--border)",
                    padding: "var(--space-4) var(--space-6) var(--space-6)",
                    display: "flex", flexDirection: "column", gap: "var(--space-2)",
                }}>
                    {links.map(link => (
                        <a key={link} href={`#${link.toLowerCase()}`}
                            onClick={() => setMenuOpen(false)}
                            style={{
                                fontSize: "var(--text-base)", fontWeight: 500, color: "var(--text-muted)",
                                padding: "var(--space-3) 0", borderBottom: "1px solid var(--divider)",
                                transition: "color 0.2s",
                            }}
                            onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
                            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
                        >{link}</a>
                    ))}
                </div>
            )}

            <style>{`
        @media (min-width: 640px) { .mobile-controls { display: none !important; } }
        @media (max-width: 639px) { .desktop-nav { display: none !important; } }
      `}</style>
        </header>
    );
}