import Link from "next/link";

export default function DocsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">YUKI.ide Documentation</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        A zero-dependency terminal text editor built with Python&apos;s standard library.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link
          href="/docs/getting-started"
          className="group rounded-xl border border-yuki-border bg-yuki-surface/30 p-6 transition-all hover:border-yuki-accent/30 hover:bg-yuki-surface/60"
        >
          <h3 className="text-lg font-semibold text-yuki-text group-hover:text-yuki-accent">
            🚀 Getting Started
          </h3>
          <p className="mt-2 text-sm text-yuki-muted">
            Install YUKI in one command and start editing.
          </p>
        </Link>

        <Link
          href="/docs/features"
          className="group rounded-xl border border-yuki-border bg-yuki-surface/30 p-6 transition-all hover:border-yuki-accent/30 hover:bg-yuki-surface/60"
        >
          <h3 className="text-lg font-semibold text-yuki-text group-hover:text-yuki-accent">
            ⚡ Features
          </h3>
          <p className="mt-2 text-sm text-yuki-muted">
            Syntax highlighting, themes, git, AI completions, and more.
          </p>
        </Link>

        <Link
          href="/docs/keybindings"
          className="group rounded-xl border border-yuki-border bg-yuki-surface/30 p-6 transition-all hover:border-yuki-accent/30 hover:bg-yuki-surface/60"
        >
          <h3 className="text-lg font-semibold text-yuki-text group-hover:text-yuki-accent">
            ⌨️ Keybindings
          </h3>
          <p className="mt-2 text-sm text-yuki-muted">
            Complete keyboard shortcut reference.
          </p>
        </Link>

        <Link
          href="/docs/configuration"
          className="group rounded-xl border border-yuki-border bg-yuki-surface/30 p-6 transition-all hover:border-yuki-accent/30 hover:bg-yuki-surface/60"
        >
          <h3 className="text-lg font-semibold text-yuki-text group-hover:text-yuki-accent">
            ⚙️ Configuration
          </h3>
          <p className="mt-2 text-sm text-yuki-muted">
            Settings, themes, auto-save, and more.
          </p>
        </Link>

        <Link
          href="/docs/extensions"
          className="group rounded-xl border border-yuki-border bg-yuki-surface/30 p-6 transition-all hover:border-yuki-accent/30 hover:bg-yuki-surface/60"
        >
          <h3 className="text-lg font-semibold text-yuki-text group-hover:text-yuki-accent">
            🧩 Extensions
          </h3>
          <p className="mt-2 text-sm text-yuki-muted">
            Write plugins for YUKI in plain Python.
          </p>
        </Link>

        <Link
          href="/docs/cli"
          className="group rounded-xl border border-yuki-border bg-yuki-surface/30 p-6 transition-all hover:border-yuki-accent/30 hover:bg-yuki-surface/60"
        >
          <h3 className="text-lg font-semibold text-yuki-text group-hover:text-yuki-accent">
            💻 CLI Reference
          </h3>
          <p className="mt-2 text-sm text-yuki-muted">
            Command-line options and usage.
          </p>
        </Link>
      </div>
    </div>
  );
}
