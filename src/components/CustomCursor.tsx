"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [hiddenByLens, setHiddenByLens] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 450, damping: 32, mass: 0.35 });
  const smoothY = useSpring(cursorY, { stiffness: 450, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    const desktopWidth = window.matchMedia("(min-width: 1024px)");

    const updateAvailability = () => {
      setEnabled(finePointer.matches && desktopWidth.matches);
    };
    updateAvailability();
    finePointer.addEventListener("change", updateAvailability);
    desktopWidth.addEventListener("change", updateAvailability);

    return () => {
      finePointer.removeEventListener("change", updateAvailability);
      desktopWidth.removeEventListener("change", updateAvailability);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      const inLens = Boolean(target.closest("[data-cursor-lens='true']"));
      setHiddenByLens(inLens);

      const isInteractive = Boolean(
        target.closest("a, button, input, textarea, [data-cursor-interactive='true']")
      );
      setInteractive(isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden lg:block"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      animate={{
        opacity: visible && !hiddenByLens ? 1 : 0,
        scale: interactive ? 1.55 : 1,
      }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    >
      <div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-200"
        style={{
          width: interactive ? 34 : 22,
          height: interactive ? 34 : 22,
          borderColor: interactive ? "var(--accent-mid)" : "var(--border-strong)",
          backgroundColor: interactive ? "var(--accent-glow)" : "transparent",
        }}
      />
    </motion.div>
  );
}
