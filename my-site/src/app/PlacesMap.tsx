"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { listedPlaces, type ListedPageId, type PageId } from "./world/data";
import "./places-map.css";

// Label anchors as percentages of the drawing. The two California pins are
// close together, so their labels go above and below.
const spots: Record<ListedPageId, { x: number; y: number }> = {
  projects: { x: 15.5, y: 39 },
  about: { x: 17, y: 47 },
  career: { x: 28, y: 37 },
  logbook: { x: 54, y: 31 },
  vibes: { x: 84, y: 46 },
};

export function MapDrawing() {
  return (
    <svg viewBox="0 0 640 340" preserveAspectRatio="none" aria-hidden="true">
      <g
        fill="#cfdf9e"
        stroke="#2e4053"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M34 72 70 50l52-10 45 7 24-14 38 14-12 25 22 14-17 26-20 6-8 26-16 13-2 19-17-13-20 9 7 23 19 7-4 11-24-10-22-33-20-41-31-28-41 7Z" />
        <path d="m186 210 30-6 34 20 21 18-15 34-22 14-12 34-12-6-5-41-22-33Z" />
        <path d="m246 28 29-9 20 10-13 23-19 8Z" />
        <path d="m318 104 5-20 20-7 7-26 24-14 27 17 48-19 64-3 88 17 21 14-29 14-4 25-22-10-13 21 6 23-26 17-17 34-15-22-19 3-13 30-20-34-27-7-16 16-20-24-22 1-10 15-24-16-10 11-18-9Z" />
        <path d="m312 160 38-10 42 12 17 30 18 9-24 33-6 34-21 25-15-7-10-49-34-19-12-31Z" />
        <path d="m516 246 27-14 30 8 14 26-25 22-44-10Z" />
        <path
          fill="#f4fafc"
          d="m96 332 40-9 46 3 26-3 12 1 62 1 58-10 70 3 64-6 72 7 32 12-38 7-190 1-186-1Z"
        />
      </g>
      <path
        d="M108 170C190 250 260 60 340 108s110 120 198 46"
        fill="none"
        stroke="#bd653e"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="3 13"
      />
      {listedPlaces.map(({ id }) => (
        <path
          key={id}
          d={`m${spots[id].x * 6.4 - 8} ${spots[id].y * 3.4 - 8} 16 16m0-16-16 16`}
          stroke="#2e4053"
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

export default function PlacesMap({
  onVisit,
  onClose,
}: {
  onVisit: (id: PageId) => void;
  onClose: () => void;
}) {
  const map = useRef<HTMLElement>(null);
  useEffect(() => {
    map.current?.querySelector("button")?.focus({ preventScroll: true });
    const dismiss = (event: PointerEvent) => {
      if (
        event.target instanceof Element &&
        !map.current?.contains(event.target) &&
        !event.target.closest("[data-map-toggle]")
      )
        onClose();
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [onClose]);
  return (
    <nav
      ref={map}
      id="places-map"
      className="places-map"
      aria-label="Map of places"
    >
      <MapDrawing />
      <ul>
        {listedPlaces.map((place) => (
          <li
            key={place.id}
            className={`map-place map-place-${place.id}`}
            style={{
              left: `${spots[place.id].x}%`,
              top: `${spots[place.id].y}%`,
            }}
          >
            <button onClick={() => onVisit(place.id)}>
              <span className="map-page">{place.title.toLowerCase()}</span>{" "}
              <span className="map-city">{place.city}</span>
            </button>
          </li>
        ))}
      </ul>
      <Link className="map-simple" href="/simple" prefetch={false}>
        or read the simple version
      </Link>
    </nav>
  );
}
