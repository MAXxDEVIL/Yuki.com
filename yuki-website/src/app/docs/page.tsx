import Link from "next/link";

export default function DocsPage() {
  return (
    <div>
      <div className="mb-2 font-mono text-[10px] text-yuki-border">═══ DOCS ═══</div>
      <h1 className="text-2xl font-bold font-mono text-yuki-green phosphor">
        {'>'} YUKI.IDE DOCUMENTATION
      </h1>
      <p className="mt-2 font-mono text-sm text-yuki-muted">
        # A zero-dependency terminal text editor. Python stdlib only.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Link
          href="/docs/getting-started"
          className="retro-border p-5 transition-all hover:border-yuki-green hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20 group"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-green phosphor tracking-wider">
            ▶ GETTING STARTED
          </h3>
          <p className="mt-1 font-mono text-xs text-yuki-muted">
            Install YUKI in one command and start editing.
          </p>
        </Link>

        <Link
          href="/docs/features"
          className="retro-border p-5 transition-all hover:border-yuki-green hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20 group"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-green phosphor tracking-wider">
            ▶ FEATURES
          </h3>
          <p className="mt-1 font-mono text-xs text-yuki-muted">
            Syntax highlighting, themes, git, AI completions, and more.
          </p>
        </Link>

        <Link
          href="/docs/keybindings"
          className="retro-border p-5 transition-all hover:border-yuki-green hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20 group"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-green phosphor tracking-wider">
            ▶ KEYBINDINGS
          </h3>
          <p className="mt-1 font-mono text-xs text-yuki-muted">
            Complete keyboard shortcut reference.
          </p>
        </Link>

        <Link
          href="/docs/configuration"
          className="retro-border p-5 transition-all hover:border-yuki-green hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20 group"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-green phosphor tracking-wider">
            ▶ CONFIGURATION
          </h3>
          <p className="mt-1 font-mono text-xs text-yuki-muted">
            Settings, themes, auto-save, and more.
          </p>
        </Link>

        <Link
          href="/docs/extensions"
          className="retro-border p-5 transition-all hover:border-yuki-green hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20 group"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-green phosphor tracking-wider">
            ▶ EXTENSIONS
          </h3>
          <p className="mt-1 font-mono text-xs text-yuki-muted">
            Write plugins for YUKI in plain Python.
          </p>
        </Link>

        <Link
          href="/docs/cli"
          className="retro-border p-5 transition-all hover:border-yuki-green hover:shadow-[0_0_15px_var(--glow)] bg-yuki-surface/20 group"
        >
          <h3 className="font-mono text-sm font-bold text-yuki-green phosphor tracking-wider">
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
