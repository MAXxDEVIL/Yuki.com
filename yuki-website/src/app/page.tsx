import Link from "next/link";
import CopyButton from "@/components/CopyButton";

const features = [
  {
    icon: "⚡",
    title: "Zero Dependencies",
    description: "Every import is Python stdlib. No pip install, no virtual environments, no network needed.",
  },
  {
    icon: "🎨",
    title: "15 Built-in Themes",
    description: "Monokai, Dracula, Solarized, Nord, Tokyo Night, Catppuccin Mocha, Rose Pine, and more.",
  },
  {
    icon: "🔍",
    title: "17 Languages",
    description: "Syntax highlighting for Python, JavaScript, TypeScript, HTML, CSS, C, C++, Java, Rust, Go, and more.",
  },
  {
    icon: "📂",
    title: "File Explorer",
    description: "Tree view with search, create, delete, rename, and copy path. Keyboard-driven navigation.",
  },
  {
    icon: "🔀",
    title: "Git Integration",
    description: "Stage, unstage, commit, push, pull, branch switch, stash — all from the editor.",
  },
  {
    icon: "🖼️",
    title: "Image Viewer",
    description: "Open PNG, BMP, PPM in-terminal via half-block truecolor. JPEG, GIF, WebP through Kitty/iTerm2 graphics.",
  },
  {
    icon: "🤖",
    title: "AI Completions",
    description: "Codeium inline ghost text (opt-in) plus local keyword/identifier auto-suggest per language.",
  },
  {
    icon: "🚀",
    title: "Quick Open",
    description: "Fuzzy file search with background indexing. Never blocks your typing, even on huge projects.",
  },
  {
    icon: "🧩",
    title: "Extensible",
    description: "Plugin system with setup/register lifecycle. Write extensions in plain Python.",
  },
];

