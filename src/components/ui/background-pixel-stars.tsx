"use client";

import { memo, useCallback, useEffect, useRef } from "react";

// 16-bit color palette (reduced color options)
const STAR_COLORS = [
  "#FFFFFF", // White
  "#FFFFAA", // Light yellow
  "#AAAAFF", // Light blue
  "#FFAAAA", // Light red
  "#AAFFAA", // Light green
  "#FFAAFF", // Light purple
  "#AAFFFF", // Light cyan
] as const;

// Configuration constants
const starDensity = 0.00004; // Reduced density for larger stars
const twinkleProbability = 0.7;
const minTwinkleSpeed = 2;
const maxTwinkleSpeed = 4;
const pixelSize = 5;
const starRegenerationInterval = 5000; // Interval to regenerate stars (in ms)
const percentToRegenerate = 0.15; // Percentage of stars to regenerate at each interval

// Shooting star configuration
const shootingStarPixelSize = 2;
const targetFps = 16; // 16 FPS for that retro feel

// Type definitions
type BackgroundStar = {
  x: number;
  y: number;
  color: string;
  baseOpacity: number;
  currentOpacity: number;
  twinkle: boolean;
  twinkleSpeed: number;
  twinkleDirection: number; // -1 fading out, 1 fading in
  twinkleTimer: number;
};

type TrailPoint = {
  x: number;
  y: number;
  opacity: number;
};

type ShootingStar = {
  id: number;
  x: number;
  y: number;
  angle: number;
  scale: number;
  speed: number;
  distance: number;
  trail: TrailPoint[];
};

type StartPoint = {
  x: number;
  y: number;
  angle: number;
};

