export default function ExtensionsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Extensions</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        Write plugins for YUKI in plain Python with a simple lifecycle API.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Extension Locations</h2>
      <p className="mt-2 text-yuki-muted">
        Place a <code className="text-yuki-green">.py</code> file in any of these directories:
      </p>
      <div className="mt-4 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4">
        <pre className="font-mono text-sm text-yuki-muted">
          <code>
            {"$STDEDIT_EXTENSIONS/"}
            {"\n"}
            {".stdedit/extensions/"}
            {"\n"}
            {"~/.config/stdedit/extensions/"}
          </code>
        </pre>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Extension Template</h2>
      <p className="mt-2 text-yuki-muted">
        Extensions use setup(api) or register(api), with isolated error handling.
        The dashboard lists discovered extensions without importing them; CLI options explicitly load them.
      </p>
      <div className="mt-4 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4">
        <pre className="font-mono text-sm">
          <code>
            <span className="text-yuki-muted"># my_extension.py</span>
            {"\n\n"}
            <span className="text-yuki-accent">def</span>{" "}
            <span className="text-yuki-green">setup</span>
            <span className="text-yuki-text">(api):</span>
            {"\n"}
            {"    "}api.<span className="text-yuki-green">extension</span>
            <span className="text-yuki-text">(</span>
            <span className="text-yuki-orange">&quot;my-ext&quot;</span>
            <span className="text-yuki-text">, </span>
            <span className="text-yuki-orange">&quot;1.0&quot;</span>
            <span className="text-yuki-text">, </span>
            <span className="text-yuki-orange">&quot;Does something cool&quot;</span>
            <span className="text-yuki-text">)</span>
            {"\n\n"}
            {"    "}
            <span className="text-yuki-accent">def</span>{" "}
            <span className="text-yuki-green">on_save</span>
            <span className="text-yuki-text">(editor):</span>
            {"\n"}
            {"        "}
            <span className="text-yuki-muted"># your logic here</span>
            {"\n"}
            {"        "}
            <span className="text-yuki-accent">pass</span>
            {"\n\n"}
            {"    "}
            <span className="text-yuki-text">api.</span>
            <span className="text-yuki-green">bind_key</span>
            <span className="text-yuki-text">(</span>
            <span className="text-yuki-orange">&quot;\\x12&quot;</span>
            <span className="text-yuki-text">, </span>
            <span className="text-yuki-accent">lambda</span>{" "}
            <span className="text-yuki-text">editor: </span>
            <span className="text-yuki-green">print</span>
            <span className="text-yuki-text">(</span>
            <span className="text-yuki-orange">&quot;Ctrl-R pressed&quot;</span>
            <span className="text-yuki-text">))</span>
            {"\n"}
            {"    "}
            <span className="text-yuki-text">api.</span>
            <span className="text-yuki-green">add_status</span>
            <span className="text-yuki-text">(</span>
            <span className="text-yuki-accent">lambda</span>{" "}
            <span className="text-yuki-text">editor: </span>
            <span className="text-yuki-orange">&quot;custom status text&quot;</span>
            <span className="text-yuki-text">)</span>
          </code>
        </pre>
      </div>

      <h2 className="mt-8 text-xl font-semibold">API Methods</h2>
      <div className="mt-4 overflow-hidden rounded-lg border border-yuki-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-yuki-border bg-yuki-surface/50">
              <th className="px-4 py-2.5 text-left font-semibold text-yuki-text">Method</th>
              <th className="px-4 py-2.5 text-left font-semibold text-yuki-text">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">api.extension(name, version, desc)</td>
              <td className="px-4 py-2 text-yuki-muted">Register extension metadata</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">api.bind_key(key, callback)</td>
              <td className="px-4 py-2 text-yuki-muted">Bind a key to a callback</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">api.add_command(name, callback)</td>
              <td className="px-4 py-2 text-yuki-muted">Register a named command</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">api.add_status(callback)</td>
              <td className="px-4 py-2 text-yuki-muted">Add text to the status bar</td>
            </tr>
            <tr className="border-b border-yuki-border/50">
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">api.on_startup(callback)</td>
              <td className="px-4 py-2 text-yuki-muted">Run code when editor starts</td>
            </tr>
            <tr>
              <td className="px-4 py-2 font-mono text-xs text-yuki-green">api.on_shutdown(callback)</td>
              <td className="px-4 py-2 text-yuki-muted">Run code when editor exits</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Example Extensions</h2>
      <div className="mt-4 space-y-3">
        <div className="rounded-lg border border-yuki-border bg-yuki-surface/30 p-4">
          <h3 className="font-semibold text-yuki-text">word_count.py</h3>
          <p className="mt-1 text-sm text-yuki-muted">Live word/char count in the status bar</p>
        </div>
        <div className="rounded-lg border border-yuki-border bg-yuki-surface/30 p-4">
          <h3 className="font-semibold text-yuki-text">reverse_line.py</h3>
          <p className="mt-1 text-sm text-yuki-muted">Ctrl-R — reverses the current line</p>
        </div>
        <div className="rounded-lg border border-yuki-border bg-yuki-surface/30 p-4">
          <h3 className="font-semibold text-yuki-text">vim_command.py</h3>
          <p className="mt-1 text-sm text-yuki-muted">Ctrl-B — toggles Vim-mode status indicator</p>
        </div>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Loading Extensions</h2>
      <div className="mt-4 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4">
        <pre className="font-mono text-sm">
          <code>
            <span className="text-yuki-muted"># Load a single extension by name</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">yuki myfile.py --extension my_ext</span>
            {"\n\n"}
            <span className="text-yuki-muted"># Load a specific file</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">yuki myfile.py --extension-file /path/to/ext.py</span>
            {"\n\n"}
            <span className="text-yuki-muted"># Load all discovered extensions</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">yuki myfile.py --all-extensions</span>
            {"\n\n"}
            <span className="text-yuki-muted"># List discovered extensions</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">yuki --list-extensions</span>
          </code>
        </pre>
      </div>
    </div>
  );
}
