"use client";

import { useEffect, useRef } from "react";

interface Cactus { x: number; y: number; w: number; h: number }
interface Ptero { x: number; y: number; wing: number }
interface Cloud { x: number; y: number; s: number }

export default function DinoGame() {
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
      g.groundY = H - 50;
    };
    window.addEventListener("resize", onResize);

    const g = {
      over: false, speed: 4, score: 0, hi: 0,
      dinoX: 80, dinoY: 0, vy: 0, jump: false, duck: false,
      frame: 0, fTick: 0,
      cacti: [] as Cactus[], pteros: [] as Ptero[], clouds: [] as Cloud[],
      groundY: H - 50, groundOff: 0, nextSpawn: 0,
    };
    g.dinoY = g.groundY;
    g.nextSpawn = Date.now() + 600;

    for (let i = 0; i < 8; i++) g.clouds.push({ x: Math.random() * W, y: 30 + Math.random() * (H * 0.25), s: 0.2 + Math.random() * 0.4 });

    function reset() {
      g.over = false; g.score = 0; g.speed = 4;
      g.cacti = []; g.pteros = [];
      g.dinoY = g.groundY; g.jump = false; g.vy = 0;
      g.nextSpawn = Date.now() + 400;
    }

    const sc = () => Math.max(1, Math.min(W / 800, H / 400));

    // Auto-play AI: jump over cacti, duck under pteros
    function ai() {
      if (g.over || g.jump) return;
      const s = sc();
      const dx = g.duck ? 40 * s : 24 * s;

      // Check upcoming cacti
      for (const c of g.cacti) {
        const dist = c.x - (g.dinoX * s + dx);
        if (dist > 0 && dist < g.speed * 18) {
          g.jump = true;
          g.vy = -13;
          return;
        }
      }

      // Check upcoming pteros — duck if at head height
      for (const p of g.pteros) {
        const dist = p.x - (g.dinoX * s + dx);
        if (dist > 0 && dist < g.speed * 20) {
          // If ptero is low (near ground), duck
          if (p.y > g.groundY - 50 * s) {
            g.duck = true;
            setTimeout(() => { g.duck = false; }, 400);
            return;
          }
        }
      }
    }

    function drawDino() {
      const s = sc();
      const x = g.dinoX * s;
      const y = g.dinoY;
      ctx!.fillStyle = "#5a4a70";

      if (g.duck) {
        ctx!.fillRect(x, y - 20 * s, 40 * s, 20 * s);
        ctx!.fillRect(x + 6 * s, y - 28 * s, 28 * s, 10 * s);
        ctx!.fillStyle = "#e8e4ec";
        ctx!.fillRect(x + 26 * s, y - 26 * s, 4 * s, 4 * s);
        ctx!.fillStyle = "#5a4a70";
        if (g.frame === 0) { ctx!.fillRect(x + 6 * s, y, 6 * s, 8 * s); ctx!.fillRect(x + 24 * s, y, 6 * s, 8 * s); }
        else { ctx!.fillRect(x + 10 * s, y, 6 * s, 8 * s); ctx!.fillRect(x + 28 * s, y, 6 * s, 8 * s); }
      } else {
        ctx!.fillRect(x, y - 36 * s, 24 * s, 36 * s);
        ctx!.fillRect(x + 4 * s, y - 50 * s, 20 * s, 18 * s);
        ctx!.fillStyle = "#e8e4ec";
        ctx!.fillRect(x + 17 * s, y - 48 * s, 4 * s, 4 * s);
        ctx!.fillStyle = "#5a4a70";
        ctx!.fillRect(x + 24 * s, y - 38 * s, 6 * s, 3 * s);
        ctx!.fillRect(x + 2 * s, y - 14 * s, 8 * s, 3 * s);
        ctx!.fillRect(x - 4 * s, y - 26 * s, 6 * s, 8 * s);
        if (g.jump) { ctx!.fillRect(x + 3 * s, y, 7 * s, 4 * s); ctx!.fillRect(x + 14 * s, y, 7 * s, 4 * s); }
        else if (g.frame === 0) { ctx!.fillRect(x + 3 * s, y, 7 * s, 9 * s); ctx!.fillRect(x + 14 * s, y, 7 * s, 5 * s); }
        else { ctx!.fillRect(x + 3 * s, y, 7 * s, 5 * s); ctx!.fillRect(x + 14 * s, y, 7 * s, 9 * s); }
      }
    }

    function drawCactus(c: Cactus) {
      const s = sc();
      ctx!.fillStyle = "#7a6a50";
      const cx = c.x + c.w / 2;
      ctx!.fillRect(cx - 4 * s, c.y - c.h, 8 * s, c.h);
      if (c.h > 30 * s) {
        ctx!.fillRect(cx - 16 * s, c.y - c.h + 8 * s, 10 * s, 6 * s);
        ctx!.fillRect(cx - 16 * s, c.y - c.h + 1 * s, 6 * s, 14 * s);
        ctx!.fillRect(cx + 5 * s, c.y - c.h + 16 * s, 10 * s, 6 * s);
        ctx!.fillRect(cx + 10 * s, c.y - c.h + 9 * s, 6 * s, 14 * s);
      }
    }

    function drawPtero(p: Ptero) {
      const s = sc();
      ctx!.fillStyle = "#7a6a50";
      ctx!.fillRect(p.x, p.y, 28 * s, 7 * s);
      ctx!.fillRect(p.x + 26 * s, p.y - 3 * s, 10 * s, 4 * s);
      if (p.wing > 0.5) ctx!.fillRect(p.x + 4 * s, p.y - 14 * s, 18 * s, 14 * s);
      else ctx!.fillRect(p.x + 4 * s, p.y + 7 * s, 18 * s, 12 * s);
    }

    function loop() {
      ctx!.clearRect(0, 0, W, H);
      const s = sc();

      ctx!.fillStyle = "rgba(232,228,236,0.06)";
      ctx!.fillRect(0, 0, W, H);

      if (!g.over) {
        g.groundOff += g.speed;
        g.score += 0.1;
        g.speed = 4 + g.score * 0.002;

        // AI decision
        ai();

        g.clouds.forEach(c => { c.x -= g.speed * c.s * 0.3; if (c.x < -50) { c.x = W + 20; c.y = 20 + Math.random() * (H * 0.25); } });
        g.clouds.forEach(c => {
          ctx!.fillStyle = "rgba(160,150,170,0.12)";
          ctx!.beginPath();
          ctx!.arc(c.x, c.y, 10 * s, 0, Math.PI * 2);
          ctx!.arc(c.x + 14 * s, c.y - 4 * s, 14 * s, 0, Math.PI * 2);
          ctx!.arc(c.x + 28 * s, c.y, 10 * s, 0, Math.PI * 2);
          ctx!.fill();
        });

        if (g.jump) { g.vy += 0.65; g.dinoY += g.vy; if (g.dinoY >= g.groundY) { g.dinoY = g.groundY; g.jump = false; g.vy = 0; } }
        g.fTick++; if (g.fTick > 6) { g.frame = g.frame === 0 ? 1 : 0; g.fTick = 0; }

        const now = Date.now();
        if (now > g.nextSpawn) {
          if (Math.random() < 0.6) g.cacti.push({ x: W + 10, y: g.groundY, w: 16 * s, h: (22 + Math.random() * 28) * s });
          else g.pteros.push({ x: W + 10, y: g.groundY - (30 + Math.random() * 40) * s, wing: 0 });
          g.nextSpawn = now + 800 + Math.random() * 500;
        }

        g.cacti = g.cacti.filter(c => { c.x -= g.speed; return c.x > -50; });
        g.pteros = g.pteros.filter(p => { p.x -= g.speed + 1; p.wing = (p.wing + 0.08) % 1; return p.x > -50; });

        // Collision
        const dx = g.duck ? 40 * s : 24 * s;
        const dy = g.duck ? 20 * s : 50 * s;
        for (const c of g.cacti) {
          if (g.dinoX * s + dx > c.x + 5 && g.dinoX * s + 5 < c.x + c.w && g.dinoY > c.y - c.h + 5 && g.dinoY - dy + 5 < c.y) { g.over = true; if (g.score > g.hi) g.hi = g.score; break; }
        }
        if (!g.over) for (const p of g.pteros) {
          if (g.dinoX * s + dx > p.x && g.dinoX * s + 5 < p.x + 34 * s && g.dinoY > p.y - 14 * s && g.dinoY - dy < p.y + 16 * s) { g.over = true; if (g.score > g.hi) g.hi = g.score; break; }
        }

        // Auto-restart on death
        if (g.over) setTimeout(reset, 1200);
      }

      // Ground
      ctx!.strokeStyle = "rgba(90,74,112,0.18)";
      ctx!.lineWidth = 1;
      ctx!.beginPath(); ctx!.moveTo(0, g.groundY + 3); ctx!.lineTo(W, g.groundY + 3); ctx!.stroke();

      g.cacti.forEach(drawCactus);
      g.pteros.forEach(drawPtero);
      drawDino();

      if (g.over) {
        ctx!.fillStyle = "rgba(26,16,37,0.3)";
        ctx!.fillRect(0, 0, W, H);
        ctx!.fillStyle = "#e8e4ec";
        ctx!.font = `bold ${24 * s}px monospace`;
        ctx!.textAlign = "center";
        ctx!.fillText("GAME OVER", W / 2, H / 2 - 8 * s);
        ctx!.font = `${12 * s}px monospace`;
        ctx!.fillText("restarting...", W / 2, H / 2 + 16 * s);
        ctx!.textAlign = "left";
      }

      ctx!.fillStyle = "rgba(90,74,112,0.2)";
      ctx!.font = `${12 * s}px monospace`;
      ctx!.fillText(`HI ${String(Math.floor(g.hi)).padStart(5, "0")}  ${String(Math.floor(g.score)).padStart(5, "0")}`, 14, 24 * s);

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
