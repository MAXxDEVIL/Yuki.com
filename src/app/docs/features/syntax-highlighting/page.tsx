import { languages } from "@/data/yuki";

export default function SyntaxHighlightingPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Syntax Highlighting</h1>
      <p className="mt-3 text-lg text-yuki-muted">
        YUKI recognizes {languages.length} language and file-format modes, including plaintext fallback.
        JSX/TSX, configuration files, build files, and framework components are included.
      </p>
      <h2 className="mt-8 text-xl font-semibold">Supported Languages &amp; File Formats</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {languages.map((lang) => (
          <div key={lang.name} className="min-w-0 rounded-lg border border-yuki-border bg-yuki-surface/30 p-3">
            <h3 className="text-sm text-yuki-text">{lang.name}</h3>
            <p className="mt-2 break-words font-mono text-xs text-yuki-accent">{lang.ext}</p>
          </div>
        ))}
      </div>
      <h2 className="mt-8 text-xl font-semibold">How it works</h2>
      <p className="mt-2 text-yuki-muted">
        Detection checks special filenames such as Dockerfile, CMakeLists.txt, and tsconfig.json
        before matching extensions. Unknown files fall back to plaintext. Additional language
        definitions load lazily. Regex token rules apply the active theme to recognized tokens;
        keyword suggestions and indentation rules vary by language.
      </p>
    </div>
  );
}