export const BackgroundPixelStars = memo(
  ({ className = "pointer-events-none absolute inset-0 z-0 h-full w-full" }: { className?: string }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const boundsRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

    // State references
    const backgroundStarsRef = useRef<BackgroundStar[]>([]);
    const shootingStarsRef = useRef<ShootingStar[]>([]);
    const lastRenderTimeRef = useRef<number>(0);
    const frameInterval: number = 1000 / targetFps;

    // Get random starting point for shooting stars
    const getRandomStartPoint = useCallback((): StartPoint => {
      const width = boundsRef.current.width || window.innerWidth;
      const x = Math.random() * width;

      // Randomize the angle with a wider range (45-135 degrees)
      // 90 degrees is straight down
      // 45 degrees is down-right, 135 degrees is down-left
      const angle = 45 + Math.random() * 90;

      return { x, y: 0, angle };
    }, []);

    // Create a new shooting star
    const createNewShootingStar = useCallback((): ShootingStar => {
      const { x, y, angle } = getRandomStartPoint();
      return {
        id: Date.now() + Math.random(),
        x,
        y,
        angle,
        scale: 1,
        speed: Math.random() * 5 + 8,
        distance: 0,
        trail: [],
      };
    }, [getRandomStartPoint]);

    // Initialize background stars
    const initBackgroundStars = useCallback((): void => {
      if (!canvasRef.current) return;

      const canvas = canvasRef.current;

      // Clear existing stars
      backgroundStarsRef.current = [];

      // Generate new stars
      const area = canvas.width * canvas.height;
      const numStars = Math.floor(area * starDensity);

      for (let i = 0; i < numStars; i++) {
        const shouldTwinkle = Math.random() < twinkleProbability;
        const gridX = Math.floor(Math.random() * (canvas.width / pixelSize)) * pixelSize;
        const gridY = Math.floor(Math.random() * (canvas.height / pixelSize)) * pixelSize;
        const colorIndex = Math.floor(Math.random() * STAR_COLORS.length);
        const baseOpacity = Math.random() * 0.5 + 0.5;

        backgroundStarsRef.current.push({
          x: gridX,
          y: gridY,
          color: STAR_COLORS[colorIndex]!,
          baseOpacity,
          currentOpacity: baseOpacity,
          twinkle: shouldTwinkle,
          twinkleSpeed: minTwinkleSpeed + Math.random() * (maxTwinkleSpeed - minTwinkleSpeed),
          twinkleDirection: -1, // -1 fading out, 1 fading in
          twinkleTimer: 0,
        });
      }
    }, []);

    // Regenerate a portion of background stars
    const regenerateBackgroundStars = useCallback((): void => {
      if (!canvasRef.current || backgroundStarsRef.current.length === 0) return;

      const canvas = canvasRef.current;
      const numToRegenerate = Math.max(
        1,
        Math.floor(backgroundStarsRef.current.length * percentToRegenerate),
      );

      for (let i = 0; i < numToRegenerate; i++) {
        const randomIndex = Math.floor(Math.random() * backgroundStarsRef.current.length);

        const shouldTwinkle = Math.random() < twinkleProbability;
        const gridX = Math.floor(Math.random() * (canvas.width / pixelSize)) * pixelSize;
        const gridY = Math.floor(Math.random() * (canvas.height / pixelSize)) * pixelSize;
        const colorIndex = Math.floor(Math.random() * STAR_COLORS.length);
        const baseOpacity = Math.random() * 0.5 + 0.5;

        backgroundStarsRef.current[randomIndex] = {
          x: gridX,
          y: gridY,
          color: STAR_COLORS[colorIndex]!,
          baseOpacity,
          currentOpacity: baseOpacity,
          twinkle: shouldTwinkle,
          twinkleSpeed: minTwinkleSpeed + Math.random() * (maxTwinkleSpeed - minTwinkleSpeed),
          twinkleDirection: -1,
          twinkleTimer: 0,
        };
      }
    }, []);

    // Draw one frame
    const drawFrame = useCallback((animateStars: boolean): void => {
      if (!canvasRef.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const boundW = boundsRef.current.width || canvas.width;
      const boundH = boundsRef.current.height || canvas.height;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw and update background stars
      backgroundStarsRef.current.forEach((star) => {
        ctx.fillStyle = star.color;
        ctx.globalAlpha = star.currentOpacity;
        ctx.fillRect(star.x, star.y, pixelSize, pixelSize);

        if (animateStars && star.twinkle) {
          star.twinkleTimer += 1 / targetFps;

          if (star.twinkleTimer >= star.twinkleSpeed) {
            star.twinkleTimer = 0;
            star.twinkleDirection *= -1;
          }

          const progress = star.twinkleTimer / star.twinkleSpeed;
          if (progress < 0.5) {
            star.currentOpacity =
              star.twinkleDirection < 0 ? star.baseOpacity : star.baseOpacity * 0.3;
          } else {
            star.currentOpacity =
              star.twinkleDirection < 0 ? star.baseOpacity * 0.3 : star.baseOpacity;
          }
        }
      });

      ctx.globalAlpha = 1.0;

      // 2. Update shooting stars
      if (animateStars && shootingStarsRef.current.length) {
        shootingStarsRef.current = shootingStarsRef.current
          .map((star) => {
            const newX = star.x + star.speed * Math.cos((star.angle * Math.PI) / 180);
            const newY = star.y + star.speed * Math.sin((star.angle * Math.PI) / 180);
            const newDistance = star.distance + star.speed;

            const newTrail = [...star.trail];
            if (newDistance % 8 < star.speed) {
              newTrail.push({
                x: star.x,
                y: star.y,
                opacity: 1.0,
              });
            }

            const updatedTrail = newTrail
              .map((point) => ({ ...point, opacity: point.opacity - 0.1 }))
              .filter((point) => point.opacity > 0);

            return {
              ...star,
              x: newX,
              y: newY,
              distance: newDistance,
              trail: updatedTrail,
            };
          })
          .filter(
            (star) =>
              star.x >= -30 &&
              star.x <= boundW + 30 &&
              star.y >= -30 &&
              star.y <= boundH + 30,
          );

        // 3. Draw shooting stars
        shootingStarsRef.current.forEach((star) => {
          star.trail.forEach((point) => {
            ctx.save();
            ctx.translate(point.x, point.y);
            ctx.rotate((star.angle * Math.PI) / 180);
            ctx.translate(-point.x, -point.y);

            ctx.fillStyle = `rgba(180, 242, 255, ${point.opacity})`;
            ctx.fillRect(point.x, point.y, shootingStarPixelSize, shootingStarPixelSize);

            ctx.restore();
          });

          const starWidth = 4;
          const starHeight = 2;

          ctx.save();
          ctx.translate(star.x, star.y);
          ctx.rotate((star.angle * Math.PI) / 180);
          ctx.translate(-star.x, -star.y);

          ctx.fillStyle = "#ffffff";
          ctx.globalAlpha = 1.0;

          for (let y = 0; y < starHeight; y++) {
            for (let x = 0; x < starWidth; x++) {
              if ((x === 0 && y === 1) || (x === 3 && y === 0)) continue;

              ctx.fillRect(
                star.x + x * shootingStarPixelSize,
                star.y + y * shootingStarPixelSize,
                shootingStarPixelSize,
                shootingStarPixelSize,
              );
            }
          }

          ctx.restore();
        });
      }
    }, []);

    // Main animation loop
    const animateCanvas = useCallback(
      (timestamp: number): void => {
        if (timestamp - lastRenderTimeRef.current < frameInterval) {
          animationFrameRef.current = requestAnimationFrame(animateCanvas);
          return;
        }

        lastRenderTimeRef.current = timestamp;
        drawFrame(true);
        animationFrameRef.current = requestAnimationFrame(animateCanvas);
      },
      [drawFrame, frameInterval],
    );

    // Initialize the component sized to its Hero container
    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const syncCanvasSize = () => {
        const parent = canvas.parentElement;
        const width = parent ? parent.clientWidth : window.innerWidth;
        const height = parent ? parent.clientHeight : window.innerHeight;
        boundsRef.current = { width, height };
        canvas.width = width;
        canvas.height = height;
        initBackgroundStars();
      };

      syncCanvasSize();

      if (prefersReduced) {
        drawFrame(false);
        const onResizeReduced = () => {
          syncCanvasSize();
          drawFrame(false);
        };
        window.addEventListener("resize", onResizeReduced);
        return () => window.removeEventListener("resize", onResizeReduced);
      }

      let visible = true;
      let shootingTimeout: ReturnType<typeof setTimeout> | null = null;
      let regenerationInterval: ReturnType<typeof setInterval> | null = null;

      const stopLoops = () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
          animationFrameRef.current = null;
        }
        if (shootingTimeout) {
          clearTimeout(shootingTimeout);
          shootingTimeout = null;
        }
        if (regenerationInterval) {
          clearInterval(regenerationInterval);
          regenerationInterval = null;
        }
      };

      const createShootingStar = (): void => {
        if (!visible || document.hidden) return;
        const newStar = createNewShootingStar();
        shootingStarsRef.current = [...shootingStarsRef.current, newStar];

        const randomDelay = Math.random() * 4000 + 2000;
        shootingTimeout = setTimeout(createShootingStar, randomDelay);
      };

      const startLoops = () => {
        if (!visible || document.hidden) return;
        if (!animationFrameRef.current) {
          animationFrameRef.current = requestAnimationFrame(animateCanvas);
        }
        if (!shootingTimeout) {
          createShootingStar();
        }
        if (!regenerationInterval) {
          regenerationInterval = setInterval(regenerateBackgroundStars, starRegenerationInterval);
        }
      };

      const io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible) startLoops();
          else stopLoops();
        },
        { rootMargin: "150px" },
      );
      io.observe(canvas);

      const onVisChange = () => {
        if (document.hidden) stopLoops();
        else startLoops();
      };
      document.addEventListener("visibilitychange", onVisChange);

      startLoops();
      window.addEventListener("resize", syncCanvasSize);

      return () => {
        io.disconnect();
        document.removeEventListener("visibilitychange", onVisChange);
        stopLoops();
        window.removeEventListener("resize", syncCanvasSize);
      };
    }, [
      animateCanvas,
      createNewShootingStar,
      drawFrame,
      initBackgroundStars,
      regenerateBackgroundStars,
    ]);

    return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
  },
  () => true,
);

BackgroundPixelStars.displayName = "BackgroundPixelStars";

export default BackgroundPixelStars;
