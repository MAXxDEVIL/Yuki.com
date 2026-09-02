import CopyButton from "@/components/CopyButton";

export default function GettingStartedPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Getting Started</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        Install YUKI.ide in one command and start editing.
      </p>

      {/* Platform support */}
      <h2 className="mt-10 text-xl font-semibold">Platform Support</h2>
      <p className="mt-2 text-yuki-muted">
        Currently supported on <strong className="text-yuki-text">macOS</strong> and{" "}
        <strong className="text-yuki-text">Linux</strong>. Windows support will be added in a future release.
      </p>

      {/* Quick Install */}
      <h2 className="mt-8 text-xl font-semibold">Quick Install</h2>
      <p className="mt-2 text-yuki-muted">
        Install YUKI with a single curl command:
      </p>

      <div className="relative mt-4 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4">
        <div className="absolute right-2 top-2">
          <CopyButton text="curl -fsSL https://raw.githubusercontent.com/the-priyankaa/YUKI-ide/main/install.sh | bash" />
        </div>
        <pre className="font-mono text-sm">
          <code>
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">
              curl -fsSL https://raw.githubusercontent.com/the-priyankaa/YUKI-ide/main/install.sh | bash
            </span>
          </code>
        </pre>
      </div>

      {/* Install with make */}
      <h2 className="mt-8 text-xl font-semibold">Install with Make</h2>
      <p className="mt-2 text-yuki-muted">
        Alternatively, clone the repo and use make:
      </p>

      <div className="relative mt-4 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4">
        <div className="absolute right-2 top-2">
          <CopyButton text="git clone https://github.com/the-priyankaa/YUKI-ide.git && cd YUKI-ide && make install" />
        </div>
        <pre className="font-mono text-sm">
          <code>
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">git clone https://github.com/the-priyankaa/YUKI-ide.git</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">cd YUKI-ide</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">make install</span>
            {"\n\n"}
            <span className="text-yuki-muted"># Check optional OS helpers</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">make deps</span>
            {"\n\n"}
            <span className="text-yuki-muted"># Auto-install missing helpers</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">make deps-fix</span>
          </code>
        </pre>
      </div>

      {/* Run it */}
      <h2 className="mt-8 text-xl font-semibold">Run YUKI</h2>
      <p className="mt-2 text-yuki-muted">
        Launch the editor with or without a file:
      </p>

      <div className="mt-4 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4">
        <pre className="font-mono text-sm">
          <code>
            <span className="text-yuki-muted"># Open a file</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">stdedit myfile.py</span>
            {"\n\n"}
            <span className="text-yuki-muted"># Open with file tree visible</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">stdedit myfile.py --tree</span>
            {"\n\n"}
            <span className="text-yuki-muted"># Open a project directory</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">stdedit --project ./my-project</span>
            {"\n\n"}
            <span className="text-yuki-muted"># Open with no file — shows welcome dashboard</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">stdedit</span>
          </code>
        </pre>
      </div>

      {/* Requirements */}
      <h2 className="mt-8 text-xl font-semibold">Requirements</h2>
      <ul className="mt-3 space-y-2 text-yuki-muted">
        <li className="flex items-start gap-2">
          <span className="text-yuki-green mt-1">✓</span>
          Python 3.8 or later
        </li>
        <li className="flex items-start gap-2">
          <span className="text-yuki-green mt-1">✓</span>
          macOS or Linux (Windows coming soon)
        </li>
        <li className="flex items-start gap-2">
          <span className="text-yuki-green mt-1">✓</span>
          No external Python packages required (stdlib only)
        </li>
        <li className="flex items-start gap-2">
          <span className="text-yuki-green mt-1">✓</span>
          Optional: zenity (Linux) for native file dialogs
        </li>
        <li className="flex items-start gap-2">
          <span className="text-yuki-green mt-1">✓</span>
          Optional: wl-copy/xclip (Linux) or pbcopy (macOS) for clipboard
        </li>
      </ul>

      {/* Next steps */}
      <div className="mt-10 rounded-xl border border-yuki-accent/20 bg-yuki-accent/5 p-6">
        <h3 className="text-lg font-semibold text-yuki-text">Next steps</h3>
        <ul className="mt-3 space-y-2">
          <li>
            <a href="/docs/features" className="text-yuki-accent hover:underline">
              Explore all features →
            </a>
          </li>
          <li>
            <a href="/docs/keybindings" className="text-yuki-accent hover:underline">
              Learn the keybindings →
            </a>
          </li>
          <li>
            <a href="/docs/extensions" className="text-yuki-accent hover:underline">
              Write your first extension →
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
