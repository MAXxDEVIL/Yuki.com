import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-yuki-border bg-yuki-surface/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="text-lg font-bold text-yuki-text">
              YUKI<span className="text-yuki-accent">.</span>ide
            </Link>
            <p className="mt-2 text-sm text-yuki-muted">
              A zero-dependency terminal text editor. Python stdlib only.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-yuki-text">
              Product
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/docs/getting-started" className="text-sm text-yuki-muted hover:text-yuki-accent transition-colors">
                  Getting Started
                </Link>
              </li>
              <li>
                <Link href="/docs/features" className="text-sm text-yuki-muted hover:text-yuki-accent transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/docs/keybindings" className="text-sm text-yuki-muted hover:text-yuki-accent transition-colors">
                  Keybindings
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-yuki-text">
              Resources
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/docs/extensions" className="text-sm text-yuki-muted hover:text-yuki-accent transition-colors">
                  Extensions
                </Link>
              </li>
              <li>
                <Link href="/docs/configuration" className="text-sm text-yuki-muted hover:text-yuki-accent transition-colors">
                  Configuration
                </Link>
              </li>
              <li>
                <Link href="/docs/cli" className="text-sm text-yuki-muted hover:text-yuki-accent transition-colors">
                  CLI Reference
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-yuki-text">
              Community
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href="https://github.com/the-priyankaa/YUKI-ide"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-yuki-muted hover:text-yuki-accent transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/the-priyankaa/YUKI-ide/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-yuki-muted hover:text-yuki-accent transition-colors"
                >
                  Report Issues
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-yuki-border pt-6 text-center text-sm text-yuki-muted">
          Built with Python stdlib. Zero dependencies. All the way down.
        </div>
      </div>
    </footer>
  );
}
