"use client";

import dynamic from "next/dynamic";
import { useTheme } from "./ThemeProvider";

const SpaceGame = dynamic(() => import("./SpaceGame"), { ssr: false });
const DinoGame = dynamic(() => import("./DinoGame"), { ssr: false });

export default function BackgroundGame() {
  const { theme } = useTheme();
  return theme === "dark" ? <SpaceGame /> : <DinoGame />;
}
