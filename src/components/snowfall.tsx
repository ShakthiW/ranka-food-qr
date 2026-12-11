"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

const flakes = Array.from({ length: 28 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  delay: `${-((index * 13) % 24)}s`,
  duration: `${18 + ((index * 7) % 15)}s`,
  size: `${8 + ((index * 5) % 10)}px`,
  drift: `${((index * 19) % 120) - 60}px`,
  opacity: 0.3 + ((index * 11) % 6) / 10,
}));

export default function Snowfall() {
  const [isDecember, setIsDecember] = useState(false);

  useEffect(() => {
    setIsDecember(new Date().getMonth() === 11);
  }, []);

  if (!isDecember) return null;

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake, index) => (
        <span
          className="snowfall__flake"
          key={index}
          style={
            {
              "--snow-left": flake.left,
              "--snow-delay": flake.delay,
              "--snow-duration": flake.duration,
              "--snow-size": flake.size,
              "--snow-drift": flake.drift,
              "--snow-opacity": flake.opacity,
            } as CSSProperties
          }
        >
          ❄
        </span>
      ))}
    </div>
  );
}
