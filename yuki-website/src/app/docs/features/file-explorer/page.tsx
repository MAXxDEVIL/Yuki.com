export default function FileExplorerPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">File Explorer</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        A keyboard-driven tree view panel for navigating your project.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Opening the File Explorer</h2>
      <p className="mt-2 text-yuki-muted">
        Press <code className="text-yuki-green">Ctrl-E</code> to open or focus the file explorer panel.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Navigation</h2>
      <div className="mt-4 space-y-2 text-yuki-muted">
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">↑ / ↓</code>
          <span>Move selection</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">&lt; / &gt;</code>
          <span>Collapse / expand folder (&lt;..&gt; climbs up)</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">Enter</code>
          <span>Open file / expand folder / go up on &lt;..&gt;</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">/</code>
          <span>Search files and folders (Esc to cancel)</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">Esc</code>
          <span>Close the file tree</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">h</code>
          <span>Show / hide dotfiles</span>
        </div>
      </div>

      <h2 className="mt-8 text-xl font-semibold">File Operations</h2>
      <div className="mt-4 space-y-2 text-yuki-muted">
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">n</code>
          <span>New file (opens it for editing)</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">N</code>
          <span>New folder in selected folder</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">d</code>
          <span>Delete file / folder (with confirmation)</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">r</code>
          <span>Rename file / folder</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">y</code>
          <span>Copy absolute path to clipboard</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">Y</code>
          <span>Copy relative path to clipboard</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">O</code>
          <span>Pick project root via system dialog</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">R</code>
          <span>Reveal root in system file manager</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">Tab</code>
          <span>Focus the editor</span>
        </div>
      </div>
    </div>
  );
}
