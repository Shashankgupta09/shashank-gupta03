"use client";

import React, { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const CANVAS_SIZE = 420;
const BLACK_THRESHOLD = 28;
const FEATHER_THRESHOLD = 48;

export function HeroConceptVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;

    const total = CANVAS_SIZE * CANVAS_SIZE;
    const visited = new Uint8Array(total);
    const queue = new Int32Array(total);
    let rafId = 0;
    let lastDraw = 0;
    let prevRaf = 0;
    let lastVideoTime = -1;
    let visible = true;
    let frameInterval = 1000 / 30;
    let mainThreadSlow = false;

    const keyExteriorBlack = (force = false) => {
      if (video.readyState < 2) return;
      if (!force && video.currentTime === lastVideoTime) return;
      lastVideoTime = video.currentTime;

      const tStart = performance.now();

      ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      ctx.drawImage(video, 0, 0, CANVAS_SIZE, CANVAS_SIZE);

      const img = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      const data = img.data;
      visited.fill(0);

      let head = 0;
      let tail = 0;

      const trySeed = (idx: number) => {
        if (visited[idx]) return;
        const p = idx << 2;
        if (
          data[p] <= BLACK_THRESHOLD &&
          data[p + 1] <= BLACK_THRESHOLD &&
          data[p + 2] <= BLACK_THRESHOLD
        ) {
          visited[idx] = 1;
          queue[tail++] = idx;
        }
      };

      const lastRowOffset = (CANVAS_SIZE - 1) * CANVAS_SIZE;
      for (let x = 0; x < CANVAS_SIZE; x++) {
        trySeed(x);
        trySeed(lastRowOffset + x);
      }
      for (let y = 1; y < CANVAS_SIZE - 1; y++) {
        const row = y * CANVAS_SIZE;
        trySeed(row);
        trySeed(row + CANVAS_SIZE - 1);
      }

      while (head < tail) {
        const idx = queue[head++];
        data[(idx << 2) + 3] = 0;

        const x = idx % CANVAS_SIZE;
        const y = (idx - x) / CANVAS_SIZE;

        if (x > 0) trySeed(idx - 1);
        if (x < CANVAS_SIZE - 1) trySeed(idx + 1);
        if (y > 0) trySeed(idx - CANVAS_SIZE);
        if (y < CANVAS_SIZE - 1) trySeed(idx + CANVAS_SIZE);
      }

      // Smooth 1px anti-aliased edge feather on boundary pixels
      const featherSpan = FEATHER_THRESHOLD - BLACK_THRESHOLD;
      for (let y = 1; y < CANVAS_SIZE - 1; y++) {
        const row = y * CANVAS_SIZE;
        for (let x = 1; x < CANVAS_SIZE - 1; x++) {
          const idx = row + x;
          if (visited[idx]) continue;
          if (
            visited[idx - 1] ||
            visited[idx + 1] ||
            visited[idx - CANVAS_SIZE] ||
            visited[idx + CANVAS_SIZE]
          ) {
            const p = idx << 2;
            const lum = Math.max(data[p], data[p + 1], data[p + 2]);
            if (lum <= FEATHER_THRESHOLD) {
              const ratio = (lum - BLACK_THRESHOLD) / featherSpan;
              data[p + 3] = Math.max(0, Math.min(255, Math.round(ratio * 200)));
            }
          }
        }
      }

      ctx.putImageData(img, 0, 0);

      const elapsed = performance.now() - tStart;
      if (elapsed > 14) {
        mainThreadSlow = true;
      }
      frameInterval =
        mainThreadSlow || elapsed > 14
          ? Math.max(420, elapsed * 14)
          : 1000 / 30;
    };

    const tick = (now: number) => {
      if (!visible || document.hidden) {
        rafId = 0;
        prevRaf = 0;
        return;
      }
      const rafGap = prevRaf ? now - prevRaf : 16;
      prevRaf = now;
      if (rafGap > 55) {
        mainThreadSlow = true;
        frameInterval = 450;
      }
      if (now - lastDraw >= frameInterval) {
        lastDraw = now;
        keyExteriorBlack();
      }
      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (prefersReduced) return;
      if (visible && !document.hidden) {
        if (video.preload !== "auto") {
          video.preload = "auto";
        }
        void video.play().catch(() => {});
        if (!rafId) rafId = requestAnimationFrame(tick);
      } else {
        video.pause();
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
          prevRaf = 0;
        }
      }
    };

    let keyedFirst = false;
    const onReady = () => {
      if (!keyedFirst) {
        keyedFirst = true;
        keyExteriorBlack(true);
      }
      if (prefersReduced) {
        video.pause();
      } else {
        wake();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        wake();
      },
      { rootMargin: "150px" },
    );
    io.observe(canvas);
    document.addEventListener("visibilitychange", wake);

    video.addEventListener("loadeddata", onReady);
    video.addEventListener("canplay", onReady);

    let startTimer: ReturnType<typeof setTimeout> | null = null;
    if (video.readyState >= 2) {
      onReady();
    } else if (!prefersReduced) {
      startTimer = setTimeout(() => {
        startTimer = null;
        wake();
      }, 250);
    }

    return () => {
      if (startTimer) clearTimeout(startTimer);
      io.disconnect();
      document.removeEventListener("visibilitychange", wake);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("canplay", onReady);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  return (
    <div className="relative z-20 mx-auto flex w-full max-w-[450px] flex-col items-center justify-center">
      {/* Subtle warm ambient depth aura behind the solid object (no box or border) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-10 rounded-full bg-[radial-gradient(circle,rgba(255,106,26,0.16)_0%,rgba(255,61,127,0.07)_45%,transparent_72%)] blur-2xl"
      />

      {/* Offscreen video decoder */}
      <video
        ref={videoRef}
        src="/hero-object.mp4"
        autoPlay={!prefersReduced}
        loop
        muted
        playsInline
        preload="metadata"
        className="pointer-events-none absolute h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      {/* Solid floating 3D object */}
      <div className={`relative z-10 w-full ${prefersReduced ? "" : "animate-hero-float"}`}>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="3D hardware concept solid object"
          className="aspect-square w-full object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:scale-[1.02]"
        />
      </div>

      {/* Soft grounding shadow & crisp boundary line right where the disc drops */}
      <div className="relative z-20 -mt-2 flex w-full max-w-[380px] flex-col items-center">
        <div
          aria-hidden="true"
          className="h-3 w-52 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,106,26,0.22)_0%,transparent_72%)] blur-md"
        />
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="-mt-px h-px w-36 bg-gradient-to-r from-transparent via-[#ff6a1a]/75 to-transparent"
        />
        <p className="mt-3 text-center font-serif text-[17px] italic tracking-wide text-white/80">
          &ldquo;Curiosity asks. Data answers.&rdquo;
        </p>
      </div>
    </div>
  );
}
