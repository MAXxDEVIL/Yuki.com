"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const docSections = [
  {
    title: "Introduction",
    items: [
      { href: "/docs", label: "Overview" },
      { href: "/docs/getting-started", label: "Getting Started" },
    ],
  },
  {
    title: "Features",
    items: [
      { href: "/docs/features", label: "All Features" },
      { href: "/docs/features/syntax-highlighting", label: "Syntax Highlighting" },
      { href: "/docs/features/themes", label: "Themes" },
      { href: "/docs/features/file-explorer", label: "File Explorer" },
      { href: "/docs/features/git", label: "Git Integration" },
      { href: "/docs/features/image-viewer", label: "Image Viewer" },
      { href: "/docs/features/ai-completions", label: "AI Completions" },
      { href: "/docs/features/quick-open", label: "Quick Open" },
    ],
  },
  {
    title: "Reference",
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
    <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8 sm:px-6">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <nav className="sticky top-24 space-y-6">
          {docSections.map((section) => (
            <div key={section.title}>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-yuki-muted">
                {section.title}
              </h4>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`block rounded-lg px-3 py-1.5 text-sm transition-colors ${
                          active
                            ? "bg-yuki-surface text-yuki-accent font-medium"
                            : "text-yuki-muted hover:bg-yuki-surface/50 hover:text-yuki-text"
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
        <article className="max-w-none">
          {children}
        </article>
      </div>
    </div>
  );
}
