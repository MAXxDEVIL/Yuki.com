export default function GitPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Git Integration</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        Built-in git support for staging, committing, branching, and more — all from within the editor.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Status Bar</h2>
      <p className="mt-2 text-yuki-muted">
        The status bar shows your branch name and change counts:
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        <span className="rounded border border-yuki-border bg-yuki-surface px-2 py-1 font-mono text-sm text-yuki-green">+N added</span>
        <span className="rounded border border-yuki-border bg-yuki-surface px-2 py-1 font-mono text-sm text-yuki-orange">~N modified</span>
        <span className="rounded border border-yuki-border bg-yuki-surface px-2 py-1 font-mono text-sm text-yuki-pink">-N deleted</span>
        <span className="rounded border border-yuki-border bg-yuki-surface px-2 py-1 font-mono text-sm text-yuki-muted">!N untracked</span>
      </div>
      <p className="mt-3 text-yuki-muted">
        Automatic refreshes every 2 seconds — no manual trigger needed.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Source Control Panel</h2>
      <p className="mt-2 text-yuki-muted">
        Open the source control panel with <code className="text-yuki-green">Ctrl-G</code>.
      </p>

      <h3 className="mt-4 text-lg font-semibold">Keybindings</h3>
      <div className="mt-3 space-y-2 text-yuki-muted">
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">↑ / ↓</code>
          <span>Move selection</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">c</code>
          <span>Focus commit message box</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">Enter</code>
          <span>Commit (when message box focused)</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">s</code>
          <span>Stage selected file</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">u</code>
          <span>Unstage selected file</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">S</code>
          <span>Stage all changes</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">U</code>
          <span>Unstage all changes</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">d</code>
          <span>Show diff for selected file</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">p</code>
          <span>Push</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">P</code>
          <span>Pull</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">R</code>
          <span>Refresh status</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">b</code>
          <span>Switch branch</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">I</code>
          <span>List issues (o: close, r: reopen)</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">M</code>
          <span>List PRs (c: checkout, m: merge)</span>
        </div>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Requirements</h2>
      <ul className="mt-3 space-y-2 text-yuki-muted">
        <li className="flex items-start gap-2">
          <span className="text-yuki-green mt-1">✓</span>
          git must be installed and available in PATH
        </li>
        <li className="flex items-start gap-2">
          <span className="text-yuki-green mt-1">✓</span>
          GitHub CLI (gh) for issues and pull requests
        </li>
      </ul>
    </div>
  );
}
