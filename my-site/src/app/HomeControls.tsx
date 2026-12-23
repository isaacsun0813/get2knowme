"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapDrawing } from "./PlacesMap";
import type { FlightInput } from "./world/data";

const KEYS: { label: string; does: string; input: keyof FlightInput }[] = [
  { label: "W", does: "go", input: "forward" },
  { label: "A", does: "left", input: "left" },
  { label: "S", does: "slow", input: "brake" },
  { label: "D", does: "right", input: "right" },
];

// The keys drop in when the globe appears, press themselves once around, and
// stay put during the flight, going down with the real keys.
export function FlightKeys({ held }: { held: FlightInput }) {
  return (
    <div className="flight-keys">
      <p className="sr-only">
        Press W to go, A and D to steer, and S to slow down.
      </p>
      <div aria-hidden="true">
        {KEYS.map((key) => (
          <span
            key={key.label}
            className={`flight-key flight-key-${key.label.toLowerCase()}`}
            data-held={held[key.input] || undefined}
          >
            {key.label}
            <small>{key.does}</small>
          </span>
        ))}
      </div>
    </div>
  );
}

const NUDGE_DELAY = 6000;
const NUDGE_KEY = "simple-version-offered";

// The map lives in the bottom right corner. Once per visit it offers the plain
// version of the site to someone who would rather read.
export function MapCorner({
  open,
  quiet,
  disabled,
  onToggle,
}: {
  open: boolean;
  quiet: boolean;
  disabled: boolean;
  onToggle: () => void;
}) {
  const [nudge, setNudge] = useState(false);
  useEffect(() => {
    if (quiet || disabled || sessionStorage.getItem(NUDGE_KEY)) return;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem(NUDGE_KEY, "yes");
      setNudge(true);
    }, NUDGE_DELAY);
    return () => window.clearTimeout(timer);
  }, [quiet, disabled]);
  return (
    <div className="map-corner">
      {nudge && !open && !quiet && (
        <div className="simple-nudge" role="status">
          <p>hey! just want to read?</p>
          <Link href="/simple" prefetch={false}>
            See the simple version
          </Link>
          <button aria-label="No thanks" onClick={() => setNudge(false)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 4 16 16M16 3 4 17" />
            </svg>
          </button>
        </div>
      )}
      <button
        className="map-toggle"
        data-map-toggle
        aria-label="Open the map"
        aria-expanded={open}
        aria-controls="places-map"
        aria-keyshortcuts="M"
        onClick={onToggle}
        disabled={disabled}
      >
        <MapDrawing />
        <span aria-hidden="true">map</span>
      </button>
    </div>
  );
}
