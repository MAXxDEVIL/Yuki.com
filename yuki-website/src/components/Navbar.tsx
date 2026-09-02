"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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
          <span className="retro-badge border-yuki-green text-yuki-green phosphor">
            ▌ YUKI
          </span>
          <span className="text-xs text-yuki-muted font-mono hidden sm:inline">
            v1.0
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-0 md:flex">
          {navLinks.map((link, i) => {
            const active = pathname === link.href;
            return (
              <span key={link.href} className="flex items-center">
                {i > 0 && <span className="text-yuki-border mx-1">│</span>}
                <Link
                  href={link.href}
                  className={`px-3 py-1.5 text-xs font-mono tracking-wider transition-colors ${
                    active
                      ? "text-yuki-green phosphor bg-yuki-surface"
                      : "text-yuki-muted hover:text-yuki-green"
                  }`}
                >
                  {active ? `▶ ${link.label}` : link.label}
                </Link>
              </span>
            );
          })}
        </div>

        {/* CTA buttons */}
        <div className="hidden items-center gap-2 md:flex">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            className="retro-btn !py-1.5 !px-3 !text-xs !border-yuki-muted !text-yuki-muted hover:!bg-yuki-muted hover:!text-yuki-bg hover:!border-yuki-muted"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "☀ LIGHT" : "● DARK"}
          </button>

          <a
            href="https://github.com/the-priyankaa/YUKI-ide"
            target="_blank"
            rel="noopener noreferrer"
            className="retro-btn !py-1.5 !px-3 !text-xs"
          >
            [GH]
          </a>
        </div>

        {/* Mobile right buttons */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggle}
            className="retro-btn !py-1 !px-2 !text-[10px] !border-yuki-muted !text-yuki-muted"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "☀" : "●"}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1.5 text-yuki-muted hover:text-yuki-green font-mono"
            aria-label="Toggle menu"
          >
            {mobileOpen ? "[×]" : "[≡]"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t-2 border-yuki-border bg-yuki-bg px-4 pb-3 pt-2 md:hidden">
          <div className="mb-2 text-[10px] text-yuki-muted font-mono">── MENU ──</div>
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-1.5 text-xs font-mono tracking-wider transition-colors ${
                  active
                    ? "text-yuki-green phosphor bg-yuki-surface"
                    : "text-yuki-muted hover:text-yuki-green"
                }`}
              >
                {active ? `▶ ${link.label}` : `  ${link.label}`}
              </Link>
            );
          })}
          <div className="mt-2 border-t border-yuki-border pt-2">
            <a
              href="https://github.com/the-priyankaa/YUKI-ide"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-1.5 text-xs font-mono text-yuki-muted hover:text-yuki-green"
            >
              [GH] GitHub
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
