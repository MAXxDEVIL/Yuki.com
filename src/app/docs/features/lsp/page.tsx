export default function LspPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Language Server Protocol</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        The optional standard-library LSP client adds completions, diagnostics, hover,
        definitions, references, rename, signature help, formatting, and quick fixes.
        Language servers are separate tools available on PATH; local suggestions still
        work when a server is missing.
      </p>
      <h2 className="mt-8 text-xl font-semibold">Supported Servers</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-yuki-muted">
        <li>Rust: rust-analyzer</li>
        <li>Python: pyright --stdio or pylsp</li>
        <li>JavaScript / TypeScript: typescript-language-server --stdio</li>
        <li>C / C++: clangd</li>
        <li>Java: jdtls</li>
        <li>Go: gopls</li>
      </ul>
      <h2 className="mt-8 text-xl font-semibold">Editor Shortcuts</h2>
      <pre className="mt-4 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4 text-sm"><code>{"Ctrl-K   Hover\nCtrl-]   Go to definition\nCtrl-T   References (Up/Down, Enter)\nF2       Rename symbol (editor focused)\nCtrl-L   Format document\nCtrl-N   Quick fix\nCtrl-U   Signature help"}</code></pre>
      <p className="mt-4 text-yuki-muted">
        The status bar shows diagnostic counts and the current-line message. Servers start
        on demand and stop after five minutes idle. Set <code>STDEDIT_LSP=0</code> to disable
        LSP. Additional server definitions belong in upstream <code>core/src/stdedit/lsp.py</code>.
        Syntax-highlighting support does not imply an LSP server is configured for every language.
      </p>
    </div>
  );
}
