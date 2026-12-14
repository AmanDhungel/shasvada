"use client";

import { useEffect, useRef, useState } from "react";

const MOBILE = "(max-width: 760px)";

type Props = {
  /** Still render shown until the 3D sculpture is ready (and if WebGL is unavailable). */
  poster: string;
  /** Optional still for phones. */
  posterMobile?: string;
  label: string;
  className?: string;
};

/**
 * The Eternal Form in 3D. three.js loads lazily so it never blocks the first
 * paint; phones get the lighter mesh and a lower pixel ratio.
 */
export function EternalStage({ poster, posterMobile, label, className }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [mobile, setMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE);
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el || mobile === null) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    setReady(false);
    import("./sculpture")
      .then(({ mountSculpture }) => {
        if (cancelled) return;
        cleanup = mountSculpture(el, { mobile, onReady: () => setReady(true) });
      })
      .catch(() => {
        // Keep the poster if the module can't load.
      });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [mobile]);

  return (
    <div className={className}>
      <picture>
        {posterMobile ? <source media={MOBILE} srcSet={posterMobile} /> : null}
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
            opacity: ready ? 0 : 1,
            transition: "opacity 1.2s ease",
          }}
        />
      </picture>
      <div ref={stage} role="img" aria-label={label} style={{ position: "absolute", inset: 0 }} />
    </div>
  );
}
