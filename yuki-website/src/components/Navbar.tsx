"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const navLinks = [
  { href: "/", label: "HOME" },
  { href: "/docs", label: "DOCS" },
  { href: "/docs/getting-started", label: "START" },
  { href: "/docs/features", label: "FEAT" },
  { href: "/docs/keybindings", label: "KEYS" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <nav className="sticky top-0 z-50 border-b-2 border-yuki-border bg-yuki-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="gb-label border-yuki-accent text-yuki-accent lcd-glow">
            ★ YUKI
          </span>
          <span className="text-[10px] text-yuki-muted font-mono hidden sm:inline">
            .ide
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 text-xs font-mono tracking-wider rounded-full transition-all ${
                  active
                    ? "text-yuki-bg bg-yuki-accent font-bold shadow-[0_0_12px_var(--glow)]"
                    : "text-yuki-muted hover:text-yuki-accent hover:bg-yuki-surface"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* CTA buttons */}
        <div className="hidden items-center gap-2 md:flex">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            className="gb-btn !py-1.5 !px-3 !text-[10px] flex items-center gap-1.5"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" /> LIGHT
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" /> DARK
              </>
            )}
          </button>

          <a
            href="https://github.com/the-priyankaa/YUKI-ide"
            target="_blank"
            rel="noopener noreferrer"
            className="gb-btn-secondary !py-1.5 !px-3 !text-[10px]"
          >
            [GH]
          </a>
        </div>

        {/* Mobile right buttons */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggle}
            className="gb-btn !py-1 !px-2.5 !text-[10px] flex items-center justify-center"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="gb-btn-secondary !py-1 !px-2.5 !text-[10px]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="bg-yuki-bg px-4 pb-3 pt-2 md:hidden">
          <div className="mb-2 text-center font-mono text-[10px] text-yuki-muted">
            · · · MENU · · ·
          </div>
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 text-xs font-mono tracking-wider rounded-lg transition-all ${
                  active
                    ? "text-yuki-bg bg-yuki-accent font-bold"
                    : "text-yuki-muted hover:text-yuki-accent hover:bg-yuki-surface"
                }`}
              >
                {active ? `▶ ${link.label}` : link.label}
              </Link>
            );
          })}
          <div className="mt-2 pt-2">
            <a
              href="https://github.com/the-priyankaa/YUKI-ide"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-2 text-xs font-mono text-yuki-muted hover:text-yuki-accent"
            >
              [GH] GitHub
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
