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
        { keys: "PageUp / PageDown", desc: "Pan larger steps" },
        { keys: "Ctrl-\\", desc: "Toggle viewer / raw byte buffer" },
        { keys: "Enter (passthrough)", desc: "Return from terminal graphics stream" },
        { keys: "Ctrl-Q", desc: "Quit editor" },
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
        { keys: "Esc / Ctrl-O", desc: "Close quick open" },
        { keys: "Backspace", desc: "Delete last query character" },
        { keys: "Ctrl+1", desc: "Return to dashboard" },
      ],
    },
    {
      title: "Source Control (Ctrl-G panel)",
      bindings: [
        { keys: "c", desc: "Focus commit message box" },
        { keys: "Enter", desc: "Commit when message box is focused" },
        { keys: "Up / Down", desc: "Move selection" },
        { keys: "Esc", desc: "Cancel commit / defocus panel" },
        { keys: "Tab / Ctrl-G", desc: "Focus editor" },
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
      title: "File Explorer",
      bindings: [
        { keys: "Ctrl-E", desc: "Open / focus tree" },
        { keys: "Up / Down", desc: "Move selection" },
        { keys: "Left / Right", desc: "Collapse / expand folder; <..> climbs up" },
        { keys: "Enter", desc: "Open file, expand folder, or go up on <..>" },
        { keys: "/", desc: "Search files and folders; Esc cancels" },
        { keys: "h", desc: "Show / hide dotfiles" },
        { keys: "n / N", desc: "New file / folder" },
        { keys: "d / r", desc: "Delete with confirmation / rename" },
        { keys: "y / Y", desc: "Copy absolute / relative path" },
        { keys: "O / R", desc: "Choose root / reveal root in file manager" },
        { keys: "Tab / Esc", desc: "Focus editor / close tree" },
      ],
    },
    {
      title: "Diff Viewer",
      bindings: [
        { keys: "d / Space", desc: "Page down" },
        { keys: "u", desc: "Page up" },
        { keys: "Up / Down", desc: "Scroll one line" },
        { keys: "g / G", desc: "Top / bottom" },
        { keys: "q / Esc", desc: "Close diff" },
      ],
    },
    {
      title: "Dashboard & New File",
      bindings: [
        { keys: "Enter / Space", desc: "Activate highlighted tile" },
        { keys: "F / O", desc: "Find File / Open Folder" },
        { keys: "N", desc: "Folder-first New File picker" },
        { keys: "R / S", desc: "Recent Files / Restore Session" },
        { keys: "E", desc: "List extensions without loading them" },
        { keys: "C / H / Q", desc: "Settings / Help / Quit" },
        { keys: "Enter (New File)", desc: "Enter directory or create typed filename" },
        { keys: "Tab (New File)", desc: "Auto-complete filename" },
        { keys: "Backspace (New File)", desc: "Delete character; go up a folder when name is empty" },
        { keys: "Up / Down", desc: "Move selection" },
        { keys: "Esc / Ctrl+1", desc: "Return from overlay to dashboard" },
      ],
    },
    {
      title: "Settings & Help",
      bindings: [
        { keys: "Ctrl-P", desc: "Open / close settings" },
        { keys: "Up / Down", desc: "Navigate settings, including section headers" },
        { keys: "Space / Enter", desc: "Activate setting or expand/collapse section" },
        { keys: "Click header", desc: "Expand/collapse section; only one stays open" },
        { keys: "q / Esc", desc: "Close settings or help" },
        { keys: "Ctrl-H / F1", desc: "Open / close help" },
        { keys: "PageUp / PageDown", desc: "Scroll help" },
        { keys: "Enter (Help)", desc: "Close help" },
        { keys: "Ctrl+1", desc: "Return to dashboard" },
      ],
    },
    {
      title: "Run, Prompts & Quit",
      bindings: [
        { keys: "F5", desc: "Run current file in integrated terminal" },
        { keys: "Ctrl-Enter", desc: "Run current file in external terminal" },
        { keys: "r / Enter (Run)", desc: "Rerun / close output window" },
        { keys: "Enter / Esc (Prompt)", desc: "Confirm / cancel" },
        { keys: "Tab (Prompt)", desc: "Complete file paths" },
        { keys: "Backspace (Prompt)", desc: "Edit prompt text" },
        { keys: "Enter / Space (Quit)", desc: "Confirm focused dialog button" },
        { keys: "s / d / q (Quit)", desc: "Save / discard / cancel" },
      ],
    },
    {
      title: "Integrated Terminal (panel focused)",
      bindings: [
        { keys: "Ctrl-` / Ctrl-^", desc: "Show / hide terminal" },
        { keys: "F2", desc: "Split / unsplit panes" },
        { keys: "F3 / F4 / F8", desc: "New / next / close tab" },
        { keys: "F5 / F6 / F7", desc: "Run / compile / restart; auto-save first" },
        { keys: "Shift+F5", desc: "Stop active run" },
        { keys: "Ctrl-F", desc: "Jump to compiler error" },
        { keys: "F10 / F11", desc: "Taller / shorter panel" },
        { keys: "F9", desc: "Copy terminal output" },
        { keys: "Up / Down", desc: "Command history" },
        { keys: "PgUp / PgDn", desc: "Scrollback" },
        { keys: "Bracketed paste", desc: "Paste into shell" },
        { keys: "Esc", desc: "Hide terminal" },
      ],
    },
    {
      title: "Language Server (editor focused)",
      bindings: [
        { keys: "Ctrl-K", desc: "Hover information" },
        { keys: "Ctrl-]", desc: "Go to definition" },
        { keys: "Ctrl-T", desc: "References; Up/Down selects, Enter opens" },
        { keys: "F2", desc: "Rename symbol" },
        { keys: "Ctrl-L", desc: "Format document" },
        { keys: "Ctrl-N", desc: "Quick fix" },
        { keys: "Ctrl-U", desc: "Signature help" },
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
