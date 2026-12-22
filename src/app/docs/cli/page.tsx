export default function CLIPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">CLI Reference</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        Command-line interface for YUKI.ide.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Basic Usage</h2>
      <div className="mt-4 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4">
        <pre className="font-mono text-sm">
          <code>
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">yuki [file] [options]</span>
          </code>
        </pre>
      </div>
      <p className="mt-3 text-sm text-yuki-muted">
        Running <code className="text-yuki-green">yuki</code> with no file or --project opens the welcome dashboard.
        Source installs also expose the stdedit command.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Options</h2>
      <div className="mt-4 overflow-hidden rounded-lg border border-yuki-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-yuki-border bg-yuki-surface/50">
              <th className="px-4 py-2.5 text-left font-semibold text-yuki-text">Option</th>
              <th className="px-4 py-2.5 text-left font-semibold text-yuki-text">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">file</td>
              <td className="px-4 py-2 text-yuki-muted">File to open (or directory to open as project)</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">--project DIR</td>
              <td className="px-4 py-2 text-yuki-muted">Folder the file tree is rooted at</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">--tree</td>
              <td className="px-4 py-2 text-yuki-muted">Open with file explorer visible and focused</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">--tab-size INT</td>
              <td className="px-4 py-2 text-yuki-muted">Tab width in spaces (default: 4)</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">--tabs</td>
              <td className="px-4 py-2 text-yuki-muted">Use literal tab characters instead of spaces</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">--large-file-mb INT</td>
              <td className="px-4 py-2 text-yuki-muted">Disable undo snapshots at this size (default: 8 MB)</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">--extension NAME</td>
              <td className="px-4 py-2 text-yuki-muted">Load one external extension by name (repeatable)</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">--extension-file PATH</td>
              <td className="px-4 py-2 text-yuki-muted">Load one external extension file (repeatable)</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">--all-extensions</td>
              <td className="px-4 py-2 text-yuki-muted">Load every discovered extension</td>
            </tr>
            <tr>
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">--list-extensions</td>
              <td className="px-4 py-2 text-yuki-muted">List discovered extensions and exit</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Commands</h2>
      <div className="mt-4 overflow-hidden rounded-lg border border-yuki-border">
        <table className="w-full text-sm">
          <tbody>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">yuki --version</td>
              <td className="px-4 py-2 text-yuki-muted">Show installed version</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">yuki update</td>
              <td className="px-4 py-2 text-yuki-muted">Check for a newer stable release; after confirmation, verify SHA256SUMS and replace the local launcher</td>
            </tr>
            <tr>
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">yuki uninstall</td>
              <td className="px-4 py-2 text-yuki-muted">Confirm removal of the verified local launcher and managed aliases; keep checkout, virtual environment, documents, and settings</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Welcome Dashboard</h2>
      <p className="mt-2 text-yuki-muted">
        Running <code className="text-yuki-green">yuki</code> with no file opens the welcome dashboard. Use ↑/↓ to navigate, Enter/Space to activate, or these keys:
      </p>
      <div className="mt-4 space-y-2 text-yuki-muted">
        <div className="flex items-center gap-3"><code className="w-12 text-right text-yuki-green">F</code><span>Find File</span></div>
        <div className="flex items-center gap-3"><code className="w-12 text-right text-yuki-green">O</code><span>Open Folder (native dialog)</span></div>
        <div className="flex items-center gap-3"><code className="w-12 text-right text-yuki-green">N</code><span>New File (folder-first picker)</span></div>
        <div className="flex items-center gap-3"><code className="w-12 text-right text-yuki-green">R</code><span>Recent Files (multi-file picker)</span></div>
        <div className="flex items-center gap-3"><code className="w-12 text-right text-yuki-green">E</code><span>Extensions (discovery-only listing)</span></div>
        <div className="flex items-center gap-3"><code className="w-12 text-right text-yuki-green">S</code><span>Restore Session</span></div>
        <div className="flex items-center gap-3"><code className="w-12 text-right text-yuki-green">C</code><span>Settings</span></div>
        <div className="flex items-center gap-3"><code className="w-12 text-right text-yuki-green">H</code><span>Help</span></div>
        <div className="flex items-center gap-3"><code className="w-12 text-right text-yuki-green">Q</code><span>Quit</span></div>
        <div className="flex items-center gap-3"><code className="w-12 text-right text-yuki-green">Ctrl+1</code><span>Return to dashboard from overlays</span></div>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Make Commands (source)</h2>
      <p className="mt-2 text-yuki-muted">Run these from the upstream core/ directory. Source updates use git pull followed by make install in core/.</p>
      <pre className="mt-4 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4 text-sm"><code>{"make build-c     # build the C core\nmake build-rust  # build optional Rust library (requires cargo)\nmake test-c      # C core tests\nmake test-rust   # Rust tests\nmake bench      # C/Python buffer benchmark\nmake bench-rust # Quick Open Python/Rust benchmark\nmake clean      # remove build/cache artifacts"}</code></pre>
      <div className="mt-4 overflow-hidden rounded-lg border border-yuki-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-yuki-border bg-yuki-surface/50">
              <th className="px-4 py-2.5 text-left font-semibold text-yuki-text">Command</th>
              <th className="px-4 py-2.5 text-left font-semibold text-yuki-text">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">make run FILE=file.py</td>
              <td className="px-4 py-2 text-yuki-muted">Run the editor</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">make test</td>
              <td className="px-4 py-2 text-yuki-muted">Run Python tests (builds the C core)</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">make proof</td>
              <td className="px-4 py-2 text-yuki-muted">Verify zero dependencies</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">make install</td>
              <td className="px-4 py-2 text-yuki-muted">Create venv, pip install editable, symlink to ~/.local/bin</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">make uninstall</td>
              <td className="px-4 py-2 text-yuki-muted">Remove symlinks</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">make deps</td>
              <td className="px-4 py-2 text-yuki-muted">Check optional OS helpers (zenity, xdg-open, etc.)</td>
            </tr>
            <tr>
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">make deps-fix</td>
              <td className="px-4 py-2 text-yuki-muted">Auto-install missing helpers via detected package manager</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
