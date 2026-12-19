"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const alien = [
  "00100000100",
  "00010001000",
  "00111111100",
  "01101110110",
  "11111111111",
  "10111111101",
  "10100000101",
  "00011011000",
];
const ship = [
  "00000100000",
  "00001110000",
  "00001110000",
  "01111111110",
  "11111111111",
  "11111111111",
];
const dino = [
  "000000111111",
  "000000110111",
  "000000111111",
  "000000111000",
  "100001111000",
  "110011111110",
  "111111111010",
  "011111111000",
  "001111110000",
  "000111100000",
  "000110110000",
];
const cactus = [
  "00011000",
  "00011000",
  "11011000",
  "11011011",
  "11011011",
  "01111110",
  "00011000",
  "00011000",
  "00011000",
];

function sprite(context: CanvasRenderingContext2D, pixels: string[], x: number, y: number, scale: number) {
  pixels.forEach((row, rowIndex) => {
    for (let column = 0; column < row.length; column++) {
      if (row[column] === "1") {
        context.fillRect(Math.round(x + column * scale), Math.round(y + rowIndex * scale), scale, scale);
      }
    }
  });
}

function drawInvaders(context: CanvasRenderingContext2D, width: number, height: number, time: number) {
  const scale = width < 640 ? 2 : 3;
  const columns = Math.min(10, Math.max(3, Math.floor(width / 110)));
  const spacing = Math.min(100, (width - 48) / columns);
  const count = columns * 3;
  const turn = time / 1.2;
  const wave = Math.floor(turn / count);
  const target = Math.floor(turn) % count;
  const phase = turn % 1;
  const drift = Math.sin(time * 0.5) * 12;
  const left = (width - (columns - 1) * spacing - 11 * scale) / 2 + drift;
  const top = 108 + Math.sin(wave) * 12;
  const position = (index: number) => ({
    x: left + (index % columns) * spacing,
    y: top + Math.floor(index / columns) * (scale * 8 + 28),
  });
  context.globalAlpha = 0.6;
  for (let i = 0; i < 32; i++) {
    context.fillRect((i * 137 + 19) % width, (i * 83 + time * 5) % height, 2, 2);
  }
  context.globalAlpha = 1;
  for (let i = target; i < count; i++) {
    if (i === target && phase > 0.85) continue;
    const point = position(i);
    sprite(context, alien, point.x, point.y, scale);
  }
  const aim = position(target);
  const previous = position(target === 0 ? count - 1 : target - 1);
  const move = Math.min(phase / 0.25, 1);
  const shipX = previous.x + (aim.x - previous.x) * move;
  const shipY = height - 100;
  sprite(context, ship, shipX, shipY, scale);
  if (phase >= 0.25 && phase <= 0.85) {
    const progress = (phase - 0.25) / 0.6;
    const y = shipY - (shipY - aim.y - 8 * scale) * progress;
    context.fillRect(aim.x + 5 * scale, y, scale, 12);
  }
  if (phase > 0.85) {
    const centerX = aim.x + 5 * scale;
    const centerY = aim.y + 4 * scale;
    for (const direction of [-1, 1]) {
      context.fillRect(centerX + direction * 20, centerY, 5, 3);
      context.fillRect(centerX, centerY + direction * 16, 3, 5);
    }
  }
}

function drawDino(context: CanvasRenderingContext2D, width: number, height: number, time: number) {
  const scale = width < 640 ? 3 : 4;
  const ground = height - 100;
  const runnerX = Math.max(40, width * 0.18);
  const speed = 150;
  const obstacleX = width + 60 - (time * speed) % (width + 120);
  // Jump early enough for both the dinosaur's body and the cactus to clear.
  const distance = obstacleX - runnerX;
  const jumpProgress = Math.min(1, Math.max(0, (125 - distance) / 200));
  const jump = Math.sin(jumpProgress * Math.PI) * 105;
  context.fillRect(0, ground, width, 1);
  for (let i = 0; i < Math.ceil(width / 65) + 1; i++) {
    const x = (i * 65 - time * speed / 2) % (width + 65);
    context.fillRect(x < 0 ? x + width + 65 : x, ground + 9 + (i % 3) * 4, 9, 2);
  }
  sprite(context, cactus, obstacleX, ground - 9 * scale, scale);
  sprite(context, dino, runnerX, ground - 13 * scale - jump, scale);
  const stride = jump > 1 ? 0 : Math.floor(time * 10) % 2;
  context.fillRect(runnerX + 3 * scale, ground - 2 * scale - jump, scale, stride ? scale : 2 * scale);
  context.fillRect(runnerX + 6 * scale, ground - 2 * scale - jump, scale, stride ? 2 * scale : scale);
  context.globalAlpha = 0.55;
  for (let i = 0; i < 3; i++) {
    const x = ((i * width / 3 + width - time * 15) % (width + 100)) - 50;
    const y = Math.max(120, ground - 170) + (i % 2) * 35;
    context.fillRect(x, y, 58, 2);
    context.fillRect(x + 12, y - 10, 32, 2);
    context.fillRect(x + 20, y - 18, 15, 2);
  }
  context.globalAlpha = 1;
}

export default function BackgroundGames() {
  const { theme } = useTheme();
  const [paused, setPaused] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const elapsedRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = 0;
    let width = 0;
    let height = 0;
    const color = theme === "dark" ? "#82edc0" : "#146b4d";

    function draw() {
      context!.clearRect(0, 0, width, height);
      context!.fillStyle = color;
      if (theme === "dark") drawInvaders(context!, width, height, elapsedRef.current);
      else drawDino(context!, width, height, elapsedRef.current);
    }

    function tick(now: number) {
      // Cap at 30fps and discard long gaps instead of fast-forwarding the scene.
      if (!previous) previous = now;
      if (now - previous >= 1000 / 30) {
        elapsedRef.current += Math.min((now - previous) / 1000, 0.1);
        previous = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      draw();
      if (!paused && !reducedMotion.matches && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    }

    function resize() {
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      sync();
    }

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, [theme, paused]);

  return (
    <>
      <canvas ref={canvasRef} className="background-game" data-game={theme === "dark" ? "space-invaders" : "dino-run"} aria-hidden="true" />
      <button
        type="button"
        className="background-game-control"
        onClick={() => setPaused((value) => !value)}
        aria-pressed={paused}
        aria-label={paused ? "Resume background game" : "Pause background game"}
      >
        {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        <span>{theme === "dark" ? "Space Invaders" : "Dino Run"}</span>
      </button>
    </>
  );
}
