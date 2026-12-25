import { yukiVersion } from "@/data/yuki";

type Update = {
  version: string;
  date: string;
  title: string;
  points: string[];
  source?: string;
};

const updates: Update[] = [
  {
    version: "v0.1.4",
    date: "2026-12-23",
    title: "30 new language modes",
    source: "https://github.com/the-priyankaa/YUKI-ide/tree/717f95d4f0e9a4fbc0d9843339d0656b4375b813",
    points: [
      "Expanded to 85 modes: 84 languages and file formats plus plaintext.",
      "Added highlighting, local keyword completions, and indentation rules for 30 languages, including GDScript, GLSL, WGSL, Protobuf, Prisma, Nix, CUDA, and WAT. See the syntax-highlighting guide for the complete catalog.",
      "Added language detection, highlighting, completion, and indentation tests; corrected the macOS symlink identity test.",
    ],
  },
  {
    version: "v0.1.3",
    date: "2026-12-21",
    title: "Application update/uninstall",
    source: "https://github.com/the-priyankaa/YUKI-ide/tree/63e4aeafc8603365c9c4f1d766542ea825331cd6",
    points: [
      "Integrated terminal and code runner: run, compile, restart, tabs, split panes, and scrollback (F5/F6/F7, Ctrl-`).",
      "Optional LSP support for diagnostics, completion, hover, definition, references, rename, formatting, and quick fixes.",
      "Image files open in the default browser; Ctrl-\\ switches to the in-terminal viewer on demand.",
      "Update and uninstall actions in CLI and Settings, with confirmation and SHA256-verified release updates.",
      "Optional C/Rust acceleration and 55 language/file-format modes (including plaintext fallback).",
    ],
  },
  {
    version: "v0.1.2",
    date: "2026-12-21",
    title: "Integrated terminal",
    source: "https://github.com/the-priyankaa/YUKI-ide/commit/c07a44c",
    points: [
      "Added integrated terminal functionality with an embedded PTY and bounded scrollback.",
      "Added in-editor code runner support for running scripts in the integrated terminal.",
      "Updated TUI terminal panel rendering and key handling, with new terminal/runner tests.",
    ],
  },
  {
    version: "v0.1.1",
    date: "2026-12-20",
    title: "Refactor and maintenance",
    source: "https://github.com/the-priyankaa/YUKI-ide/commit/cd2968d",
    points: [
      "Refactored code structure for readability and maintainability.",
      "Updated language definitions/core modules as part of the 0.1.1 version bump.",
    ],
  },
  {
    version: "v0.1.0",
    date: "2026-12-20",
    title: "Rust integration and CI",
    source: "https://github.com/the-priyankaa/YUKI-ide/commit/b69a8e7",
    points: [
      "Added Rust integration groundwork and performance benchmark setup.",
      "Updated README and CI/CD workflow configuration.",
    ],
  },
];

export default function NewsPage() {
  return (
    <div>
      <div className="section-label">~/ docs / news</div>
      <h1 className="text-2xl font-bold font-mono text-yuki-accent lcd-glow">News</h1>
      <p className="mt-2 font-mono text-sm text-yuki-muted">
        Brief version updates from YUKI. Current source version: <span className="text-yuki-accent">{yukiVersion}</span>.
      </p>

      <div className="mt-8 space-y-4">
        {updates.map((u) => (
          <article key={u.version} className="gb-border bg-yuki-surface/20 p-5">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="font-mono text-sm font-bold text-yuki-accent">{u.version}</h2>
              <span className="font-mono text-xs text-yuki-muted">{u.date}</span>
              <span className="font-mono text-xs text-yuki-muted">{u.title}</span>
            </div>
            <ul className="mt-4 space-y-2 font-mono text-xs text-yuki-muted">
              {u.points.map((p) => (
                <li key={p}><span className="text-yuki-accent" aria-hidden="true">&gt; </span>{p}</li>
              ))}
            </ul>
            {u.source ? (
              <p className="mt-4 font-mono text-xs">
                <a href={u.source} className="text-yuki-accent hover:underline" target="_blank" rel="noopener noreferrer">
                  Source reference ↗
                </a>
              </p>
            ) : null}
          </article>
        ))}
      </div>

      <p className="mt-8 text-xs text-yuki-muted">
        Notes are brief and based on verified upstream commits/source. Packaged releases may differ until published.
      </p>
    </div>
  );
}
