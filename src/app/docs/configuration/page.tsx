export default function ConfigurationPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Configuration</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        Persistent editor settings stored as JSON.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Config Files</h2>
      <div className="mt-4 overflow-hidden rounded-lg border border-yuki-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-yuki-border bg-yuki-surface/50">
              <th className="px-4 py-2.5 text-left font-semibold text-yuki-text">File</th>
              <th className="px-4 py-2.5 text-left font-semibold text-yuki-text">Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">~/.config/stdedit/settings.json</td>
              <td className="px-4 py-2 text-yuki-muted">Editor settings (auto-save, theme, font, suggestions)</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">~/.config/stdedit/recent.json</td>
              <td className="px-4 py-2 text-yuki-muted">Recently opened files (max 50)</td>
            </tr>
            <tr>
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">~/.config/stdedit/codeium_key</td>
              <td className="px-4 py-2 text-yuki-muted">Codeium personal API key (AI inline suggestions)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Auto-Save Modes</h2>
      <p className="mt-3 text-yuki-muted">
        Terminal commands, shells, and environment overrides use <code>~/.config/stdedit/run.json</code>,
        never workspace configuration. See the <a href="/docs/features/terminal" className="text-yuki-accent hover:underline">terminal guide</a>.
        LSP is optional and can be disabled with <code>STDEDIT_LSP=0</code>.
      </p>
      <ul className="mt-4 space-y-2 text-yuki-muted">
        <li className="flex items-start gap-2">
          <span className="text-yuki-accent">→</span>
          <div><strong className="text-yuki-text">off</strong> — Default. No auto-save.</div>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-yuki-accent">→</span>
          <div><strong className="text-yuki-text">on idle</strong> — Saves after 5 seconds of inactivity.</div>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-yuki-accent">→</span>
          <div><strong className="text-yuki-text">periodic</strong> — Saves every 30 seconds.</div>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-yuki-accent">→</span>
          <div><strong className="text-yuki-text">on every edit</strong> — Saves after every keystroke.</div>
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold">Auto-Suggest Toggles</h2>
      <p className="mt-2 text-yuki-muted">
        The Suggestions section is a three-way radio group — exactly one option is active:
      </p>
      <ul className="mt-4 space-y-2 text-yuki-muted">
        <li className="flex items-start gap-2">
          <span className="text-yuki-accent">→</span>
          <div><strong className="text-yuki-text">Suggestions: off</strong> — Default. No popup or AI ghost.</div>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-yuki-accent">→</span>
          <div><strong className="text-yuki-text">Suggestions: auto-suggest</strong> — Local keyword/identifier popup.</div>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-yuki-accent">→</span>
          <div><strong className="text-yuki-text">Suggestions: AI inline (Codeium)</strong> — Dim ghost text after idle typing.</div>
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold">Themes</h2>
      <p className="mt-2 text-yuki-muted">
        15 built-in themes: default, Monokai, Dracula, Solarized Dark, Solarized Light, Nord, One Dark, Tokyo Night, Gruvbox Dark, Catppuccin Mocha, Rose Pine, GitHub Light, Zenburn, Everforest, Ayu.
      </p>
      <p className="mt-2 text-sm text-yuki-muted">
        On 256-color terminals, each theme uses its true palette. Fewer colors fold tones to the closest base color.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Font Family</h2>
      <p className="mt-2 text-yuki-muted">
        Detects installed monospace fonts via <code className="text-yuki-green">fc-list</code> and tries to switch terminal font via OSC 50 escape sequences. Works in xterm, Konsole, iTerm2; best-effort in other terminals.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Accessing Settings</h2>
      <p className="mt-2 text-yuki-muted">
        APPLICATION includes Check for Updates and Uninstall YUKI. Select an action and press
        Enter or Space; only y/Y confirms, and Enter cancels the confirmation. Updates verify
        the release archive against SHA256SUMS, replace the launcher and managed aliases,
        and require a restart. Uninstall keeps settings, documents, checkout, and virtual
        environment; save edits first. The current session stays open.
      </p>
      <p className="mt-2 text-yuki-muted">
        Auto-save, theme, and font family start collapsed. Space, Enter, or a header click
        expands a section; opening another closes the previous one. Space activates an
        option exclusively. Ctrl+1 returns to the dashboard.
      </p>
      <div className="mt-4 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4">
        <pre className="font-mono text-sm">
          <code>
            <span className="text-yuki-muted"># Open settings panel</span>
            {"\n"}
            <span className="text-yuki-green">Ctrl+P</span>
            {"\n\n"}
            <span className="text-yuki-muted"># Navigate with ↑/↓</span>
            {"\n"}
            <span className="text-yuki-muted"># Toggle with Space/Enter</span>
            {"\n"}
            <span className="text-yuki-muted"># Close with q / Esc / Ctrl-P</span>
          </code>
        </pre>
      </div>
    </div>
  );
}
