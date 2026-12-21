export default function AICompletionsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">AI Completions</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        Two completion systems: local keyword/identifier suggestions and optional Codeium AI ghost text.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Local Auto-Suggest</h2>
      <p className="mt-2 text-yuki-muted">
        VS Code-style suggestion popup that auto-triggers while typing an identifier. Shows the keyword pool of the current file type plus identifiers already in the open file, ranked by keyword-priority then frequency.
      </p>
      <div className="mt-4 rounded-lg border border-yuki-border bg-yuki-surface/30 p-4">
        <ul className="space-y-2 text-sm text-yuki-muted">
          <li>Each language has its own keyword set (Python, JS, Go, C++, HTML tags, CSS properties, XML, etc.)</li>
          <li>Tab / Enter insert the highlighted candidate</li>
          <li>Esc dismisses the popup</li>
          <li>Scroll wheel moves the selection while the popup is open</li>
          <li>Neither popup nor AI ghost text appears inside a double-quoted string</li>
        </ul>
      </div>

      <h3 className="mt-6 text-lg font-semibold">Enabling Auto-Suggest</h3>
      <div className="mt-3 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4">
        <pre className="font-mono text-sm">
          <code>
            <span className="text-yuki-muted"># Open Settings</span>
            {"\n"}
            <span className="text-yuki-green">Ctrl+P</span>
            {"\n\n"}
            <span className="text-yuki-muted"># Navigate to Suggestions section</span>
            {"\n"}
            <span className="text-yuki-muted"># Select &quot;Auto-suggest&quot;</span>
            {"\n"}
            <span className="text-yuki-muted"># (Default is &quot;off&quot;)</span>
          </code>
        </pre>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Codeium AI Inline Ghost Text</h2>
      <p className="mt-2 text-yuki-muted">
        Optional dim suggestion shown at the cursor after ~0.35s of idle typing. Tab accepts, Esc dismisses.
      </p>

      <h3 className="mt-6 text-lg font-semibold">Setup</h3>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-yuki-muted">
        <li>Store your Codeium personal API key at <code className="text-yuki-green">~/.config/stdedit/codeium_key</code></li>
        <li>Open Settings (<code className="text-yuki-green">Ctrl+P</code>)</li>
        <li>Navigate to Suggestions section</li>
        <li>Select <strong className="text-yuki-text">AI inline (Codeium)</strong></li>
      </ol>

      <p className="mt-4 text-sm text-yuki-muted">
        Suggestions silently skip when the key is missing or the API is unreachable.
      </p>
    </div>
  );
}
