"use client";

import React, { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  glyph: string;
  warm: boolean;
}

export function AsciiAquarium() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const CELL_W = 14;
    const CELL_H = 20;
    const FRAME_INTERVAL = 1000 / 24; // 24 FPS

    let cols = 0;
    let rows = 0;
    let width = 0;
    let height = 0;
    let pointerX = -999;
    let pointerY = -999;
    let rafId = 0;
    let lastDraw = 0;

    const swimmers: Particle[] = [];
    const bubbles: { col: number; row: number; speed: number }[] = [];

    const setup = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : 760;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.max(20, Math.floor(width / CELL_W));
      rows = Math.max(16, Math.floor(height / CELL_H));

      swimmers.length = 0;
      const swimmerCount = Math.min(18, Math.max(8, Math.floor(cols / 9)));
      const glyphs = ["><>", "<><", "><((º>", "·°·", "~≈~"];
      for (let i = 0; i < swimmerCount; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        swimmers.push({
          x: Math.random() * cols,
          y: 3 + Math.random() * Math.max(4, rows - 6),
          vx: dir * (0.06 + Math.random() * 0.08),
          vy: (Math.random() - 0.5) * 0.02,
          glyph: dir > 0 ? glyphs[i % 2 === 0 ? 0 : 2] : glyphs[1],
          warm: i % 4 === 0,
        });
      }

      bubbles.length = 0;
      const bubbleCount = Math.min(24, Math.max(10, Math.floor(cols / 6)));
      for (let i = 0; i < bubbleCount; i++) {
        bubbles.push({
          col: Math.floor(Math.random() * cols),
          row: Math.random() * rows,
          speed: 0.06 + Math.random() * 0.1,
        });
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = "12px monospace";
      ctx.textBaseline = "top";
      const t = prefersReduced ? 0 : time * 0.002;

      // Water surface ripples
      for (let c = 0; c < cols; c += 2) {
        const waveChar = Math.sin(c * 0.35 + t) > 0 ? "~" : "≈";
        ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
        ctx.fillText(waveChar, c * CELL_W, 8);
      }

      // Gentle swaying ASCII kelp along the floor
      for (let c = 2; c < cols; c += 7) {
        const kelpHeight = 3 + (c % 4);
        for (let k = 0; k < kelpHeight; k++) {
          const sway = Math.sin(t + c + k * 0.6) > 0 ? "(" : ")";
          const r = rows - 2 - k;
          ctx.fillStyle = "rgba(52, 211, 153, 0.13)";
          ctx.fillText(sway, c * CELL_W, r * CELL_H);
        }
      }

      // Rising bubbles
      for (const b of bubbles) {
        if (!prefersReduced) {
          b.row -= b.speed;
          if (b.row < 1) {
            b.row = rows - 2;
            b.col = Math.floor(Math.random() * cols);
          }
        }
        ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
        ctx.fillText(b.row % 2 > 1 ? "o" : "°", b.col * CELL_W, b.row * CELL_H);
      }

      // Swimmers with gentle pointer repulsion
      for (const s of swimmers) {
        if (!prefersReduced) {
          const px = s.x * CELL_W;
          const py = s.y * CELL_H;
          const dx = px - pointerX;
          const dy = py - pointerY;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 1) {
            s.x += (dx / dist) * 0.15;
            s.y += (dy / dist) * 0.08;
          }

          s.x += s.vx;
          s.y += s.vy + Math.sin(t * 0.8 + s.x) * 0.015;
          if (s.x > cols + 4) s.x = -4;
          if (s.x < -5) s.x = cols + 3;
          if (s.y < 2) s.y = 2;
          if (s.y > rows - 3) s.y = rows - 3;
        }

        ctx.fillStyle = s.warm ? "rgba(255, 106, 26, 0.24)" : "rgba(255, 255, 255, 0.18)";
        ctx.fillText(s.glyph, s.x * CELL_W, s.y * CELL_H);
      }
    };

    setup();
    draw(0);

    const loop = (now: number) => {
      if (now - lastDraw >= FRAME_INTERVAL) {
        lastDraw = now;
        draw(now);
      }
      rafId = requestAnimationFrame(loop);
    };

    if (!prefersReduced) {
      rafId = requestAnimationFrame(loop);
    }

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointerX = -999;
      pointerY = -999;
    };

    window.addEventListener("resize", setup);
    window.addEventListener("mousemove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      window.removeEventListener("resize", setup);
      window.removeEventListener("mousemove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
