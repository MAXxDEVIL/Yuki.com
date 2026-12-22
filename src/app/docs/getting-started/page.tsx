import CopyButton from "@/components/CopyButton";
import { yukiVersion } from "@/data/yuki";

const INSTALL_CMD = "curl -fsSL https://raw.githubusercontent.com/the-priyankaa/YUKI-ide/main/install.sh | bash";

export default function GettingStartedPage() {
  return (
    <div>
      <div className="mb-2 font-mono text-xs text-yuki-border">◆ ◆ ◆ GETTING STARTED ◆ ◆ ◆</div>
      <h1 className="text-2xl font-bold font-mono text-yuki-accent lcd-glow">
        ▸ GETTING STARTED
      </h1>
      <p className="mt-2 font-mono text-sm text-yuki-muted">
        # Install YUKI.ide in one command. Current source version: {yukiVersion}.
      </p>

      {/* Platform support */}
      <h2 className="mt-8 text-lg font-bold font-mono text-yuki-accent">◆ PLATFORM SUPPORT</h2>
      <p className="mt-2 pl-4 font-mono text-xs text-yuki-muted">
        &gt; <span className="text-yuki-text">macOS</span> and <span className="text-yuki-text">Linux</span>. Windows coming soon.
      </p>

      {/* Quick Install */}
      <h2 className="mt-6 text-lg font-bold font-mono text-yuki-accent">◆ QUICK INSTALL</h2>
      <p className="mt-2 pl-4 font-mono text-xs text-yuki-muted">
        &gt; Install with a single curl command:
      </p>

      <div className="mt-3 ml-4 gb-border bg-yuki-surface p-4">
        <div className="flex justify-end">
          <CopyButton text={INSTALL_CMD} />
        </div>
        <pre className="mt-2 whitespace-pre-wrap break-words font-mono text-xs">
          <code>
            <span className="text-yuki-accent">$</span>{" "}
            <span className="text-yuki-text">{INSTALL_CMD}</span>
          </code>
        </pre>
      </div>
      <p className="mt-3 pl-4 font-mono text-xs text-yuki-muted">
        &gt; Installs to <span className="text-yuki-text">~/.local/bin/yuki</span> (no sudo). Uses a release binary when available, otherwise falls back to a source install.
      </p>

      {/* Run it */}
      <h2 className="mt-6 text-lg font-bold font-mono text-yuki-accent">◆ LAUNCH</h2>
      <p className="mt-2 pl-4 font-mono text-xs text-yuki-muted">
        &gt; Launch with or without a file:
      </p>

      <div className="mt-3 ml-4 overflow-x-auto gb-border bg-yuki-surface p-4">
        <pre className="font-mono text-xs">
          <code>
            <span className="text-yuki-muted"># ── Open YUKI ──</span>
            {"\n"}
            <span className="text-yuki-accent">$</span>{" "}
            <span className="text-yuki-text">yuki</span>
            {"\n\n"}
            <span className="text-yuki-muted"># ── Open a file ──</span>
            {"\n"}
            <span className="text-yuki-accent">$</span>{" "}
            <span className="text-yuki-text">yuki myfile.py</span>
            {"\n\n"}
            <span className="text-yuki-muted"># ── Open with file tree ──</span>
            {"\n"}
            <span className="text-yuki-accent">$</span>{" "}
            <span className="text-yuki-text">yuki myfile.py --tree</span>
            {"\n\n"}
            <span className="text-yuki-muted"># ── Open a project directory ──</span>
            {"\n"}
            <span className="text-yuki-accent">$</span>{" "}
            <span className="text-yuki-text">yuki --project ./my-project</span>
          </code>
        </pre>
      </div>

      {/* Update / uninstall */}
      <h2 className="mt-6 text-lg font-bold font-mono text-yuki-accent">◆ UPDATE / UNINSTALL</h2>
      <div className="mt-3 ml-4 overflow-x-auto gb-border bg-yuki-surface p-4">
        <pre className="font-mono text-xs">
          <code>
            <span className="text-yuki-accent">$</span>{" "}
            <span className="text-yuki-text">yuki --version</span>
            {"\n"}
            <span className="text-yuki-accent">$</span>{" "}
            <span className="text-yuki-text">yuki update</span>
            {"\n"}
            <span className="text-yuki-accent">$</span>{" "}
            <span className="text-yuki-text">yuki uninstall</span>
          </code>
        </pre>
      </div>

      {/* Requirements */}
      <p className="mt-3 pl-4 font-mono text-xs text-yuki-muted">
        yuki update checks for a newer stable release and verifies its archive against
        SHA256SUMS before replacing the launcher. Only y or Y confirms; Enter cancels.
        Updating a source installation switches its managed launcher aliases to the standalone
        release, leaving the checkout unchanged. Restart after updating. If no release is
        published, the installation is left alone. To keep a source installation, run
        git pull, then cd core and make install.
      </p>
      <p className="mt-3 pl-4 font-mono text-xs text-yuki-muted">
        yuki uninstall removes the verified launcher and managed aliases after confirmation,
        keeping your checkout, virtual environment, documents, and settings. Save edits first.
        Both actions are also available in Settings → APPLICATION; the current session stays open.
      </p>
      <h2 className="mt-6 text-lg font-bold font-mono text-yuki-accent">◆ SOURCE INSTALL</h2>
      <pre className="mt-3 ml-4 overflow-x-auto gb-border bg-yuki-surface p-4 font-mono text-xs"><code>{"git clone https://github.com/the-priyankaa/YUKI-ide.git\ncd YUKI-ide/core\nmake install"}</code></pre>
      <h2 className="mt-6 text-lg font-bold font-mono text-yuki-accent">◆ REQUIREMENTS</h2>
      <ul className="mt-2 ml-4 space-y-1.5 font-mono text-xs text-yuki-muted">
        <li>→ Python 3.9 or later for source installs</li>
        <li>→ Source fallback requires git and make; native builds require the relevant C/Rust toolchain</li>
        <li>→ macOS or Linux (Windows coming soon)</li>
        <li>→ No external Python packages (stdlib only)</li>
        <li>→ Optional: zenity for native file dialogs</li>
        <li>→ Optional: wl-copy/xclip or pbcopy for clipboard</li>
      </ul>

      {/* Next steps */}
      <div className="mt-8 gb-border-accent p-5">
        <h3 className="font-mono text-sm font-bold text-yuki-accent lcd-glow">◆ NEXT STEPS</h3>
        <ul className="mt-3 space-y-1.5 font-mono text-xs">
          <li>
            <a href="/docs/features" className="text-yuki-accent hover:underline">
              → Explore all features
            </a>
          </li>
          <li>
            <a href="/docs/keybindings" className="text-yuki-accent hover:underline">
              → Learn the keybindings
            </a>
          </li>
          <li>
            <a href="/docs/extensions" className="text-yuki-accent hover:underline">
              → Write your first extension
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
