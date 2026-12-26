import React, { useCallback, useEffect, useRef, useState } from "react";
import { intro } from "../lib/intro";

/**
 * First-load sequence. The loader itself is plain markup in index.html so it is on
 * screen before any JavaScript runs; this component drives it and hands over to the swarm.
 *
 *   loading  fonts + above-the-fold media (+ the swarm chunk on the home page), capped by LOAD_CAP_MS
 *   swarm    home page only: cursors rebuild the page, the loader fades once their overlay is up
 *   done     intro.finish() releases videos, typewriters and entrance animations
 *
 * Every step has a timeout, so a slow asset or a failed rebuild can only delay the page, never block it.
 */

const FONTS = ["400 14px 'IBM Plex Mono'", "500 14px 'IBM Plex Mono'", "400 30px 'Instrument Serif'"];
const ASSET_TIMEOUT_MS = 3000;
const LOAD_CAP_MS = 6000;
const MIN_LOADER_MS = 450;
const SWARM_READY_TIMEOUT_MS = 2500;
const SWARM_TARGET = "[data-swarm-target]";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));
const withTimeout = (promise, ms) => Promise.race([promise.catch(() => {}), sleep(ms)]);

function mediaReady(el) {
  return new Promise((resolve) => {
    if (el.localName === "video") {
      if (el.readyState >= 2) return resolve();
      const done = () => resolve();
      el.addEventListener("loadeddata", done, { once: true });
      el.addEventListener("error", done, { once: true });
      // Browsers that refuse to preload (data saver, iOS) fire `suspend` instead of loading a frame.
      el.addEventListener("suspend", done, { once: true });
    } else {
      if (el.complete) return resolve();
      el.addEventListener("load", () => resolve(), { once: true });
      el.addEventListener("error", () => resolve(), { once: true });
    }
  });
}

export default function Intro() {
  const [Swarm, setSwarm] = useState(null);
  const loaderRef = useRef(null);
  const readyTimer = useRef(null);

  const hideLoader = useCallback(() => {
    const el = loaderRef.current;
    if (!el) return;
    loaderRef.current = null;
    el.classList.add("is-leaving");
    setTimeout(() => el.remove(), 350);
  }, []);

  const finish = useCallback(() => {
    clearTimeout(readyTimer.current);
    hideLoader();
    intro.finish();
    setSwarm(null);
  }, [hideLoader]);

  useEffect(() => {
    if (intro.isDone()) return;
    let cancelled = false;
    let raf = null;

    const el = document.getElementById("intro-loader");
    loaderRef.current = el;
    const countEl = el && el.querySelector(".intro-count");

    let total = 0;
    let settled = 0;
    let target = 0;
    let shown = 0;
    const track = (promise) => {
      total++;
      const tracked = withTimeout(promise, ASSET_TIMEOUT_MS).then(() => {
        settled++;
        target = Math.max(target, Math.round((settled / total) * 100));
      });
      return tracked;
    };
    const paint = () => {
      shown += (target - shown) * 0.2;
      if (target - shown < 0.5) shown = target;
      if (countEl) countEl.textContent = `${Math.round(shown)}%`;
      raf = requestAnimationFrame(paint);
    };
    raf = requestAnimationFrame(paint);

    const load = async () => {
      const started = performance.now();
      let swarmModule = null;
      const pending = [];

      if (document.fonts && document.fonts.load) {
        for (const font of FONTS) pending.push(track(document.fonts.load(font)));
      }
      if (intro.swarm) {
        pending.push(
          track(
            import("./SwarmRebuildLoader").then((mod) => {
              swarmModule = mod;
            })
          )
        );
      }
      // Two frames so the route has rendered and its media elements exist.
      await nextFrame();
      await nextFrame();
      for (const media of document.querySelectorAll("[data-intro-wait]")) pending.push(track(mediaReady(media)));

      await Promise.race([Promise.all(pending), sleep(LOAD_CAP_MS)]);
      await sleep(Math.max(0, MIN_LOADER_MS - (performance.now() - started)));
      if (cancelled) return;

      target = 100;
      await sleep(180);
      if (cancelled) return;

      if (swarmModule && !document.hidden) {
        setSwarm(() => swarmModule.default);
        // If the overlay never comes up, show the page instead of a stuck loader.
        readyTimer.current = setTimeout(finish, SWARM_READY_TIMEOUT_MS);
      } else {
        finish();
      }
    };

    load().catch(finish);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(readyTimer.current);
    };
  }, [finish]);

  const handleReady = useCallback(() => {
    clearTimeout(readyTimer.current);
    hideLoader();
  }, [hideLoader]);

  if (!Swarm) return null;
  return <Swarm targetSelector={SWARM_TARGET} onReady={handleReady} onComplete={finish} />;
}
