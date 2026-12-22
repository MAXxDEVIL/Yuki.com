export default function ImageViewerPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Image Viewer</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        Images open in the default browser. Use Ctrl-\ to open the in-terminal viewer on demand.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Supported Formats</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-yuki-border bg-yuki-surface/30 p-4">
          <h3 className="font-semibold text-yuki-text">In-Terminal Rendering</h3>
          <p className="mt-1 text-sm text-yuki-muted">
            Via half-block truecolor (any 256-color terminal)
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="rounded bg-yuki-bg px-2 py-0.5 text-xs text-yuki-text">PNG</span>
            <span className="rounded bg-yuki-bg px-2 py-0.5 text-xs text-yuki-text">BMP</span>
            <span className="rounded bg-yuki-bg px-2 py-0.5 text-xs text-yuki-text">PPM</span>
          </div>
        </div>
        <div className="rounded-lg border border-yuki-border bg-yuki-surface/30 p-4">
          <h3 className="font-semibold text-yuki-text">Terminal Graphics Protocol</h3>
          <p className="mt-1 text-sm text-yuki-muted">
            Via Kitty / iTerm2 inline-graphics (raw bytes)
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="rounded bg-yuki-bg px-2 py-0.5 text-xs text-yuki-text">JPEG</span>
            <span className="rounded bg-yuki-bg px-2 py-0.5 text-xs text-yuki-text">GIF</span>
            <span className="rounded bg-yuki-bg px-2 py-0.5 text-xs text-yuki-text">WebP</span>
            <span className="rounded bg-yuki-bg px-2 py-0.5 text-xs text-yuki-text">HEIC</span>
            <span className="rounded bg-yuki-bg px-2 py-0.5 text-xs text-yuki-text">SVG</span>
          </div>
        </div>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Controls</h2>
      <div className="mt-4 space-y-2 text-yuki-muted">
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">+ / -</code>
          <span>Zoom in / zoom out</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">Arrow keys</code>
          <span>Pan the image</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">PgUp/PgDn</code>
          <span>Pan up / down in larger steps</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">r</code>
          <span>Reset zoom + pan</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">Home</code>
          <span>Fit the whole image</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">End</code>
          <span>100% zoom</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">v</code>
          <span>Full-screen passthrough stream (any format)</span>
        </div>
        <div className="flex items-center gap-3">
          <code className="w-20 text-right text-yuki-green">q / Esc</code>
          <span>Leave the viewer (edit raw bytes)</span>
        </div>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Opening Images</h2>
      <p className="mt-2 text-yuki-muted">
        Opening an image file launches the default browser and leaves an inert placeholder
        buffer in the editor. Press <code className="text-yuki-green">Ctrl-\</code> for the
        terminal viewer; q or Esc leaves it. Available formats depend on the terminal graphics protocol.
      </p>
    </div>
  );
}
