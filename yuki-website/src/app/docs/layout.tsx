"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const docSections = [
  {
    title: "INTRO",
    items: [
      { href: "/docs", label: "Overview" },
      { href: "/docs/getting-started", label: "Getting Started" },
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
    <div className="mx-auto flex max-w-6xl gap-0 px-4 py-6 sm:px-6">
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 border-r-2 border-yuki-border pr-6 lg:block">
        <nav className="sticky top-20 space-y-6">
          {docSections.map((section) => (
            <div key={section.title}>
              <h4 className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-yuki-accent">
                ◆ {section.title}
              </h4>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`block px-3 py-1.5 font-mono text-xs transition-all rounded-lg ${
                          active
                            ? "text-yuki-bg bg-yuki-accent font-bold shadow-[0_0_10px_var(--glow)]"
                            : "text-yuki-muted hover:text-yuki-accent hover:bg-yuki-surface"
                        }`}
                      >
                        {active ? `▶ ${item.label}` : item.label}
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
      <div className="min-w-0 flex-1 pl-0 lg:pl-8">
        <article className="max-w-none">
          {children}
        </article>
      </div>
    </div>
  );
}
