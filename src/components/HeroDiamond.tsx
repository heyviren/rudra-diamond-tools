"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Draggable 3D diamond in the home hero. The code loads after the page is idle, so it
 * never delays the first paint; without WebGL the simple drawn gem stays in place.
 */
export function HeroDiamond() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let stop: (() => void) | null = null;
    let gone = false;
    const start = () =>
      import("@/lib/diamond").then(({ startDiamond }) => {
        if (!gone && ref.current) stop = startDiamond(ref.current, () => setLive(true), () => setLive(false));
      });
    const timer = window.setTimeout(start, 350);
    return () => {
      gone = true;
      window.clearTimeout(timer);
      stop?.();
    };
  }, []);

  return (
    <div className={`hero-diamond${live ? " is-live" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 120 100">
        <defs>
          <linearGradient id="gem-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".5" stopColor="#ff7cc4" />
            <stop offset="1" stopColor="#6d7bff" />
          </linearGradient>
        </defs>
        <path d="M30 5h60l25 28-55 62L5 33z" fill="url(#gem-g)" opacity=".9" />
        <path d="M5 33h110M30 5l15 28 15 62 15-62 15-28M45 33 60 5l15 28" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
      </svg>
      <canvas ref={ref} />
    </div>
  );
}
