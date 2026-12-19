"use client";

import React, { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export function HalftoneWaveBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let lastDraw = 0;
    let visible = false;
    let hasDrawnOnce = false;
    const FRAME_INTERVAL = 1000 / 24;
    const BUCKETS = 10;

    const resize = () => {
      const parent = canvas.parentElement;
      const nextW = parent ? parent.clientWidth : window.innerWidth;
      const nextH = parent ? parent.clientHeight : 720;
      if (nextW === width && nextH === height) return;
      width = nextW;
      height = nextH;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      hasDrawnOnce = false;
    };

    const draw = (time: number) => {
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);
      const spacing = 22;
      const t = prefersReduced ? 0 : time * 0.0014;
      const paths: Path2D[] = Array.from({ length: BUCKETS }, () => new Path2D());

      for (let x = spacing / 2; x < width; x += spacing) {
        const sx = Math.sin(x * 0.012 + t) * 0.5;
        for (let y = spacing / 2; y < height; y += spacing) {
          const wave = sx + Math.cos(y * 0.014 - t * 0.8) * 0.5;
          const norm = (wave + 1) * 0.5;
          const radius = 0.9 + norm * 2.6;
          const b = Math.min(BUCKETS - 1, Math.floor(norm * BUCKETS));
          paths[b].moveTo(x + radius, y);
          paths[b].arc(x, y, radius, 0, Math.PI * 2);
        }
      }

      for (let b = 0; b < BUCKETS; b++) {
        const alpha = 0.06 + ((b + 0.5) / BUCKETS) * 0.18;
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fill(paths[b]);
      }
      hasDrawnOnce = true;
    };

    const loop = (now: number) => {
      if (!visible || document.hidden) {
        rafId = 0;
        return;
      }
      if (now - lastDraw >= FRAME_INTERVAL) {
        lastDraw = now;
        draw(now);
      }
      rafId = requestAnimationFrame(loop);
    };

    const wake = () => {
      if (visible && !hasDrawnOnce) {
        resize();
        draw(prefersReduced ? 0 : performance.now());
      }
      if (!prefersReduced && !rafId && visible && !document.hidden) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const ro = new ResizeObserver(() => {
      if (visible) {
        resize();
        draw(prefersReduced ? 0 : performance.now());
      }
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        wake();
      },
      { rootMargin: "180px" },
    );
    io.observe(canvas);
    document.addEventListener("visibilitychange", wake);

    return () => {
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", wake);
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
