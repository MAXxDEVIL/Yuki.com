export default function QuickOpenPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Quick Open</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        Fuzzy file search with background indexing — never blocks your typing.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Opening Quick Open</h2>
      <p className="mt-2 text-yuki-muted">
        Press <code className="text-yuki-green">Ctrl-O</code> to open the Quick Open overlay. It can also be launched from the welcome dashboard and paints over the live screen (dashboard or editor) instead of a blank page.
      </p>

      <h2 className="mt-8 text-xl font-semibold">How it Works</h2>
      <ul className="mt-4 space-y-3 text-yuki-muted">
        <li className="flex items-start gap-3">
          <span className="mt-1 text-yuki-accent">→</span>
          <div>File index and per-keystroke result scoring both run on <strong className="text-yuki-text">background worker threads</strong></div>
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-1 text-yuki-accent">→</span>
          <div>Index is bounded: <strong className="text-yuki-text">MAX_FILES = 40,000</strong> with lowercase forms cached at scan time</div>
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-1 text-yuki-accent">→</span>
          <div>A <code className="text-yuki-green">|</code> caret sits inside the search input right after what you&apos;ve typed</div>
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-1 text-yuki-accent">→</span>
          <div>Results rank <strong className="text-yuki-text">nearest files first</strong> (shallower paths beat deeper ties)</div>
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-1 text-yuki-accent">→</span>
          <div>App-config / hidden dirs (.config, .ssh, Library, etc.) match last but are still searchable</div>
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-1 text-yuki-accent">→</span>
          <div>Repaints only when query, selection, or results change for smooth, flicker-free updates</div>
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold">Controls</h2>
      <p className="mt-3 text-yuki-muted">
        Dashboard searches use the home directory, with recent-files fallback. Esc or Enter
        with an empty query returns to the dashboard when opened from there. Optional Rust
        acceleration handles batch fuzzy ranking; YUKI_RUST=0 or a missing library uses Python.
      </p>
      <div className="mt-4 space-y-2 text-yuki-muted">
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">Type</code>
          <span>Filter with fuzzy search</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">↑ / ↓</code>
          <span>Move selection</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">Enter</code>
          <span>Open selected file</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">Esc / Ctrl-O</code>
          <span>Close quick open</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">Backspace</code>
          <span>Delete last query character</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">Ctrl+1</code>
          <span>Return to the YUKI dashboard</span>
        </div>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Status Hints</h2>
      <p className="mt-2 text-yuki-muted">
        Live progress indicators show during search:
      </p>
      <div className="mt-3 space-y-1 font-mono text-sm text-yuki-muted">
        <div>Searching... (N files indexed)</div>
        <div>Updating results...</div>
        <div>Index capped (40k files) — type more specifically</div>
        <div>Press Enter to open typed path</div>
      </div>
    </div>
  );
}
