"use client";

import { useSyncExternalStore } from "react";

let mq: MediaQueryList | null = null;
const listeners = new Set<() => void>();

function getMediaQuery(): MediaQueryList | null {
  if (typeof window === "undefined") return null;
  if (!mq) {
    mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", () => {
      listeners.forEach((cb) => cb());
    });
  }
  return mq;
}

function subscribe(cb: () => void) {
  getMediaQuery();
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot() {
  return getMediaQuery()?.matches ?? false;
}

function getServerSnapshot() {
  return false;
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