const themes = [
  "Monokai",
  "Dracula",
  "Solarized Dark",
  "Solarized Light",
  "Nord",
  "One Dark",
  "Tokyo Night",
  "Gruvbox Dark",
  "Catppuccin Mocha",
  "Rose Pine",
  "GitHub Light",
  "Zenburn",
  "Everforest",
  "Ayu",
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-yuki-accent/5 via-transparent to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] bg-yuki-accent/5 blur-[120px] rounded-full" />

        <div className="relative mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-6 sm:pt-28 sm:pb-24">
          <div className="text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-yuki-border bg-yuki-surface/50 px-4 py-1.5 text-sm text-yuki-muted">
              <span className="inline-block h-2 w-2 rounded-full bg-yuki-green animate-pulse" />
              v1.0 — macOS & Linux
            </div>

            {/* Title */}
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              <span className="text-yuki-text">YUKI</span>
              <span className="text-yuki-accent">.</span>
              <span className="text-yuki-text">ide</span>
            </h1>

            {/* Subtitle */}
            <p className="mx-auto mt-4 max-w-2xl text-lg text-yuki-muted sm:text-xl">
              A zero-dependency terminal text editor. Python stdlib only.
              <br />
              Syntax highlighting, git integration, AI completions, image viewer — all in your terminal.
            </p>

            {/* Install command */}
            <div className="mx-auto mt-8 max-w-xl">
              <div className="terminal-window">
                <div className="terminal-header">
                  <div className="terminal-dot bg-[#ff5f57]" />
                  <div className="terminal-dot bg-[#febc2e]" />
                  <div className="terminal-dot bg-[#28c840]" />
                  <span className="ml-2 text-xs text-yuki-muted">Terminal</span>
                  <div className="ml-auto">
                    <CopyButton text="curl -fsSL https://raw.githubusercontent.com/the-priyankaa/YUKI-ide/main/install.sh | bash" />
                  </div>
                </div>
                <div className="p-4 font-mono text-sm">
                  <span className="text-yuki-green">$</span>{" "}
                  <span className="text-yuki-text">
                    curl -fsSL https://raw.githubusercontent.com/the-priyankaa/YUKI-ide/main/install.sh | bash
                  </span>
                  <span className="cursor-blink ml-0.5 inline-block h-4 w-2 bg-yuki-text" />
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/docs/getting-started"
                className="inline-flex items-center gap-2 rounded-lg bg-yuki-accent px-6 py-3 text-sm font-semibold text-yuki-bg transition-colors hover:bg-yuki-accent-hover"
              >
                Get Started
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <a
                href="https://github.com/the-priyankaa/YUKI-ide"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-yuki-border px-6 py-3 text-sm font-semibold text-yuki-text transition-colors hover:bg-yuki-surface"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-yuki-border py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need, nothing you don&apos;t
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-yuki-muted">
              Built from scratch with Python&apos;s standard library. No npm, no cargo, no go install. Just one command.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-yuki-border bg-yuki-surface/30 p-6 transition-all hover:border-yuki-accent/30 hover:bg-yuki-surface/60"
              >
                <div className="text-3xl">{feature.icon}</div>
                <h3 className="mt-3 text-lg font-semibold text-yuki-text">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-yuki-muted">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Themes Section */}
      <section className="border-t border-yuki-border bg-yuki-surface/30 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              15 themes to match your style
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-yuki-muted">
              From Catppuccin Mocha to Solarized Light. All built-in, zero config.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {themes.map((theme) => (
              <span
                key={theme}
                className="rounded-full border border-yuki-border bg-yuki-bg px-4 py-2 text-sm text-yuki-muted transition-colors hover:border-yuki-accent/50 hover:text-yuki-accent"
              >
                {theme}
              </span>
            ))}
            <span className="rounded-full border border-yuki-accent/30 bg-yuki-accent/10 px-4 py-2 text-sm text-yuki-accent">
              + default
            </span>
          </div>
        </div>
      </section>

      {/* Terminal Preview Section */}
      <section className="border-t border-yuki-border py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Looks right at home in your terminal
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-yuki-muted">
              Beautiful syntax highlighting, a file explorer, source control panel, and more — all in a TUI.
            </p>
          </div>

          {/* Terminal mockup */}
          <div className="mx-auto mt-12 max-w-4xl">
            <div className="terminal-window glow">
              <div className="terminal-header">
                <div className="terminal-dot bg-[#ff5f57]" />
                <div className="terminal-dot bg-[#febc2e]" />
                <div className="terminal-dot bg-[#28c840]" />
                <span className="ml-2 text-xs text-yuki-muted">stdedit — main.py</span>
                <div className="ml-auto text-xs text-yuki-muted">YUKI.ide</div>
              </div>
              <div className="p-4 font-mono text-xs leading-6 sm:text-sm sm:leading-7">
                <div className="flex">
                  {/* File tree sidebar */}
                  <div className="hidden w-48 shrink-0 border-r border-yuki-border pr-4 sm:block">
                    <div className="text-yuki-accent">📁 src</div>
                    <div className="pl-4 text-yuki-text">├ main.py</div>
                    <div className="pl-4 text-yuki-text">├ buffer.py</div>
                    <div className="pl-4 text-yuki-text">├ tui.py</div>
                    <div className="pl-4 text-yuki-text">├ themes.py</div>
                    <div className="pl-4 text-yuki-text">├ git.py</div>
                    <div className="pl-4 text-yuki-green">└ suggest.py</div>
                    <div className="mt-2 text-yuki-accent">📁 tests</div>
                    <div className="pl-4 text-yuki-text">├ test_buffer.py</div>
                    <div className="pl-4 text-yuki-text">└ test_themes.py</div>
                  </div>

                  {/* Editor content */}
                  <div className="flex-1 pl-4">
                    <div>
                      <span className="text-yuki-muted">1</span>{" "}
                      <span className="text-yuki-purple">import</span>{" "}
                      <span className="text-yuki-text">curses</span>
                    </div>
                    <div>
                      <span className="text-yuki-muted">2</span>{" "}
                      <span className="text-yuki-purple">import</span>{" "}
                      <span className="text-yuki-text">os</span>
                    </div>
                    <div>
                      <span className="text-yuki-muted">3</span>
                    </div>
                    <div>
                      <span className="text-yuki-muted">4</span>{" "}
                      <span className="text-yuki-accent">class</span>{" "}
                      <span className="text-yuki-green">Editor</span>
                      <span className="text-yuki-text">:</span>
                    </div>
                    <div>
                      <span className="text-yuki-muted">5</span>{" "}
                      <span className="text-yuki-accent">def</span>{" "}
                      <span className="text-yuki-green">__init__</span>
                      <span className="text-yuki-text">(self, stdscr):</span>
                    </div>
                    <div>
                      <span className="text-yuki-muted">6</span>{" "}
                      <span className="text-yuki-text">self.buffer = Buffer()</span>
                    </div>
                    <div>
                      <span className="text-yuki-muted">7</span>{" "}
                      <span className="text-yuki-text">self.stdscr = stdscr</span>
                    </div>
                    <div>
                      <span className="text-yuki-muted">8</span>{" "}
                      <span className="text-yuki-orange">self.theme</span>{" "}
                      <span className="text-yuki-text">= </span>
                      <span className="text-yuki-green">&quot;monokai&quot;</span>
                    </div>
                    <div>
                      <span className="text-yuki-muted">9</span>
                    </div>
                    <div>
                      <span className="text-yuki-muted">10</span>{" "}
                      <span className="text-yuki-accent">def</span>{" "}
                      <span className="text-yuki-green">run</span>
                      <span className="text-yuki-text">(self):</span>
                    </div>
                    <div>
                      <span className="text-yuki-muted">11</span>{" "}
                      <span className="text-yuki-text">self.</span>
                      <span className="text-yuki-orange">_loop</span>
                      <span className="text-yuki-text">()</span>
                    </div>
                    <div className="mt-1 border-l-2 border-yuki-accent pl-2 text-yuki-muted">
                      12│ <span className="cursor-blink inline-block h-3 w-1.5 bg-yuki-accent" />
                    </div>
                  </div>
                </div>

                {/* Status bar */}
                <div className="mt-2 flex items-center justify-between border-t border-yuki-border pt-2 text-xs">
                  <div className="flex items-center gap-3">
                    <span className="text-yuki-green">● main</span>
                    <span className="text-yuki-muted">+0 ~2 -0</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-yuki-muted">UTF-8</span>
                    <span className="text-yuki-muted">Python</span>
                    <span className="text-yuki-accent">Ln 12, Col 1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Install Section */}
      <section className="border-t border-yuki-border bg-yuki-surface/30 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Install in one command
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-yuki-muted">
            Works on macOS and Linux. Windows support coming soon.
          </p>

          <div className="mx-auto mt-8 max-w-2xl">
            <div className="terminal-window glow">
              <div className="terminal-header">
                <div className="terminal-dot bg-[#ff5f57]" />
                <div className="terminal-dot bg-[#febc2e]" />
                <div className="terminal-dot bg-[#28c840]" />
                <div className="ml-auto">
                  <CopyButton text="curl -fsSL https://raw.githubusercontent.com/the-priyankaa/YUKI-ide/main/install.sh | bash" />
                </div>
              </div>
              <div className="p-4 font-mono text-sm">
                <div className="text-yuki-muted"># Install YUKI</div>
                <div>
                  <span className="text-yuki-green">$</span>{" "}
                  <span className="text-yuki-text">
                    curl -fsSL https://raw.githubusercontent.com/the-priyankaa/YUKI-ide/main/install.sh | bash
                  </span>
                </div>
                <div className="mt-2 text-yuki-muted"># Or with make</div>
                <div>
                  <span className="text-yuki-green">$</span>{" "}
                  <span className="text-yuki-text">make install</span>
                </div>
                <div className="mt-2 text-yuki-muted"># Run it</div>
                <div>
                  <span className="text-yuki-green">$</span>{" "}
                  <span className="text-yuki-text">stdedit</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/docs/getting-started"
              className="inline-flex items-center gap-2 rounded-lg bg-yuki-accent px-6 py-3 text-sm font-semibold text-yuki-bg transition-colors hover:bg-yuki-accent-hover"
            >
              Read the Docs
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="/docs/features"
              className="inline-flex items-center gap-2 rounded-lg border border-yuki-border px-6 py-3 text-sm font-semibold text-yuki-text transition-colors hover:bg-yuki-surface"
            >
              Explore Features
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
