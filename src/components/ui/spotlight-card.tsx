"use client";

import React, { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export interface GlowCardProps {
  children?: ReactNode;
  className?: string;
  glowColor?: "blue" | "purple" | "green" | "red" | "orange" | "yellow";
  size?: "sm" | "md" | "lg";
  width?: string | number;
  height?: string | number;
  customSize?: boolean; // When true, ignores size prop and uses width/height or className
}

const glowColorMap = {
  blue: { base: 220, spread: 200 },
  purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 },
  red: { base: 0, spread: 200 },
  orange: { base: 30, spread: 200 },
  yellow: { base: 42, spread: 0 },
};

const sizeMap = {
  sm: "w-48 h-64",
  md: "w-64 h-80",
  lg: "w-80 h-96",
};

const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = "",
  glowColor = "blue",
  size = "md",
  width,
  height,
  customSize = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    let visible = false;
    let raf = 0;
    let lastX = 0;
    let lastY = 0;

    const flush = () => {
      raf = 0;
      if (!visible || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const lx = lastX - rect.left;
      const ly = lastY - rect.top;
      cardRef.current.style.setProperty("--x", lx.toFixed(1));
      cardRef.current.style.setProperty("--xp", (lastX / window.innerWidth).toFixed(2));
      cardRef.current.style.setProperty("--y", ly.toFixed(1));
      cardRef.current.style.setProperty("--yp", (lastY / window.innerHeight).toFixed(2));
    };

    const syncPointer = (e: PointerEvent) => {
      if (!visible) return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!raf) raf = requestAnimationFrame(flush);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "200px" },
    );
    io.observe(el);

    document.addEventListener("pointermove", syncPointer, { passive: true });
    return () => {
      io.disconnect();
      document.removeEventListener("pointermove", syncPointer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const { base, spread } = glowColorMap[glowColor];

  const getSizeClasses = () => {
    if (customSize) {
      return "";
    }
    return sizeMap[size];
  };

  const getInlineStyles = (): CSSProperties => {
    const baseStyles: CSSProperties & Record<string, string | number> = {
      "--base": base,
      "--spread": spread,
      "--radius": customSize ? "24" : "14",
      "--border": customSize ? "1" : "3",
      "--backdrop": customSize ? "rgba(10, 10, 12, 0.88)" : "hsl(0 0% 60% / 0.12)",
      "--backup-border": customSize ? "rgba(255, 255, 255, 0.08)" : "var(--backdrop)",
      "--size": customSize ? "240" : "200",
      "--outer": customSize ? "0.5" : "1",
      ...(customSize
        ? {
            "--saturation": "68",
            "--lightness": "72",
            "--bg-spot-opacity": "0.08",
            "--border-spot-opacity": "0.62",
            "--border-light-opacity": "0.32",
            "--border-brightness": "1.25",
          }
        : {}),
      "--border-size": "calc(var(--border, 2) * 1px)",
      "--spotlight-size": "calc(var(--size, 150) * 1px)",
      "--hue": "calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))",
      backgroundImage: `radial-gradient(
        var(--spotlight-size) var(--spotlight-size) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(var(--hue, 210) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 70) * 1%) / var(--bg-spot-opacity, 0.1)), transparent
      )`,
      backgroundColor: "var(--backdrop, transparent)",
      backgroundSize: "calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))",
      backgroundPosition: "50% 50%",
      border: "var(--border-size) solid var(--backup-border)",
      position: "relative",
      contain: "layout style",
      touchAction: "pan-y",
    };

    if (width !== undefined) {
      baseStyles.width = typeof width === "number" ? `${width}px` : width;
    }
    if (height !== undefined) {
      baseStyles.height = typeof height === "number" ? `${height}px` : height;
    }

    return baseStyles;
  };

  return (
    <div
      ref={cardRef}
      data-glow
      style={getInlineStyles()}
      className={`
        ${getSizeClasses()}
        ${!customSize ? "aspect-[3/4] grid grid-rows-[1fr_auto] gap-4 rounded-2xl p-4" : ""}
        relative
        shadow-[0_1rem_2rem_-1rem_black]
        backdrop-blur-[5px]
        ${className}
      `}
    >
      <div ref={innerRef} data-glow />
      {children}
    </div>
  );
};

export { GlowCard };
export default GlowCard;
