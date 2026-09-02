import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t-2 border-yuki-border bg-yuki-surface/30">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* ASCII art divider */}
        <div className="mb-8 text-center font-mono text-[10px] text-yuki-border select-none">
          ═══════════════════════════════════════════════════════════════════
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="font-mono text-sm font-bold text-yuki-green phosphor">
              ▌ YUKI.ide
            </Link>
            <p className="mt-2 font-mono text-xs text-yuki-muted">
              &gt; Zero-dep terminal editor.
              <br />
              &gt; Python stdlib only.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-yuki-green">
              ┌─ PRODUCT
            </h3>
            <ul className="mt-2 space-y-1">
              <li>
                <Link href="/docs/getting-started" className="font-mono text-xs text-yuki-muted hover:text-yuki-green transition-colors">
                  ├─ Getting Started
                </Link>
              </li>
              <li>
                <Link href="/docs/features" className="font-mono text-xs text-yuki-muted hover:text-yuki-green transition-colors">
                  ├─ Features
                </Link>
              </li>
              <li>
                <Link href="/docs/keybindings" className="font-mono text-xs text-yuki-muted hover:text-yuki-green transition-colors">
                  └─ Keybindings
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-yuki-green">
              ┌─ RESOURCES
            </h3>
            <ul className="mt-2 space-y-1">
              <li>
                <Link href="/docs/extensions" className="font-mono text-xs text-yuki-muted hover:text-yuki-green transition-colors">
                  ├─ Extensions
                </Link>
              </li>
              <li>
                <Link href="/docs/configuration" className="font-mono text-xs text-yuki-muted hover:text-yuki-green transition-colors">
                  ├─ Configuration
                </Link>
              </li>
              <li>
                <Link href="/docs/cli" className="font-mono text-xs text-yuki-muted hover:text-yuki-green transition-colors">
                  └─ CLI Reference
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-yuki-green">
              ┌─ COMMUNITY
            </h3>
            <ul className="mt-2 space-y-1">
              <li>
                <a
                  href="https://github.com/the-priyankaa/YUKI-ide"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-yuki-muted hover:text-yuki-green transition-colors"
                >
                  ├─ GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/the-priyankaa/YUKI-ide/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-yuki-muted hover:text-yuki-green transition-colors"
                >
                  └─ Report Issues
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-yuki-border pt-4 text-center font-mono text-[10px] text-yuki-border">
          ── Built with Python stdlib. Zero dependencies. All the way down. ──
        </div>
      </div>
    </footer>
  );
}
