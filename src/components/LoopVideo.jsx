import React, { useEffect, useRef } from "react";
import { useIntroDone } from "../lib/intro";

// Muted looping video that only plays while it is on screen and the tab is visible.
// `eager` marks above-the-fold clips: they preload fully and the first-load intro waits for them.
export default function LoopVideo({ src, className, style, eager = false }) {
  const videoRef = useRef(null);
  const introDone = useIntroDone();

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    // Until the intro is over the swarm rebuild owns playback.
    if (!introDone) return;

    if (!("IntersectionObserver" in window)) {
      vid.play().catch(() => {});
      return;
    }

    let onScreen = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          onScreen = entry.isIntersecting;
          if (onScreen && !document.hidden) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      { threshold: 0.05, rootMargin: "150px 0px" }
    );
    observer.observe(vid);

    const onVisibility = () => {
      if (document.hidden) {
        vid.pause();
      } else if (onScreen) {
        vid.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [src, introDone]);

  return (
    <video
      ref={videoRef}
      src={src}
      className={className}
      style={style}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "metadata"}
      disablePictureInPicture
      disableRemotePlayback
      {...(eager ? { "data-intro-wait": "" } : {})}
    />
  );
}
