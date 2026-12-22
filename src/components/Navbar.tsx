"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const navLinks = [
  { href: "/", label: "~/" },
  { href: "/docs", label: "Docs" },
  { href: "/docs/getting-started", label: "Install" },
  { href: "/docs/features", label: "Features" },
  { href: "/docs/keybindings", label: "Shortcuts" },
  { href: "/docs/news", label: "News" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <nav aria-label="Main navigation" className="sticky top-0 z-50 border-b border-yuki-border bg-yuki-bg">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex min-h-11 items-center gap-2 text-lg tracking-tight" aria-label="Yuki home">
          <span className="text-yuki-accent" aria-hidden="true">
            &gt;_
          </span>
          <span>yuki<span className="text-yuki-muted">.ide</span></span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                aria-label={link.href === "/" ? "Home" : undefined}
                className={`inline-flex min-h-11 items-center px-3 text-sm rounded transition-colors ${
                  active
                    ? "text-yuki-accent bg-yuki-surface"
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
            className="gb-btn-secondary !p-3"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <>
                 <Sun className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                 <Moon className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>

          <a
            href="https://github.com/the-priyankaa/YUKI-ide"
            target="_blank"
            rel="noopener noreferrer"
            className="gb-btn-secondary !px-3"
          >
            GitHub ↗
          </a>
        </div>

        {/* Mobile right buttons */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggle}
            className="gb-btn-secondary min-w-11 !px-3"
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
            className="gb-btn-secondary min-w-11 !px-3"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div id="mobile-navigation" className="border-t border-yuki-border bg-yuki-bg px-4 pb-4 pt-2 md:hidden" onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMobileOpen(false);
            document.querySelector<HTMLButtonElement>('[aria-controls="mobile-navigation"]')?.focus();
          }
        }}>
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                aria-label={link.href === "/" ? "Home" : undefined}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-11 items-center px-3 py-2 text-sm rounded transition-colors ${
                  active
                    ? "text-yuki-accent bg-yuki-surface"
                    : "text-yuki-muted hover:text-yuki-accent hover:bg-yuki-surface"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="mt-2 pt-2">
            <a
              href="https://github.com/the-priyankaa/YUKI-ide"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center px-3 py-2 text-sm text-yuki-muted hover:text-yuki-accent"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
