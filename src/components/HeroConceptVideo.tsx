"use client";

import React, { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const CANVAS_SIZE = 420;
const BLACK_THRESHOLD = 28;
const FEATHER_THRESHOLD = 48;

const WORKER_SOURCE = `
const CANVAS_SIZE = ${CANVAS_SIZE};
const BLACK_THRESHOLD = ${BLACK_THRESHOLD};
const FEATHER_THRESHOLD = ${FEATHER_THRESHOLD};
const TOTAL = CANVAS_SIZE * CANVAS_SIZE;
const visited = new Uint8Array(TOTAL);
const queue = new Int32Array(TOTAL);
const offscreen = new OffscreenCanvas(CANVAS_SIZE, CANVAS_SIZE);
const ctx = offscreen.getContext("2d", { willReadFrequently: true });

self.onmessage = (e) => {
  const bitmap = e.data && e.data.bitmap;
  if (!bitmap || !ctx) {
    if (bitmap) bitmap.close();
    self.postMessage(null);
    return;
  }

  ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
  ctx.drawImage(bitmap, 0, 0, CANVAS_SIZE, CANVAS_SIZE);
  bitmap.close();

  const img = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
  const data = img.data;
  visited.fill(0);

  let head = 0;
  let tail = 0;

  const trySeed = (idx) => {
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
  const out = offscreen.transferToImageBitmap();
  self.postMessage(out, [out]);
};
`;

export function HeroConceptVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const canUseWorker =
      typeof Worker !== "undefined" &&
      typeof OffscreenCanvas !== "undefined" &&
      typeof createImageBitmap === "function";

    let disposed = false;
    let rafId = 0;
    let lastDraw = 0;
    let lastVideoTime = -1;
    let visible = true;
    let workerBusy = false;
    let workerStart = 0;
    let worker: Worker | null = null;
    let workerUrl: string | null = null;
    let frameInterval = 1000 / 30;

    let bitmapCtx: ImageBitmapRenderingContext | null = null;
    let ctx: CanvasRenderingContext2D | null = null;

    if (canUseWorker) {
      try {
        workerUrl = URL.createObjectURL(
          new Blob([WORKER_SOURCE], { type: "application/javascript" }),
        );
        worker = new Worker(workerUrl);
        bitmapCtx = canvas.getContext("bitmaprenderer");
        if (!bitmapCtx) {
          worker.terminate();
          worker = null;
        }
      } catch {
        worker = null;
        bitmapCtx = null;
      }
    }

    if (!bitmapCtx) {
      ctx = canvas.getContext("2d", { willReadFrequently: true });
    }
    if (!bitmapCtx && !ctx) {
      if (workerUrl) URL.revokeObjectURL(workerUrl);
      return;
    }

    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;

    if (worker && bitmapCtx) {
      const targetBitmapCtx = bitmapCtx;
      worker.onmessage = (e: MessageEvent<ImageBitmap | null>) => {
        workerBusy = false;
        const dt = performance.now() - workerStart;
        if (dt > 24) {
          frameInterval = Math.min(180, Math.max(1000 / 30, dt * 1.5));
        } else {
          frameInterval = 1000 / 30;
        }
        const keyed = e.data;
        if (!keyed) return;
        if (disposed) {
          keyed.close();
          return;
        }
        targetBitmapCtx.transferFromImageBitmap(keyed);
      };
      worker.onerror = () => {
        workerBusy = false;
      };
    }

    // Main-thread fallback buffers (only allocated if Worker/OffscreenCanvas is unavailable)
    const total = CANVAS_SIZE * CANVAS_SIZE;
    const visited = worker ? null : new Uint8Array(total);
    const queue = worker ? null : new Int32Array(total);
    let prevRaf = 0;
    let mainThreadSlow = false;

    const keyExteriorBlackFallback = (force = false) => {
      if (!ctx || !visited || !queue) return;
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

    const keyExteriorBlack = (force = false) => {
      if (!worker) {
        keyExteriorBlackFallback(force);
        return;
      }
      if (workerBusy || video.readyState < 2) return;
      if (!force && video.currentTime === lastVideoTime) return;
      lastVideoTime = video.currentTime;
      workerBusy = true;
      workerStart = performance.now();

      createImageBitmap(video)
        .then((bitmap) => {
          if (disposed || !worker) {
            bitmap.close();
            workerBusy = false;
            return;
          }
          worker.postMessage({ bitmap }, [bitmap]);
        })
        .catch(() => {
          workerBusy = false;
        });
    };

    const tick = (now: number) => {
      if (!visible || document.hidden) {
        rafId = 0;
        prevRaf = 0;
        return;
      }
      if (!worker) {
        const rafGap = prevRaf ? now - prevRaf : 16;
        prevRaf = now;
        if (rafGap > 55) {
          mainThreadSlow = true;
          frameInterval = 450;
        }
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

    if (video.readyState >= 2) {
      onReady();
    } else if (!prefersReduced) {
      wake();
    }

    return () => {
      disposed = true;
      io.disconnect();
      document.removeEventListener("visibilitychange", wake);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("canplay", onReady);
      if (rafId) cancelAnimationFrame(rafId);
      if (worker) worker.terminate();
      if (workerUrl) URL.revokeObjectURL(workerUrl);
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
