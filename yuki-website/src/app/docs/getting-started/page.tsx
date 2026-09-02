import CopyButton from "@/components/CopyButton";

const INSTALL_CMD = "curl -fsSL https://raw.githubusercontent.com/the-priyankaa/YUKI-ide/main/install.sh | bash";

export default function GettingStartedPage() {
  return (
    <div>
      <div className="mb-2 font-mono text-[10px] text-yuki-border">═══ GETTING STARTED ═══</div>
      <h1 className="text-2xl font-bold font-mono text-yuki-green phosphor">
        {'>'} GETTING STARTED
      </h1>
      <p className="mt-2 font-mono text-sm text-yuki-muted">
        # Install YUKI.ide in one command.
      </p>

      {/* Platform support */}
      <h2 className="mt-8 text-lg font-bold font-mono text-yuki-green">┌─ PLATFORM SUPPORT</h2>
      <p className="mt-2 pl-4 font-mono text-xs text-yuki-muted">
        &gt; <span className="text-yuki-text">macOS</span> and <span className="text-yuki-text">Linux</span>. Windows coming soon.
      </p>

      {/* Quick Install */}
      <h2 className="mt-6 text-lg font-bold font-mono text-yuki-green">┌─ QUICK INSTALL</h2>
      <p className="mt-2 pl-4 font-mono text-xs text-yuki-muted">
        &gt; Install with a single curl command:
      </p>

      <div className="relative mt-3 ml-4 overflow-x-auto border-2 border-yuki-border bg-yuki-surface p-4">
        <div className="absolute right-2 top-2">
          <CopyButton text={INSTALL_CMD} />
        </div>
        <pre className="font-mono text-xs">
          <code>
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">{INSTALL_CMD}</span>
          </code>
        </pre>
      </div>

      {/* Install with make */}
      <h2 className="mt-6 text-lg font-bold font-mono text-yuki-green">┌─ INSTALL WITH MAKE</h2>
      <p className="mt-2 pl-4 font-mono text-xs text-yuki-muted">
        &gt; Clone and use make:
      </p>

      <div className="relative mt-3 ml-4 overflow-x-auto border-2 border-yuki-border bg-yuki-surface p-4">
        <div className="absolute right-2 top-2">
          <CopyButton text="git clone https://github.com/the-priyankaa/YUKI-ide.git && cd YUKI-ide && make install" />
        </div>
        <pre className="font-mono text-xs">
          <code>
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">git clone https://github.com/the-priyankaa/YUKI-ide.git</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">cd YUKI-ide</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">make install</span>
            {"\n\n"}
            <span className="text-yuki-muted"># Check optional OS helpers</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">make deps</span>
            {"\n\n"}
            <span className="text-yuki-muted"># Auto-install missing helpers</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">make deps-fix</span>
          </code>
        </pre>
      </div>

      {/* Run it */}
      <h2 className="mt-6 text-lg font-bold font-mono text-yuki-green">┌─ RUN YUKI</h2>
      <p className="mt-2 pl-4 font-mono text-xs text-yuki-muted">
        &gt; Launch with or without a file:
      </p>

      <div className="mt-3 ml-4 overflow-x-auto border-2 border-yuki-border bg-yuki-surface p-4">
        <pre className="font-mono text-xs">
          <code>
            <span className="text-yuki-muted"># ── Open a file ──</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">stdedit myfile.py</span>
            {"\n\n"}
            <span className="text-yuki-muted"># ── Open with file tree ──</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">stdedit myfile.py --tree</span>
            {"\n\n"}
            <span className="text-yuki-muted"># ── Open a project directory ──</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">stdedit --project ./my-project</span>
            {"\n\n"}
            <span className="text-yuki-muted"># ── No file = welcome dashboard ──</span>
            {"\n"}
            <span className="text-yuki-green">$</span>{" "}
            <span className="text-yuki-text">stdedit</span>
          </code>
        </pre>
      </div>

      {/* Requirements */}
      <h2 className="mt-6 text-lg font-bold font-mono text-yuki-green">┌─ REQUIREMENTS</h2>
      <ul className="mt-2 ml-4 space-y-1 font-mono text-xs text-yuki-muted">
        <li>├─ Python 3.8 or later</li>
        <li>├─ macOS or Linux (Windows coming soon)</li>
        <li>├─ No external Python packages (stdlib only)</li>
        <li>├─ Optional: zenity for native file dialogs</li>
        <li>└─ Optional: wl-copy/xclip or pbcopy for clipboard</li>
      </ul>

      {/* Next steps */}
      <div className="mt-8 border-2 border-yuki-green p-5">
        <h3 className="font-mono text-sm font-bold text-yuki-green phosphor">┌─ NEXT STEPS</h3>
        <ul className="mt-2 space-y-1 font-mono text-xs">
          <li>
            <a href="/docs/features" className="text-yuki-green hover:underline">
              ├─ Explore all features →
            </a>
          </li>
          <li>
            <a href="/docs/keybindings" className="text-yuki-green hover:underline">
              ├─ Learn the keybindings →
            </a>
          </li>
          <li>
            <a href="/docs/extensions" className="text-yuki-green hover:underline">
              └─ Write your first extension →
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
