export default function KeybindingsPage() {
  const sections = [
    {
      title: "Editing",
      bindings: [
        { keys: "characters", desc: "Type to insert text at the cursor" },
        { keys: "Enter", desc: "New line (auto-indents per language)" },
        { keys: "Tab", desc: "Indent (width adapts to the language)" },
        { keys: "Backspace / Del", desc: "Delete character" },
        { keys: "← → ↑ ↓", desc: "Move cursor" },
        { keys: "Home / End", desc: "Jump to line start / end" },
        { keys: "( { [", desc: "Auto-close bracket pairs" },
        { keys: ") } ]", desc: "Skip closer / dedent on block close" },
        { keys: "\" '", desc: "Auto-close quotes" },
        { keys: "Ctrl-F", desc: "Find text in the file" },
        { keys: "Ctrl-R", desc: "Replace all occurrences" },
      ],
    },
    {
      title: "Auto-Suggest",
      bindings: [
        { keys: "Typing", desc: "Matching keywords appear in a popup" },
        { keys: "Scroll wheel", desc: "Move popup selection (while open)" },
        { keys: "Tab / Enter", desc: "Insert the highlighted suggestion" },
        { keys: "Esc", desc: "Dismiss popup / inline ghost text" },
      ],
    },
    {
      title: "Selection & Clipboard",
      bindings: [
        { keys: "Ctrl-A", desc: "Select all" },
        { keys: "Ctrl-Space", desc: "Start / stop selection" },
        { keys: "Ctrl-C", desc: "Copy selection" },
        { keys: "Ctrl-X", desc: "Cut selection" },
        { keys: "Ctrl-V", desc: "Paste (system + internal clipboard)" },
      ],
    },
    {
      title: "History & Files",
      bindings: [
        { keys: "Ctrl-Z", desc: "Undo" },
        { keys: "Ctrl-Y", desc: "Redo" },
        { keys: "Ctrl-S", desc: "Save current file" },
        { keys: "Ctrl-P", desc: "Settings / preferences" },
        { keys: "Ctrl-O", desc: "Quick open — fuzzy file search" },
        { keys: "Ctrl-Q", desc: "Quit (confirmation dialog)" },
        { keys: "F5 / Ctrl-Enter", desc: "Run current file" },
      ],
    },
    {
      title: "Panels",
      bindings: [
        { keys: "Ctrl-E", desc: "Open / focus file tree" },
        { keys: "Ctrl-G", desc: "Open / close source control" },
        { keys: "Ctrl-H / F1", desc: "Open / close help guide" },
        { keys: "Ctrl+1", desc: "Return to YUKI dashboard" },
      ],
    },
    {
      title: "Image Viewer",
      bindings: [
        { keys: "+ / -", desc: "Zoom in / zoom out" },
        { keys: "Arrow keys", desc: "Pan the image" },
        { keys: "r", desc: "Reset zoom + pan" },
        { keys: "Home / End", desc: "Fit whole image / 100% zoom" },
        { keys: "v", desc: "Full-screen passthrough stream" },
        { keys: "q / Esc", desc: "Leave the viewer" },
      ],
    },
    {
      title: "Quick Open",
      bindings: [
        { keys: "Ctrl-O", desc: "Open quick open" },
        { keys: "↑ / ↓", desc: "Move selection" },
        { keys: "Enter", desc: "Open selected file" },
        { keys: "Esc", desc: "Close quick open" },
        { keys: "Ctrl+1", desc: "Return to dashboard" },
      ],
    },
    {
      title: "Source Control (Ctrl-G panel)",
      bindings: [
        { keys: "c", desc: "Focus commit message box" },
        { keys: "Enter", desc: "Commit" },
        { keys: "s / u", desc: "Stage / unstage selected file" },
        { keys: "S / U", desc: "Stage / unstage all" },
        { keys: "d", desc: "Show diff for selected file" },
        { keys: "p / P", desc: "Push / pull" },
        { keys: "R", desc: "Refresh status" },
        { keys: "b", desc: "Switch branch" },
        { keys: "I", desc: "List issues (o: close, r: reopen)" },
        { keys: "M", desc: "List PRs (c: checkout, m: merge)" },
      ],
    },
    {
      title: "Mouse",
      bindings: [
        { keys: "Click", desc: "Position cursor" },
        { keys: "Double-click", desc: "Select word" },
        { keys: "Triple-click", desc: "Select line" },
        { keys: "Drag", desc: "Select text" },
        { keys: "Shift+click", desc: "Extend selection" },
        { keys: "Scroll wheel", desc: "Scroll; move suggest popup selection" },
      ],
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Keyboard Shortcuts</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        Complete keyboard shortcut reference for YUKI.ide.
      </p>

      <div className="mt-10 space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-semibold">{section.title}</h2>
            <div className="mt-4 overflow-hidden rounded-lg border border-yuki-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-yuki-border bg-yuki-surface/50">
                    <th className="px-4 py-2.5 text-left font-semibold text-yuki-text">Key</th>
                    <th className="px-4 py-2.5 text-left font-semibold text-yuki-text">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {section.bindings.map((binding) => (
                    <tr key={binding.keys} className="border-b border-yuki-border/50 last:border-0">
                      <td className="px-4 py-2">
                        <code className="rounded bg-yuki-bg px-2 py-0.5 font-mono text-xs text-yuki-green">
                          {binding.keys}
                        </code>
                      </td>
                      <td className="px-4 py-2 text-yuki-muted">{binding.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
