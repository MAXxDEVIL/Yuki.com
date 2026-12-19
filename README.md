# Yuki.com

Website for [YUKI.ide](https://github.com/the-priyankaa/YUKI-ide) — a zero-dependency terminal text editor powered by Python stdlib.

This repo contains the Next.js site in [`yuki-website/`](./yuki-website).

## Features

- Modern terminal-themed UI (dark by default, light mode supported)
- Homepage with editor preview, feature highlights, theme showcase, and install command
- Documentation pages (`/docs`) for getting started, features, keybindings, configuration, extensions, and CLI
- Theme-based animated background:
  - **Dark mode:** Space Invaders
  - **Light mode:** Dino Run (auto-jumps obstacles)

## Tech

- [Next.js](https://nextjs.org/) (App Router)
- React + TypeScript
- Tailwind CSS v4
- `lucide-react` icons

## Run locally

```bash
cd yuki-website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

From `yuki-website/`:

```bash
npm run dev    # start dev server
npm run build  # production build
npm run start  # run production server
npm run lint   # eslint
```
