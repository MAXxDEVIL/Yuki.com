"use client";

import { useEffect, useRef } from "react";

export default function SpaceGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const onResize = () => {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W; canvas.height = H;
    };
    window.addEventListener("resize", onResize);

    const g = {
      px: W / 2 - 15, py: H - 80,
      bullets: [] as { x: number; y: number }[],
      enemies: [] as { x: number; y: number; s: number; w: number }[],
      stars: [] as { x: number; y: number; sp: number; br: number }[],
      score: 0, lastShot: 0,
      // AI state
      targetX: W / 2, moveTimer: 0, shootTimer: 0,
    };

    for (let i = 0; i < 150; i++) g.stars.push({ x: Math.random() * W, y: Math.random() * H, sp: 0.3 + Math.random() * 2, br: 0.15 + Math.random() * 0.7 });

    function spawnEnemy() {
      if (g.enemies.length < 8) g.enemies.push({ x: 20 + Math.random() * (W - 60), y: -30, s: 0.5 + Math.random() * 1.5, w: 16 + Math.random() * 16 });
    }

    // AI: track nearest enemy or wander
    function ai() {
      g.moveTimer++;
      g.shootTimer++;

      // Find nearest enemy below the ship
      let nearest: { x: number; y: number; dist: number } | null = null;
      for (const e of g.enemies) {
        const dx = (e.x + e.w / 2) - (g.px + 15);
        const dy = e.y - g.py;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dy > -50 && (!nearest || dist < nearest.dist)) {
          nearest = { x: e.x + e.w / 2, y: e.y, dist };
        }
      }

      if (nearest && nearest.dist < 400) {
        // Move toward enemy
        const dx = nearest.x - (g.px + 15);
        g.px += Math.sign(dx) * Math.min(Math.abs(dx), 4);
        // Stay above enemy
        if (nearest.y > g.py - 60) g.py = Math.max(H * 0.2, g.py - 3);
      } else {
        // Wander: pick new target periodically
        if (g.moveTimer > 60) {
          g.targetX = 50 + Math.random() * (W - 100);
          g.moveTimer = 0;
        }
        const dx = g.targetX - (g.px + 15);
        g.px += Math.sign(dx) * Math.min(Math.abs(dx), 3);
      }

      // Keep in bounds
      g.px = Math.max(0, Math.min(W - 30, g.px));
      g.py = Math.max(H * 0.15, Math.min(H - 50, g.py));

      // Auto-shoot
      if (g.shootTimer > 12) {
        g.bullets.push({ x: g.px + 15, y: g.py });
        g.shootTimer = 0;
      }
    }

    function loop() {
      ctx!.clearRect(0, 0, W, H);

      // Stars
      g.stars.forEach(s => {
        s.y += s.sp;
        if (s.y > H) { s.y = 0; s.x = Math.random() * W; }
        ctx!.fillStyle = `rgba(180,160,255,${s.br})`;
        ctx!.fillRect(s.x, s.y, s.sp > 1 ? 2 : 1, s.sp > 1 ? 2 : 1);
      });

      // AI
      ai();

      g.bullets = g.bullets.filter(b => { b.y -= 8; return b.y > -10; });
      if (Math.random() < 0.025) spawnEnemy();
      g.enemies = g.enemies.filter(e => { e.y += e.s; return e.y < H + 30; });

      // Collision: bullet vs enemy
      g.bullets = g.bullets.filter(b => {
        let hit = false;
        g.enemies = g.enemies.filter(e => {
          if (hit) return true;
          const dx = b.x - (e.x + e.w / 2), dy = b.y - (e.y + e.w / 2);
          if (Math.abs(dx) < e.w / 2 + 4 && Math.abs(dy) < e.w / 2 + 4) { hit = true; g.score += 10; return false; }
          return true;
        });
        return !hit;
      });

      // Collision: enemy vs player (auto-dodge, just reset position)
      for (const e of g.enemies) {
        const dx = g.px + 15 - (e.x + e.w / 2), dy = g.py + 10 - (e.y + e.w / 2);
        if (Math.abs(dx) < (30 + e.w) / 2 && Math.abs(dy) < (20 + e.w) / 2) {
          // Nudge away instead of dying
          g.py = Math.max(H * 0.2, g.py - 40);
          g.px = Math.max(20, Math.min(W - 50, g.px + (Math.random() > 0.5 ? 60 : -60)));
          break;
        }
      }

      // Draw ship
      ctx!.save();
      ctx!.fillStyle = "#00d4aa";
      ctx!.shadowColor = "#00d4aa";
      ctx!.shadowBlur = 14;
      ctx!.beginPath();
      ctx!.moveTo(g.px + 15, g.py);
      ctx!.lineTo(g.px + 30, g.py + 20);
      ctx!.lineTo(g.px + 21, g.py + 20);
      ctx!.lineTo(g.px + 15, g.py + 12);
      ctx!.lineTo(g.px + 9, g.py + 20);
      ctx!.lineTo(g.px, g.py + 20);
      ctx!.closePath();
      ctx!.fill();
      ctx!.fillStyle = "#ff6bcb";
      ctx!.shadowColor = "#ff6bcb";
      ctx!.shadowBlur = 8;
      ctx!.beginPath();
      ctx!.ellipse(g.px + 15, g.py + 24, 4, 6, 0, 0, Math.PI * 2);
      ctx!.fill();
      ctx!.restore();

      // Bullets
      ctx!.save();
      ctx!.fillStyle = "#c77dff";
      ctx!.shadowColor = "#c77dff";
      ctx!.shadowBlur = 6;
      g.bullets.forEach(b => ctx!.fillRect(b.x - 1.5, b.y, 3, 10));
      ctx!.restore();

      // Enemies
      ctx!.save();
      ctx!.fillStyle = "#ff6bcb";
      ctx!.shadowColor = "#ff6bcb";
      ctx!.shadowBlur = 8;
      g.enemies.forEach(e => {
        ctx!.beginPath();
        ctx!.moveTo(e.x + e.w / 2, e.y);
        ctx!.lineTo(e.x + e.w, e.y + e.w / 2);
        ctx!.lineTo(e.x + e.w / 2, e.y + e.w);
        ctx!.lineTo(e.x, e.y + e.w / 2);
        ctx!.closePath();
        ctx!.fill();
      });
      ctx!.restore();

      ctx!.fillStyle = "rgba(0,212,170,0.35)";
      ctx!.font = "13px monospace";
      ctx!.fillText(`SCORE: ${g.score}`, 14, 28);

      rafRef.current = requestAnimationFrame(loop);
    }

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
