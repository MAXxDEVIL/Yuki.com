"use client";

import Link from "next/link";
import CopyButton from "@/components/CopyButton";
import { Zap, Palette, Search, FolderTree, GitBranch, Image, Bot, Rocket, Puzzle } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "ZERO DEPS",
    description: "Python stdlib only. No pip, no cargo, no npm.",
  },
  {
    icon: Palette,
    title: "15 THEMES",
    description: "Monokai, Dracula, Solarized, Nord, Tokyo Night, Catppuccin, Rose Pine.",
  },
  {
    icon: Search,
    title: "17 LANGS",
    description: "Python, JS, TS, HTML, CSS, C, C++, Java, Rust, Go, JSON, YAML, MD, Shell.",
  },
  {
    icon: FolderTree,
    title: "FILE TREE",
    description: "Tree view with search, create, delete, rename. Keyboard-driven.",
  },
  {
    icon: GitBranch,
    title: "GIT BUILT-IN",
    description: "Stage, commit, push, pull, branch, stash — all from the editor.",
  },
  {
    icon: Image,
    title: "IMG VIEWER",
    description: "PNG/BMP/PPM in-terminal. JPEG/GIF/WebP via Kitty/iTerm2.",
  },
  {
    icon: Bot,
    title: "AI SUGGEST",
    description: "Codeium ghost text + local keyword/identifier auto-suggest.",
  },
  {
    icon: Rocket,
    title: "QUICK OPEN",
    description: "Fuzzy file search on background threads. Never blocks typing.",
  },
  {
    icon: Puzzle,
    title: "EXTENSIONS",
    description: "Plugin system with setup/register lifecycle. Pure Python.",
  },
];

const themes = [
  "Monokai", "Dracula", "Solarized Dark", "Solarized Light", "Nord",
  "One Dark", "Tokyo Night", "Gruvbox Dark", "Catppuccin Mocha",
  "Rose Pine", "GitHub Light", "Zenburn", "Everforest", "Ayu",
];

