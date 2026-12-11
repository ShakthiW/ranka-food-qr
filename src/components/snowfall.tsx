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

const sparkles = Array.from({ length: 22 }, (_, index) => ({
  left: `${(index * 43 + 7) % 100}%`,
  delay: `${-((index * 11) % 12)}s`,
  duration: `${9 + ((index * 5) % 9)}s`,
  size: `${8 + ((index * 3) % 9)}px`,
  drift: `${((index * 17) % 80) - 40}px`,
  opacity: 0.35 + ((index * 7) % 5) / 10,
}));

export default function SeasonalEffects() {
  const [month, setMonth] = useState<number | null>(null);

  useEffect(() => {
    const previewSeason =
      process.env.NODE_ENV === "development"
        ? new URLSearchParams(window.location.search).get("season")
        : null;
    const currentMonth =
      previewSeason === "new-year"
        ? 0
        : previewSeason === "christmas"
          ? 11
          : new Date().getMonth();
    setMonth(currentMonth);
    document.body.classList.toggle("new-year-season", currentMonth === 0);

    return () => document.body.classList.remove("new-year-season");
  }, []);

  if (month === null) return null;

  return (
    <>
      {month === 11 && (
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
      )}
      {month === 0 && (
        <>
          <div className="new-year-sparkles" aria-hidden="true">
            {sparkles.map((sparkle, index) => (
              <span
                className="new-year-sparkles__star"
                key={index}
                style={
                  {
                    "--snow-left": sparkle.left,
                    "--snow-delay": sparkle.delay,
                    "--snow-duration": sparkle.duration,
                    "--snow-size": sparkle.size,
                    "--snow-drift": sparkle.drift,
                    "--snow-opacity": sparkle.opacity,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        </>
      )}
    </>
  );
}
