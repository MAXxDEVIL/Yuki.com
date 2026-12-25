import Link from "next/link";
import { yukiSource, yukiVersion } from "@/data/yuki";

export default function DocsPage() {
  return (
    <div>
      <div className="section-label">~/ docs / overview</div>
      <h1 className="text-2xl font-bold font-mono text-yuki-accent lcd-glow">
        Yuki documentation
      </h1>
      <p className="mt-2 font-mono text-sm text-yuki-muted">
        YUKI v{yukiVersion}: a terminal editor with no external Python packages and optional C/Rust acceleration.
      </p>
      <p className="mt-3 text-sm text-yuki-muted">
        Documentation checked against <a href={yukiSource} className="text-yuki-accent hover:underline">main at 717f95d</a>.
        The source version remains {yukiVersion}; main-branch features may differ from packaged releases.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Link
          href="/docs/getting-started"
          className="gb-border p-5 transition-all hover:border-yuki-accent hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-accent lcd-glow tracking-wider">
                  Getting started
          </h3>
          <p className="mt-1 font-mono text-xs text-yuki-muted">
            Install YUKI in one command and start editing.
          </p>
        </Link>

        <Link
          href="/docs/features"
          className="gb-border p-5 transition-all hover:border-yuki-accent hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-accent lcd-glow tracking-wider">
                  Features
          </h3>
          <p className="mt-1 font-mono text-xs text-yuki-muted">
            Syntax highlighting, themes, git, AI completions, and more.
          </p>
        </Link>

        <Link
          href="/docs/keybindings"
          className="gb-border p-5 transition-all hover:border-yuki-accent hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-accent lcd-glow tracking-wider">
                  Keybindings
          </h3>
          <p className="mt-1 font-mono text-xs text-yuki-muted">
            Complete keyboard shortcut reference.
          </p>
        </Link>

        <Link
          href="/docs/configuration"
          className="gb-border p-5 transition-all hover:border-yuki-accent hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-accent lcd-glow tracking-wider">
                  Configuration
          </h3>
          <p className="mt-1 font-mono text-xs text-yuki-muted">
            Settings, themes, auto-save, and more.
          </p>
        </Link>

        <Link
          href="/docs/extensions"
          className="gb-border p-5 transition-all hover:border-yuki-accent hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-accent lcd-glow tracking-wider">
                  Extensions
          </h3>
          <p className="mt-1 font-mono text-xs text-yuki-muted">
            Write plugins for YUKI in plain Python.
          </p>
        </Link>

        <Link
          href="/docs/cli"
          className="gb-border p-5 transition-all hover:border-yuki-accent hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-accent lcd-glow tracking-wider">
                  CLI reference
          </h3>
          <p className="mt-1 font-mono text-xs text-yuki-muted">
            Command-line options and usage.
          </p>
        </Link>

        <Link
          href="/docs/news"
          className="gb-border p-5 transition-all hover:border-yuki-accent hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-accent lcd-glow tracking-wider">
                  News
          </h3>
          <p className="mt-1 font-mono text-xs text-yuki-muted">
            Brief notes on the latest YUKI updates.
          </p>
        </Link>
      </div>
    </div>
  );
}