const INSTALL_CMD = "curl -fsSL https://raw.githubusercontent.com/the-priyankaa/YUKI-ide/main/install.sh | bash";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-20">
          <div className="text-center">
            {/* Game Boy label badge */}
            <div className="mb-6 inline-flex items-center gap-2 gb-label border-yuki-accent text-yuki-accent lcd-glow">
              <span className="inline-block h-2 w-2 rounded-full bg-yuki-accent animate-pulse" />
              PLAYER 1 READY — v1.0
            </div>

            {/* Title */}
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-8xl font-mono lcd-glow-strong text-yuki-accent">
              YUKI<span className="text-yuki-pink">.</span>ide
            </h1>

            {/* Subtitle */}
            <p className="mx-auto mt-4 max-w-2xl font-mono text-sm text-yuki-muted sm:text-base">
              <span className="text-yuki-accent">▸</span> zero-dependency terminal text editor
              <br />
              <span className="text-yuki-accent">▸</span> python stdlib only — syntax highlighting, git, AI, image viewer
            </p>

            {/* Install command — Game Boy screen style */}
            <div className="mx-auto mt-8 max-w-xl">
              <div className="gb-screen">
                <div className="terminal-window">
                  <div className="terminal-header">
                    <div className="terminal-dot bg-yuki-pink" />
                    <div className="terminal-dot bg-yuki-orange" />
                    <div className="terminal-dot bg-yuki-accent" />
                    <span className="ml-2 text-[10px] font-mono text-yuki-muted tracking-widest">TERMINAL</span>
                    <div className="ml-auto">
                      <CopyButton text={INSTALL_CMD} />
                    </div>
                  </div>
                  <div className="p-4 font-mono text-xs sm:text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-yuki-accent select-none">$</span>
                      <span className="text-yuki-text">{INSTALL_CMD}</span>
                      <span className="cursor-blink inline-block h-4 w-2 bg-yuki-accent rounded-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA buttons — Game Boy A/B buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/docs/getting-started"
                className="gb-btn bg-transparent text-yuki-accent"
              >
                ▶ START GAME
              </Link>
              <a
                href="https://github.com/the-priyankaa/YUKI-ide"
                target="_blank"
                rel="noopener noreferrer"
                className="gb-btn-secondary bg-transparent text-yuki-muted"
              >
                [GH] SOURCE CODE
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <div className="font-mono text-xs text-yuki-border mb-2">◆ ◆ ◆ FEATURES ◆ ◆ ◆</div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-mono text-yuki-accent lcd-glow">
              ▸ EVERYTHING YOU NEED
            </h2>
            <p className="mx-auto mt-2 max-w-2xl font-mono text-xs text-yuki-muted">
              # Built from scratch with Python stdlib.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="gb-border p-5 transition-all hover:border-yuki-accent hover:shadow-[0_0_20px_var(--glow)] bg-yuki-surface/30"
              >
                <feature.icon className="h-7 w-7 text-yuki-accent" aria-hidden="true" />
                <h3 className="mt-2 text-sm font-bold font-mono text-yuki-accent lcd-glow tracking-wider">
                  {feature.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-yuki-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Themes Section */}
      <section className="bg-yuki-surface/20 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <div className="font-mono text-xs text-yuki-border mb-2">◆ ◆ ◆ THEMES ◆ ◆ ◆</div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-mono text-yuki-accent lcd-glow">
              ▸ 15 BUILT-IN THEMES
            </h2>
            <p className="mx-auto mt-2 max-w-2xl font-mono text-xs text-yuki-muted">
              # From Catppuccin Mocha to Solarized Light.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {themes.map((theme) => (
              <span key={theme} className="gb-tag text-yuki-muted hover:text-yuki-accent hover:border-yuki-accent transition-colors cursor-default">
                {theme}
              </span>
            ))}
            <span className="gb-tag border-yuki-accent text-yuki-accent">
              + default
            </span>
          </div>
        </div>
      </section>

      {/* Terminal Preview Section */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <div className="font-mono text-xs text-yuki-border mb-2">◆ ◆ ◆ PREVIEW ◆ ◆ ◆</div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-mono text-yuki-accent lcd-glow">
              ▸ RIGHT AT HOME IN YOUR TERMINAL
            </h2>
            <p className="mx-auto mt-2 max-w-2xl font-mono text-xs text-yuki-muted">
              # Syntax highlighting, file explorer, source control — all TUI.
            </p>
          </div>

          {/* Terminal mockup — Game Boy screen */}
          <div className="mx-auto mt-10 max-w-4xl">
            <div className="gb-screen">
              <div className="terminal-window">
                <div className="terminal-header">
                  <div className="terminal-dot bg-yuki-pink" />
                  <div className="terminal-dot bg-yuki-orange" />
                  <div className="terminal-dot bg-yuki-accent" />
                  <span className="ml-2 text-[10px] font-mono text-yuki-muted tracking-widest">STDEDIT — MAIN.PY</span>
                  <div className="ml-auto text-[10px] font-mono text-yuki-muted">YUKI.IDE</div>
                </div>
                <div className="p-4 font-mono text-[11px] leading-5 sm:text-xs sm:leading-6 terminal-crt">
                  <div className="flex">
                    {/* File tree sidebar */}
                    <div className="hidden w-44 shrink-0 border-r-2 border-yuki-border pr-4 sm:block">
                      <div className="text-yuki-accent lcd-glow font-bold">◆ SRC</div>
                      <div className="pl-3 text-yuki-text">├ main.py</div>
                      <div className="pl-3 text-yuki-text">├ buffer.py</div>
                      <div className="pl-3 text-yuki-text">├ tui.py</div>
                      <div className="pl-3 text-yuki-text">├ themes.py</div>
                      <div className="pl-3 text-yuki-text">├ git.py</div>
                      <div className="pl-3 text-yuki-pink">└ suggest.py</div>
                      <div className="mt-2 text-yuki-accent lcd-glow font-bold">◆ TESTS</div>
                      <div className="pl-3 text-yuki-text">├ test_buffer.py</div>
                      <div className="pl-3 text-yuki-text">└ test_themes.py</div>
                    </div>

                    {/* Editor content */}
                    <div className="flex-1 pl-4">
                      <div>
                        <span className="text-yuki-border select-none"> 1 │ </span>
                        <span className="text-yuki-pink">import</span>{" "}
                        <span className="text-yuki-text">curses</span>
                      </div>
                      <div>
                        <span className="text-yuki-border select-none"> 2 │ </span>
                        <span className="text-yuki-pink">import</span>{" "}
                        <span className="text-yuki-text">os</span>
                      </div>
                      <div>
                        <span className="text-yuki-border select-none"> 3 │ </span>
                      </div>
                      <div>
                        <span className="text-yuki-border select-none"> 4 │ </span>
                        <span className="text-yuki-accent lcd-glow">class</span>{" "}
                        <span className="text-yuki-orange">Editor</span>
                        <span className="text-yuki-text">:</span>
                      </div>
                      <div>
                        <span className="text-yuki-border select-none"> 5 │ </span>
                        <span className="text-yuki-accent lcd-glow">def</span>{" "}
                        <span className="text-yuki-orange">__init__</span>
                        <span className="text-yuki-text">(self, stdscr):</span>
                      </div>
                      <div>
                        <span className="text-yuki-border select-none"> 6 │ </span>
                        <span className="text-yuki-text">self.buffer = Buffer()</span>
                      </div>
                      <div>
                        <span className="text-yuki-border select-none"> 7 │ </span>
                        <span className="text-yuki-text">self.stdscr = stdscr</span>
                      </div>
                      <div>
                        <span className="text-yuki-border select-none"> 8 │ </span>
                        <span className="text-yuki-text">self.</span>
                        <span className="text-yuki-purple">theme</span>
                        <span className="text-yuki-text"> = </span>
                        <span className="text-yuki-orange">&quot;monokai&quot;</span>
                      </div>
                      <div>
                        <span className="text-yuki-border select-none"> 9 │ </span>
                      </div>
                      <div>
                        <span className="text-yuki-border select-none">10 │ </span>
                        <span className="text-yuki-accent lcd-glow">def</span>{" "}
                        <span className="text-yuki-orange">run</span>
                        <span className="text-yuki-text">(self):</span>
                      </div>
                      <div>
                        <span className="text-yuki-border select-none">11 │ </span>
                        <span className="text-yuki-text">self.</span>
                        <span className="text-yuki-purple">_loop</span>
                        <span className="text-yuki-text">()</span>
                      </div>
                      <div className="mt-0.5 border-l-2 border-yuki-accent pl-1">
                        <span className="text-yuki-border select-none">12 │ </span>
                        <span className="cursor-blink inline-block h-3.5 w-2 bg-yuki-accent rounded-sm" />
                      </div>
                    </div>
                  </div>

                  {/* Status bar */}
                  <div className="mt-2 flex items-center justify-between pt-2 font-mono text-[10px]">
                    <div className="flex items-center gap-3">
                      <span className="text-yuki-accent lcd-glow">● main</span>
                      <span className="text-yuki-muted">+0 ~2 -0</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-yuki-muted">UTF-8</span>
                      <span className="text-yuki-muted">PYTHON</span>
                      <span className="text-yuki-accent">LN 12 COL 1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Install Section */}
      <section className="bg-yuki-surface/20 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="font-mono text-xs text-yuki-border mb-2">◆ ◆ ◆ INSTALL ◆ ◆ ◆</div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-mono text-yuki-accent lcd-glow">
            ▸ INSERT CARTRIDGE
          </h2>
          <p className="mx-auto mt-2 max-w-xl font-mono text-xs text-yuki-muted">
            # macOS &amp; Linux. Windows coming soon.
          </p>

          <div className="mx-auto mt-8 max-w-2xl">
            <div className="gb-screen">
              <div className="terminal-window">
                <div className="terminal-header">
                  <div className="terminal-dot bg-yuki-pink" />
                  <div className="terminal-dot bg-yuki-orange" />
                  <div className="terminal-dot bg-yuki-accent" />
                  <div className="ml-auto">
                    <CopyButton text={INSTALL_CMD} />
                  </div>
                </div>
                <div className="p-4 font-mono text-xs sm:text-sm text-left terminal-crt">
                  <div className="text-yuki-muted"># ── Install YUKI ──</div>
                  <div>
                    <span className="text-yuki-accent">$</span>{" "}
                    <span className="text-yuki-text">{INSTALL_CMD}</span>
                  </div>
                  <div className="mt-2 text-yuki-muted"># ── Or with make ──</div>
                  <div>
                    <span className="text-yuki-accent">$</span>{" "}
                    <span className="text-yuki-text">make install</span>
                  </div>
                  <div className="mt-2 text-yuki-muted"># ── Start game ──</div>
                  <div>
                    <span className="text-yuki-accent">$</span>{" "}
                    <span className="text-yuki-text">stdedit</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/docs/getting-started"
              className="gb-btn bg-transparent text-yuki-accent"
            >
              ▶ READ THE DOCS
            </Link>
            <Link
              href="/docs/features"
              className="gb-btn-secondary bg-transparent text-yuki-muted"
            >
              [F] EXPLORE FEATURES
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
