export default function SyntaxHighlightingPage() {
  const languages = [
    { name: "Python", ext: ".py", color: "text-yuki-green" },
    { name: "JavaScript", ext: ".js", color: "text-yuki-orange" },
    { name: "TypeScript", ext: ".ts", color: "text-yuki-accent" },
    { name: "HTML", ext: ".html", color: "text-yuki-pink" },
    { name: "CSS", ext: ".css", color: "text-yuki-accent" },
    { name: "C", ext: ".c", color: "text-yuki-text" },
    { name: "C++", ext: ".cpp", color: "text-yuki-purple" },
    { name: "Java", ext: ".java", color: "text-yuki-orange" },
    { name: "Rust", ext: ".rs", color: "text-yuki-orange" },
    { name: "Go", ext: ".go", color: "text-yuki-accent" },
    { name: "JSON", ext: ".json", color: "text-yuki-orange" },
    { name: "YAML", ext: ".yaml", color: "text-yuki-green" },
    { name: "Markdown", ext: ".md", color: "text-yuki-text" },
    { name: "Shell", ext: ".sh", color: "text-yuki-green" },
    { name: "SQL", ext: ".sql", color: "text-yuki-accent" },
    { name: "XML", ext: ".xml", color: "text-yuki-orange" },
    { name: "Plaintext", ext: ".txt", color: "text-yuki-muted" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Syntax Highlighting</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        YUKI supports 17 languages with regex-based tokenization and language detection.
      </p>

      <h2 className="mt-8 text-xl font-semibold">Supported Languages</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {languages.map((lang) => (
          <div
            key={lang.name}
            className="flex items-center gap-3 rounded-lg border border-yuki-border bg-yuki-surface/30 p-3"
          >
            <span className={`font-mono text-sm ${lang.color}`}>{lang.ext}</span>
            <span className="text-sm text-yuki-text">{lang.name}</span>
          </div>
        ))}
      </div>

      <h2 className="mt-8 text-xl font-semibold">How it works</h2>
      <p className="mt-2 text-yuki-muted">
        Language detection is automatic based on file extension. The tokenizer uses regex patterns to classify tokens (keywords, strings, comments, numbers, operators) and applies the active theme&apos;s color palette. Each language has its own keyword set for syntax highlighting and auto-suggest.
      </p>
    </div>
  );
}
