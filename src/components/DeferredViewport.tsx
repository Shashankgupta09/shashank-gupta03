"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Delays mounting decorative client-only subtrees until the host container
 * approaches the viewport so initial hydration and chunk loading stay lean.
 */
export function DeferredViewport({
  children,
  rootMargin = "500px",
  className = "pointer-events-none absolute inset-0",
}: {
  children: React.ReactNode;
  rootMargin?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setMounted(true));
      return () => cancelAnimationFrame(id);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mounted, rootMargin]);

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {mounted ? children : null}
    </div>
  );
}
