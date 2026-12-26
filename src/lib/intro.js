import { useSyncExternalStore } from "react";

// First-load intro state, shared by the loader, the swarm rebuild and anything
// that has to hold still until they are finished (videos, typewriters, entrances).

const hasWindow = typeof window !== "undefined";

export const prefersReducedMotion = () =>
  hasWindow && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The swarm only plays on a fresh load of the home page.
const swarm = hasWindow && window.location.pathname === "/" && !prefersReducedMotion();

let done = false;
const listeners = new Set();

if (swarm) {
  // The rebuild snapshots the top of the page, so a reload must not restore an old scroll offset.
  try {
    window.history.scrollRestoration = "manual";
  } catch {
    // ignore
  }
}

export const intro = {
  swarm,
  isDone: () => done,
  finish() {
    if (done) return;
    done = true;
    delete document.documentElement.dataset.intro;
    try {
      window.history.scrollRestoration = "auto";
    } catch {
      // ignore
    }
    listeners.forEach((fn) => fn());
  },
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};

export function useIntroDone() {
  return useSyncExternalStore(intro.subscribe, intro.isDone);
}
