import { languages } from "@/data/yuki";

export default function FeaturesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Features</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        YUKI.ide packs a full-featured editor experience into a zero-dependency Python package.
      </p>

      <div className="mt-10 space-y-10">
        {/* Core Editing */}
        <section>
          <h2 className="text-2xl font-semibold">Core Editing</h2>
          <ul className="mt-4 space-y-3 text-yuki-muted">
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Line-based text buffer</strong> with cursor movement and scrolling
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Undo / Redo</strong> — memory-bounded: 500 snapshots / 32 MB cap
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Selection</strong> — character, word, line, select-all, shift-click, drag
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Clipboard</strong> — internal + system via wl-copy / xclip / pbcopy
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Auto-close brackets</strong> — {"( { [ "} and quotes {'" '}<code className="text-yuki-green">{`'`}</code>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Smart auto-indent</strong> per language
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Tab / space conversion</strong> with configurable width
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Find & Replace</strong> — Ctrl-F find, Ctrl-R replace all with live highlighting
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Large file support</strong> (8 MB+) — memory-mapped reads, compact byte-array storage
              </div>
            </li>
          </ul>
        </section>

        {/* Syntax Highlighting */}
        <section>
          <h2 className="text-2xl font-semibold">Syntax Highlighting — {languages.length} Language &amp; File-Format Modes</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {languages.map(({ name }) => name).map(
              (lang) => (
                <span
                  key={lang}
                  className="rounded-full border border-yuki-border bg-yuki-surface px-3 py-1 text-sm text-yuki-text"
                >
                  {lang}
                </span>
              )
            )}
          </div>
        </section>

        {/* Panels */}
        <section>
          <h2 className="text-2xl font-semibold">Panels & Overlays</h2>
          <ul className="mt-4 space-y-3 text-yuki-muted">
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Welcome Dashboard</strong> — find file, open folder, folder-first new file, recent files, extension discovery, restore session, settings, help, and quit. Ctrl+1 returns from overlays.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">File Explorer</strong> (Ctrl-E) — tree view, search, create, delete, rename, copy path
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Source Control</strong> (Ctrl-G) — stage, unstage, commit, push, pull, branch switch, stash
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Quick Open</strong> (Ctrl-O) — fuzzy search with background indexing and matching, nearest-first ranking, and live-screen overlays
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Diff Viewer</strong> — scrollable unified diff with syntax colors
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Image Viewer</strong> — PNG/BMP/PPM via half-block rendering; JPEG/GIF/WebP/HEIC/SVG through compatible terminal graphics protocols
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Settings</strong> (Ctrl-P) — auto-save, theme, font family, suggestions
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Help</strong> (Ctrl-H / F1) — scrollable keybinding reference
              </div>
            </li>
          </ul>
        </section>

        {/* Git */}
        <section>
          <h2 className="text-2xl font-semibold">Git & GitHub</h2>
          <ul className="mt-4 space-y-3 text-yuki-muted">
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Branch detection</strong> with status counts and ahead/behind upstream
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Stage / unstage / commit / push / pull / stash</strong>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Branch listing and switching</strong>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Issues</strong> — list / close / reopen via gh CLI
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Pull requests</strong> — list / checkout / merge via gh CLI
              </div>
            </li>
          </ul>
        </section>

        {/* Performance */}
        <section>
          <h2 className="text-2xl font-semibold">Native Acceleration</h2>
          <p className="mt-2 text-yuki-muted">
            Python handles the UI, configuration, extensions, and integrations. The C core
            provides buffer, piece-tree, mmap, and undo operations. Optional Rust acceleration
            handles Quick Open fuzzy search and ranking through C ABI and Python ctypes,
            with an ASCII fast path and no third-party Rust crates. Python fallback remains
            available when the library is missing or YUKI_RUST=0.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Performance</h2>
          <ul className="mt-4 space-y-3 text-yuki-muted">
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Background workers</strong> — file index and result scoring run on background threads, never blocking editing
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Bounded index</strong> — MAX_FILES = 40,000 with lowercase forms cached at scan time
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-yuki-accent">→</span>
              <div>
                <strong className="text-yuki-text">Zero dependencies</strong> — every import is Python stdlib, verified by <code className="text-yuki-green">make proof</code>
              </div>
            </li>
          </ul>
        </section>

        {/* Run Current File */}
        <section>
          <h2 className="text-2xl font-semibold">Integrated Terminal &amp; Code Runner</h2>
          <p className="mt-2 text-yuki-muted">
            F5 runs the current file in the integrated terminal; F6 compiles and F7 restarts.
            The panel includes tabs, split panes, ANSI colors, and 2,000 lines of scrollback.
            Ctrl-Enter retains the external-terminal runner.
          </p>
          <p className="mt-2 text-yuki-muted">
            Commands and environment overrides are read only from ~/.config/stdedit/run.json.
            <a href="/docs/features/terminal" className="text-yuki-accent hover:underline"> Read the terminal guide.</a>
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Language Servers</h2>
          <p className="mt-2 text-yuki-muted">
            Optional LSP servers add diagnostics, completions, hover, definitions, references,
            rename, signature help, formatting, and quick fixes. Missing servers leave local
            suggestions available. STDEDIT_LSP=0 disables LSP.
            <a href="/docs/features/lsp" className="text-yuki-accent hover:underline"> See servers and shortcuts.</a>
          </p>
        </section>
      </div>
    </div>
  );
}
