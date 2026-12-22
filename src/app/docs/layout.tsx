"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const docSections = [
  {
    title: "INTRO",
    items: [
      { href: "/docs", label: "Overview" },
      { href: "/docs/getting-started", label: "Getting Started" },
      { href: "/docs/news", label: "News" },
    ],
  },
  {
    title: "FEATURES",
    items: [
      { href: "/docs/features", label: "All Features" },
      { href: "/docs/features/syntax-highlighting", label: "Syntax Highlighting" },
      { href: "/docs/features/themes", label: "Themes" },
      { href: "/docs/features/file-explorer", label: "File Explorer" },
      { href: "/docs/features/git", label: "Git Integration" },
      { href: "/docs/features/image-viewer", label: "Image Viewer" },
      { href: "/docs/features/ai-completions", label: "AI Completions" },
      { href: "/docs/features/quick-open", label: "Quick Open" },
      { href: "/docs/features/terminal", label: "Terminal & Runner" },
      { href: "/docs/features/lsp", label: "Language Servers" },
    ],
  },
  {
    title: "REFERENCE",
    items: [
      { href: "/docs/keybindings", label: "Keybindings" },
      { href: "/docs/configuration", label: "Configuration" },
      { href: "/docs/extensions", label: "Extensions" },
      { href: "/docs/cli", label: "CLI Reference" },
    ],
  },
];

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row">
      <details className="rounded border border-yuki-border bg-yuki-surface p-4 lg:hidden">
        <summary className="cursor-pointer py-2 text-sm text-yuki-accent">Documentation / navigation</summary>
        <nav aria-label="Mobile documentation" className="mt-3 grid sm:grid-cols-2">
          {docSections.flatMap((section) => section.items).map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={`flex min-h-11 items-center px-2 text-sm hover:text-yuki-accent ${pathname === item.href ? "text-yuki-accent" : "text-yuki-muted"}`}>{item.label}</Link>
          ))}
        </nav>
      </details>
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-yuki-border pr-6 lg:block">
        <nav aria-label="Documentation" className="sticky top-24 max-h-[calc(100svh-7rem)] space-y-6 overflow-y-auto pb-4">
          {docSections.map((section) => (
            <div key={section.title}>
              <p className="mb-2 font-mono text-xs tracking-widest text-yuki-muted">
                / {section.title.toLowerCase()}
              </p>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-11 items-center border-l px-3 py-2 font-mono text-xs transition-colors rounded-r ${
                          active
                            ? "text-yuki-accent bg-yuki-surface border-yuki-accent"
                            : "text-yuki-muted border-transparent hover:text-yuki-accent hover:bg-yuki-surface"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <article className="docs-content max-w-none">
          {children}
        </article>
      </div>
    </div>
  );
}
