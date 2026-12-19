import { Moon, Sun } from "lucide-react";

export default function ThemesPage() {
  const themes = [
    { name: "Default", dark: true },
    { name: "Monokai", dark: true },
    { name: "Dracula", dark: true },
    { name: "Solarized Dark", dark: true },
    { name: "Solarized Light", dark: false },
    { name: "Nord", dark: true },
    { name: "One Dark", dark: true },
    { name: "Tokyo Night", dark: true },
    { name: "Gruvbox Dark", dark: true },
    { name: "Catppuccin Mocha", dark: true },
    { name: "Rose Pine", dark: true },
    { name: "GitHub Light", dark: false },
    { name: "Zenburn", dark: true },
    { name: "Everforest", dark: true },
    { name: "Ayu", dark: true },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Themes</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        15 built-in color themes for syntax, git, and diff palettes. Zero config required.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Available Themes</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {themes.map((theme) => (
          <div
            key={theme.name}
            className={`flex items-center justify-between rounded-lg border border-yuki-border p-3 ${
              theme.dark ? "bg-yuki-surface/30" : "bg-gray-100"
            }`}
          >
            <span className={`text-sm font-medium ${theme.dark ? "text-yuki-text" : "text-gray-900"}`}>
              {theme.name}
            </span>
            <span className={`flex items-center gap-1 text-xs ${theme.dark ? "text-yuki-muted" : "text-gray-500"}`}>
              {theme.dark ? (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" /> Dark
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" /> Light
                </>
              )}
            </span>
          </div>
        ))}
      </div>

      <h2 className="mt-8 text-xl font-semibold">Changing Themes</h2>
      <div className="mt-4 overflow-x-auto rounded-lg border border-yuki-border bg-yuki-surface p-4">
        <pre className="font-mono text-sm">
          <code>
            <span className="text-yuki-muted"># Open settings</span>
            {"\n"}
            <span className="text-yuki-green">Ctrl+P</span>
            {"\n\n"}
            <span className="text-yuki-muted"># Navigate to Theme section</span>
            {"\n"}
            <span className="text-yuki-muted"># Expand with Space/Enter</span>
            {"\n"}
            <span className="text-yuki-muted"># Select your preferred theme</span>
          </code>
        </pre>
      </div>

      <p className="mt-4 text-sm text-yuki-muted">
        On 256-color terminals, each theme uses its true palette. Fewer colors fold tones to the closest base color.
      </p>
    </div>
  );
}
