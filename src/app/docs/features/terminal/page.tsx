export default function TerminalPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Integrated Terminal &amp; Code Runner</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        Run a shell in your workspace with ANSI colors, 2,000 lines of scrollback,
        tabs, optional split panes, command history, and copy/paste.
      </p>
      <h2 className="mt-8 text-xl font-semibold">Controls</h2>
      <pre className="mt-4 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4 text-sm"><code>{[
        "Ctrl-` / Ctrl-^   Show / hide terminal",
        "F2               Split / unsplit (terminal focused)",
        "F3 / F4 / F8     New / next / close tab",
        "F5 / F6 / F7     Run / compile / restart (auto-save first)",
        "Shift+F5         Stop active run",
        "Ctrl-F           Jump to compiler error (terminal focused)",
        "F10 / F11        Taller / shorter panel",
        "F9               Copy terminal output",
        "Up / Down        Command history",
        "PgUp / PgDn      Scrollback",
        "Esc              Hide terminal",
      ].join("\n")}</code></pre>
      <h2 className="mt-8 text-xl font-semibold">Configuration</h2>
      <p className="mt-2 text-yuki-muted">
        Commands, shells, and environment overrides come only from
        {" "}<code>~/.config/stdedit/run.json</code>, never workspace configuration.
        Missing toolchains report a status message.
      </p>
      <pre className="mt-4 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4 text-sm"><code>{'{ "commands": { "python": "python3 -u {file}" }, "env": { "PYTHONDONTWRITEBYTECODE": "1" } }'}</code></pre>
      <p className="mt-3 text-yuki-muted">
        Supported placeholders: <code>{"{file}, {dir}, {out}, {manifest}, {main}"}</code>.
        POSIX uses a PTY; the Windows backend uses pipes, although Windows is not yet an
        officially supported platform. Child processes are cleaned up when the editor exits.
      </p>
      <h2 className="mt-8 text-xl font-semibold">External Runner</h2>
      <p className="mt-2 text-yuki-muted">
        Ctrl-Enter retains the external-terminal runner. Its output window offers r to rerun
        and Enter to close. F5 uses the integrated runner instead.
      </p>
    </div>
  );
}
