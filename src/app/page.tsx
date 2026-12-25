import Link from "next/link";
import { languages, yukiVersion, yukiSource } from "@/data/yuki";
import CopyButton from "@/components/CopyButton";
import { ArrowUpRight, GitBranch, Terminal, Zap, Palette, Search, FolderTree, Image, Bot, Rocket, Puzzle } from "lucide-react";

const features = [
  { icon: Zap, title: "Zero dependencies", description: "Built with Python’s standard library. No extra packages to manage.", href: "/docs/getting-started", command: "python · stdlib" },
  { icon: Palette, title: "15 built-in themes", description: "From Catppuccin Mocha to Solarized Light. Make your editor your own.", href: "/docs/features/themes", command: ":theme" },
  { icon: Search, title: "Syntax highlighting", description: "Python, TypeScript, Kotlin, Dart, Vue, and more, plus build and configuration files.", href: "/docs/features/syntax-highlighting", command: `${languages.length} language & format modes` },
  { icon: FolderTree, title: "File explorer", description: "Search, create, rename, and organize files from your keyboard.", href: "/docs/features/file-explorer", command: "./src/" },
  { icon: GitBranch, title: "Git integration", description: "Stage changes, commit, switch branches, and push from the editor.", href: "/docs/features/git", command: "git status" },
  { icon: Image, title: "Image viewer", description: "Open images in your browser or switch to the terminal viewer on demand.", href: "/docs/features/image-viewer", command: "Ctrl-\\" },
  { icon: Terminal, title: "Integrated terminal", description: "Run, compile, and restart code with terminal tabs, split panes, and scrollback.", href: "/docs/features/terminal", command: "F5 · F6 · F7" },
  { icon: Search, title: "Language servers", description: "Optional completions, diagnostics, definitions, rename, formatting, and quick fixes.", href: "/docs/features/lsp", command: "LSP · optional" },
  { icon: Bot, title: "AI completions", description: "Codeium ghost text alongside local keyword and identifier suggestions.", href: "/docs/features/ai-completions", command: "suggest →" },
  { icon: Rocket, title: "Quick open", description: "Fuzzy file search runs in the background while you keep typing.", href: "/docs/features/quick-open", command: "> find file" },
  { icon: Puzzle, title: "Python extensions", description: "Extend the editor with a plugin lifecycle written in plain Python.", href: "/docs/extensions", command: "def setup():" },
];

const themes = [
  "Monokai", "Dracula", "Solarized Dark", "Solarized Light", "Nord",
  "One Dark", "Tokyo Night", "Gruvbox Dark", "Catppuccin Mocha",
  "Rose Pine", "GitHub Light", "Zenburn", "Everforest", "Ayu", "Default",
];

const INSTALL_CMD = "curl -fsSL https://raw.githubusercontent.com/the-priyankaa/YUKI-ide/main/install.sh | bash";

