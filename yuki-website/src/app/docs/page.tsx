import Link from "next/link";

export default function DocsPage() {
  return (
    <div>
      <div className="mb-2 font-mono text-xs text-yuki-border">◆ ◆ ◆ DOCS ◆ ◆ ◆</div>
      <h1 className="text-2xl font-bold font-mono text-yuki-accent lcd-glow">
        ▸ YUKI.IDE DOCUMENTATION
      </h1>
      <p className="mt-2 font-mono text-sm text-yuki-muted">
        # A zero-dependency terminal text editor. Python stdlib only.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Link
          href="/docs/getting-started"
          className="gb-border p-5 transition-all hover:border-yuki-accent hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-accent lcd-glow tracking-wider">
            ▶ GETTING STARTED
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
            ▶ FEATURES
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
            ▶ KEYBINDINGS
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
            ▶ CONFIGURATION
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
            ▶ EXTENSIONS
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
            ▶ CLI REFERENCE
          </h3>
          <p className="mt-1 font-mono text-xs text-yuki-muted">
            Command-line options and usage.
          </p>
        </Link>
      </div>
    </div>
  );
}
