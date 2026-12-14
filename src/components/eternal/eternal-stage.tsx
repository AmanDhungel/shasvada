"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Still render shown until the 3D sculpture is ready (and if WebGL is unavailable). */
  poster: string;
  mobile?: boolean;
  label: string;
  className?: string;
  style?: React.CSSProperties;
};

/** The Eternal Form in 3D. three.js loads lazily so it never blocks the first paint. */
export function EternalStage({ poster, mobile = false, label, className, style }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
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
    <div className={className} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative poster swapped for WebGL */}
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        decoding="async"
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
      <div ref={stage} role="img" aria-label={label} style={{ position: "absolute", inset: 0 }} />
    </div>
  );
}