export default function Home() {
  return (
    <>
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6" data-enter>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
            <div>
              <p className="section-label flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-yuki-accent" />
                yuki.ide / terminal-native
              </p>
              <h1 id="hero-title" className="hero-heading">
                Your terminal.<br />
                <span className="text-yuki-accent">Your code editor.</span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-8 text-yuki-muted">
                Yuki is a zero-dependency terminal editor built with Python.
                Edit code, work with Git, and get AI completions without leaving your shell.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/docs/getting-started" className="gb-btn">
                  Install Yuki <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/docs" className="gb-btn-secondary">
                  Read the docs <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-6 text-sm text-yuki-muted">macOS + Linux <span aria-hidden="true" className="mx-2">/</span> No external Python packages</p>
              <a href={yukiSource} className="mt-3 inline-block text-sm text-yuki-accent hover:underline">YUKI v{yukiVersion} · current main source</a>
            </div>

            <div className="terminal-window" role="img" aria-label="Yuki editor preview with a file explorer, highlighted Python code, and a Git status bar">
              <div className="terminal-header">
                <span className="terminal-dot bg-yuki-pink" />
                <span className="terminal-dot bg-yuki-orange" />
                <span className="terminal-dot bg-yuki-accent" />
                <span className="ml-3 text-xs text-yuki-muted">yuki — main.py</span>
                <Terminal size={14} className="ml-auto text-yuki-muted" aria-hidden="true" />
              </div>
              <div className="flex min-h-80">
                <div className="hidden w-32 shrink-0 border-r border-yuki-border px-4 py-6 text-xs leading-8 sm:block lg:hidden xl:block">
                  <div className="mb-2 text-yuki-muted">~/project</div>
                  <div className="text-yuki-accent">▾ src</div>
                  <div className="text-yuki-accent"> main.py</div>
                  <div className="text-yuki-muted"> buffer.py<br /> themes.py<br /> git.py</div>
                  <div className="mt-3 text-yuki-muted">▸ tests</div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="border-b border-yuki-border px-5 py-3 text-xs text-yuki-accent">main.py <span className="ml-6 text-yuki-muted">M</span></div>
                  <pre className="editor-code" aria-hidden="true"><code>
                    <span className="editor-line"><span className="text-yuki-pink">import</span> curses</span>
                    <span className="editor-line"><span className="text-yuki-pink">from</span> buffer <span className="text-yuki-pink">import</span> Buffer</span>
                    <span className="editor-line"> </span>
                    <span className="editor-line"><span className="text-yuki-pink">class</span> <span className="text-yuki-orange">Editor</span>:</span>
                    <span className="editor-line">{"    "}<span className="text-yuki-pink">def</span> <span className="text-yuki-purple">__init__</span>(self):</span>
                    <span className="editor-line">{"        "}self.buffer = Buffer()</span>
                    <span className="editor-line">{"        "}self.theme = <span className="text-yuki-accent">&quot;nord&quot;</span></span>
                    <span className="editor-line"> </span>
                    <span className="editor-line">{"    "}<span className="text-yuki-pink">def</span> <span className="text-yuki-purple">run</span>(self):</span>
                    <span className="editor-line">{"        "}self._loop()<span className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 bg-yuki-accent" /></span>
                  </code></pre>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-yuki-border bg-yuki-surface px-4 py-3 text-xs">
                <span className="flex items-center gap-2 text-yuki-accent"><GitBranch size={13} aria-hidden="true" /> main <span className="text-yuki-muted">~2</span></span>
                <span className="text-yuki-muted">Python <span className="ml-3">UTF-8</span></span>
              </div>
            </div>
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-yuki-border pt-5 text-xs text-yuki-muted">
            <span><span className="text-yuki-accent">~/</span> built for the keyboard</span>
            <a href="https://github.com/the-priyankaa/YUKI-ide" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-yuki-accent">View source on GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28" aria-labelledby="features-title">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="section-label">01 / editor toolkit</p>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <h2 id="features-title" className="section-heading">Your workspace<br />inside the shell.</h2>
            <p className="max-w-sm text-sm leading-7 text-yuki-muted">From your first file to your next commit, keep your tools where you write code.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Link key={feature.title} href={feature.href} className="feature-card group">
                <div className="flex items-center justify-between">
                  <feature.icon size={21} className="text-yuki-accent" aria-hidden="true" />
                  <ArrowUpRight size={16} className="text-yuki-muted transition-colors group-hover:text-yuki-accent" aria-hidden="true" />
                </div>
                <h3 className="mt-7 text-base font-medium">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-yuki-muted">{feature.description}</p>
                <div className="mt-6 border-t border-yuki-border pt-4 text-xs text-yuki-accent">{feature.command}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-yuki-border bg-yuki-surface/50 py-20 sm:py-28" aria-labelledby="themes-title">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 id="themes-title" className="section-heading">Your editor, your colors.</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-yuki-muted">Pick a familiar palette or try something new. Dark and light themes are built in.</p>
            <Link href="/docs/features/themes" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm text-yuki-accent hover:underline">Configure your theme <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="flex flex-wrap content-center gap-3">
            {themes.map((theme) => <span key={theme} className="gb-tag text-yuki-muted">{theme}</span>)}
          </div>
        </div>
      </section>

      <section id="install" className="py-20 sm:py-28" aria-labelledby="install-title">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="section-label">02 / getting started</p>
          <h2 id="install-title" className="section-heading">Install Yuki in one command.</h2>
          <p className="mt-5 text-sm leading-7 text-yuki-muted">Install on macOS or Linux, then run <code className="text-yuki-accent">yuki</code> to open Yuki.</p>
          <div className="terminal-window mt-8">
            <div className="terminal-header">
              <Terminal size={16} className="text-yuki-accent" aria-hidden="true" />
              <span className="ml-1 text-xs text-yuki-muted">~/ install-yuki</span>
              <div className="ml-auto"><CopyButton text={INSTALL_CMD} /></div>
            </div>
            <div className="install-command">
              <span className="text-yuki-accent" aria-hidden="true">$</span>
              <code>{INSTALL_CMD}</code>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/docs/getting-started" className="gb-btn">Read the setup guide <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link href="/docs/keybindings" className="gb-btn-secondary">See keyboard shortcuts</Link>
          </div>
        </div>
      </section>

      <section id="news" className="border-t border-yuki-border py-20 sm:py-28" aria-labelledby="news-title">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="section-label">03 / news</p>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h2 id="news-title" className="section-heading">Latest updates.</h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-yuki-muted">
                Brief notes from the current YUKI main source (v{yukiVersion}).
              </p>
            </div>
            <Link href="/docs/news" className="inline-flex min-h-11 items-center gap-2 text-sm text-yuki-accent hover:underline">
              All news <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 space-y-4">
            <div className="gb-border bg-yuki-surface/20 p-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-mono text-sm font-bold text-yuki-accent">v0.1.4</span>
                <span className="font-mono text-xs text-yuki-muted">2026-12-23</span>
                <span className="font-mono text-xs text-yuki-muted">30 new language modes</span>
              </div>
              <p className="mt-3 font-mono text-xs text-yuki-muted">&gt; 85 modes with new highlighting, local completions, and indentation rules, plus expanded language tests and a macOS symlink test fix.</p>
            </div>
            <div className="gb-border bg-yuki-surface/20 p-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-mono text-sm font-bold text-yuki-accent">v0.1.3</span>
                <span className="font-mono text-xs text-yuki-muted">2026-12-21</span>
                <span className="font-mono text-xs text-yuki-muted">Application update/uninstall</span>
              </div>
              <p className="mt-3 font-mono text-xs text-yuki-muted">&gt; Confirmed update/uninstall flows, SHA256-verified release updates, and current main-source docs/features.</p>
            </div>
            <div className="gb-border bg-yuki-surface/20 p-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-mono text-sm font-bold text-yuki-accent">v0.1.2</span>
                <span className="font-mono text-xs text-yuki-muted">2026-12-21</span>
                <span className="font-mono text-xs text-yuki-muted">Integrated terminal</span>
              </div>
              <p className="mt-3 font-mono text-xs text-yuki-muted">&gt; Embedded PTY terminal, bounded scrollback, and in-editor run/compile support.</p>
            </div>
            <div className="gb-border bg-yuki-surface/20 p-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-mono text-sm font-bold text-yuki-accent">v0.1.1</span>
                <span className="font-mono text-xs text-yuki-muted">2026-12-20</span>
                <span className="font-mono text-xs text-yuki-muted">Refactor</span>
              </div>
              <p className="mt-3 font-mono text-xs text-yuki-muted">&gt; Code structure refactor and maintainability updates.</p>
            </div>
            <div className="gb-border bg-yuki-surface/20 p-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-mono text-sm font-bold text-yuki-accent">v0.1.0</span>
                <span className="font-mono text-xs text-yuki-muted">2026-12-20</span>
                <span className="font-mono text-xs text-yuki-muted">Rust integration</span>
              </div>
              <p className="mt-3 font-mono text-xs text-yuki-muted">&gt; Rust integration groundwork, performance benchmarks, and CI/CD updates.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
