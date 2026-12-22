# Yuki.com

Website for [YUKI.ide](https://github.com/the-priyankaa/YUKI-ide) — a zero-dependency terminal text editor built with Python stdlib. This repository is a single Next.js (App Router) project at the root.

## Project overview

- **Terminal-themed UI:** Dark by default with a light mode toggle. Shared theme tokens and terminal/editor styling (`terminal-window`, `gb-*`) live in `globals.css` and are used by the home page and docs.
- **Pages:** Home (`/`) with hero, editor preview, feature grid, theme showcase, and docs links. Documentation lives under `/docs` with a sidebar layout.
- **Theme-linked background games:** A fixed canvas (`BackgroundGames.tsx`) renders an autoplay demo behind the site — Space Invaders in dark mode, Dino Run in light mode. It pauses when the tab is hidden and renders a static frame for reduced-motion users.
- **Tech:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, `lucide-react`.

## File structure

Editor information is verified against [YUKI main at 63e4aea](https://github.com/the-priyankaa/YUKI-ide/tree/63e4aeafc8603365c9c4f1d766542ea825331cd6).
The source version is **0.1.3**, with **55 language and file-format modes**
(including plaintext fallback), 15 themes, and optional C/Rust acceleration.
The site also documents the integrated terminal/code runner, optional LSP, and
confirmed update/uninstall actions.
`src/data/yuki.ts` holds the shared version, source reference, and complete language list;
homepage, metadata, and docs use it to keep counts consistent. Main-branch features may
differ from published binaries. The upstream README's 17-language count is stale.

```text
Yuki.com/
├── .gitignore                        # Ignored build output, deps, env files
├── README.md                         # This file — project overview + structure
├── package.json                      # Dependencies and dev/build scripts
├── package-lock.json
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── postcss.config.mjs
├── next-env.d.ts
├── AGENTS.md / CLAUDE.md
├── public/                           # Static SVG assets
└── src/
    ├── data/yuki.ts                  # Verified editor version and language catalog
    ├── app/
    │   ├── layout.tsx                # Root layout: fonts, ThemeProvider, Navbar, games, Footer
    │   ├── page.tsx                  # Home page
    │   ├── globals.css               # Theme tokens + shared UI/game styles
    │   ├── favicon.ico
    │   └── docs/
    │       ├── layout.tsx            # Docs shell + sidebar navigation
    │       ├── page.tsx              # Docs overview
    │       ├── getting-started/page.tsx
    │       ├── features/page.tsx
    │       ├── features/             # Feature guides (themes, git, syntax highlighting, etc.)
    │       │   ├── ai-completions/page.tsx
    │       │   ├── file-explorer/page.tsx
    │       │   ├── git/page.tsx
    │       │   ├── image-viewer/page.tsx
    │       │   ├── quick-open/page.tsx
    │       │   ├── terminal/page.tsx
    │       │   ├── lsp/page.tsx
    │       │   ├── syntax-highlighting/page.tsx
    │       │   └── themes/page.tsx
    │       ├── keybindings/page.tsx
    │       ├── configuration/page.tsx
    │       ├── extensions/page.tsx
    │       └── cli/page.tsx
    └── components/
        ├── BackgroundGames.tsx       # Theme-based canvas games
        ├── ThemeProvider.tsx         # Light/dark theme state
        ├── Navbar.tsx
        ├── Footer.tsx
        └── CopyButton.tsx
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev    # start dev server
npm run build  # production build
npm run start  # run production server
npm run lint   # eslint
```
