import Link from "next/link";
import { yukiVersion } from "@/data/yuki";

export default function Footer() {
  return (
    <footer className="site-footer relative z-10 border-t border-yuki-border bg-yuki-surface/30">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="font-mono text-sm font-bold text-yuki-accent lcd-glow">
              &gt;_ yuki.ide
            </Link>
            <p className="mt-2 font-mono text-xs text-yuki-muted">
              &gt; Zero-dep terminal editor.
              <br />
              &gt; No external Python packages.
              <br />
              &gt; YUKI v{yukiVersion}
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-yuki-accent">
              Product
            </h3>
            <ul className="mt-2 space-y-1.5">
              <li>
                <Link href="/docs/getting-started" className="font-mono text-xs text-yuki-muted hover:text-yuki-accent transition-colors">
                  → Getting Started
                </Link>
              </li>
              <li>
                <Link href="/docs/features" className="font-mono text-xs text-yuki-muted hover:text-yuki-accent transition-colors">
                  → Features
                </Link>
              </li>
              <li>
                <Link href="/docs/news" className="font-mono text-xs text-yuki-muted hover:text-yuki-accent transition-colors">
                  → News
                </Link>
              </li>
              <li>
                <Link href="/docs/keybindings" className="font-mono text-xs text-yuki-muted hover:text-yuki-accent transition-colors">
                  → Keybindings
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-yuki-accent">
              Resources
            </h3>
            <ul className="mt-2 space-y-1.5">
              <li>
                <Link href="/docs/extensions" className="font-mono text-xs text-yuki-muted hover:text-yuki-accent transition-colors">
                  → Extensions
                </Link>
              </li>
              <li>
                <Link href="/docs/configuration" className="font-mono text-xs text-yuki-muted hover:text-yuki-accent transition-colors">
                  → Configuration
                </Link>
              </li>
              <li>
                <Link href="/docs/cli" className="font-mono text-xs text-yuki-muted hover:text-yuki-accent transition-colors">
                  → CLI Reference
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-yuki-accent">
              Community
            </h3>
            <ul className="mt-2 space-y-1.5">
              <li>
                <a
                  href="https://github.com/the-priyankaa/YUKI-ide"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-yuki-muted hover:text-yuki-accent transition-colors"
                >
                  → GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/the-priyankaa/YUKI-ide/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-yuki-muted hover:text-yuki-accent transition-colors"
                >
                  → Report Issues
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-yuki-border pt-6 font-mono text-xs text-yuki-muted">
          yuki.ide <span aria-hidden="true">/</span> A Python terminal editor with optional C and Rust acceleration.
        </div>
      </div>
    </footer>
  );
}
