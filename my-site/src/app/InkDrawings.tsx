import type { CSSProperties } from "react";

// "take flight" written with the same pen as the globe in the corner, one path
// per stroke in writing order so it can be drawn on. Ends in the arrow.
const WRITING: [x: number, y: number, d: string][] = [
  [0, 0, "M15 30C12 54 9 80 15 95 20 103 30 101 36 93"],
  [0, 0, "M0 54C12 52 24 51 36 52"],
  [42, 0, "M32 64C22 54 5 60 4 80 3 99 22 104 30 84L33 63C31 80 31 95 41 99"],
  [92, 0, "M6 18C3 46 4 74 5 101"],
  [92, 0, "M35 58C26 69 15 76 6 79 17 83 27 93 39 100"],
  [138, 0, "M5 82C18 84 34 77 32 67 29 55 8 58 5 79 2 100 23 104 38 92"],
  [30, 112, "M38 27C30 13 15 18 15 42 15 64 14 84 12 103"],
  [30, 112, "M0 62C12 58 24 57 35 58"],
  [76, 112, "M7 16C3 46 4 76 8 101"],
  [102, 112, "M6 62C5 76 5 90 9 101"],
  [102, 112, "M6 42 8 44"],
  [
    126,
    112,
    "M32 65C21 54 4 62 4 81 5 99 23 99 31 80L33 62C33 88 36 112 29 127 21 141 5 137 3 123",
  ],
  [174, 112, "M7 15C4 46 4 76 5 101 7 79 16 62 26 63 39 65 32 88 37 101"],
  [222, 112, "M15 32C12 56 9 80 15 95 20 103 30 101 36 93"],
  [222, 112, "M0 56C12 53 26 52 38 53"],
  [266, 146, "M0 58C22 66 50 54 38 40 28 30 14 44 28 54 48 64 74 42 80 10"],
  [266, 146, "M62 22 81 8 88 30"],
];
export function TakeFlightDrawing() {
  return (
    <svg viewBox="-4 8 364 250" fill="none" aria-hidden="true">
      <g
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {WRITING.map(([x, y, d], index) => (
          <path
            key={index}
            d={d}
            pathLength={1}
            transform={`translate(${x} ${y})`}
            style={{ "--i": index } as CSSProperties}
          />
        ))}
      </g>
    </svg>
  );
}

export function GlobeDrawing({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M40 6C18 5 7 21 7 40c0 20 14 34 33 34 21 0 34-15 34-34C74 19 59 7 40 6Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="m22 12 5 12-8 8 8 9 12-3 4 12-4 17M58 13 46 27l11 7 12-2M8 45l12 5-2 13"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M2 19C-2 1 38-1 66 16s27 31 9 30"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />
    </svg>
  );
}

export function GliderDrawing({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 100"
      fill="none"
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M25 36C45 2 113 1 149 29L146 38C111 17 62 16 28 44Z" />
        <path d="M48 18 47 32M70 11 69 25M94 10 94 25M118 16 117 29" />
        <path d="m29 44 55 32 62-38M48 32l36 44 10-51M117 29 84 76" />
        <path d="M86 77c-7 1-11 7-8 11l13 1 5-10M91 74c5-3 6-8 2-9-5-1-6 3-4 6M78 88l-11 6 18-1" />
        <path
          d="M5 63c15-7 21 2 32-1M11 77c16-6 25 1 34-3M123 66c17 0 15 12 32 10"
          strokeDasharray="3 5"
        />
      </g>
    </svg>
  );
}

export function PaperPlaneDrawing({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 110"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m67 43 91-30-34 65-20-25-26 13 4-21 76-32-54 40-2 24-12-15"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 94c34 3 65-13 50-28-10-11-31-3-19 10 10 9 23 3 36-3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeDasharray="4 7"
      />
    </svg>
  );
}

export function EarthSketch({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 160 150"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M71 12c-39-3-61 30-57 64 1 38 39 65 74 58 43-4 60-39 49-77-9-28-32-43-66-45Z"
        fill="#438cdd"
        stroke="#292e32"
        strokeWidth="2"
      />
      <path
        d="m42 23 18 10-6 19-19 7 9 19-11 7-14-18 7-25ZM88 16l12 11-7 17-16-4-3-15ZM94 66l28-7 12 19-10 23-22-8-7-13ZM56 86l17 7 11 19-7 17-18-11-9-21Z"
        fill="#398652"
      />
      <path
        d="M4 109c-17 26 52 36 102 13 45-21 58-43 34-42"
        stroke="#8650a0"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="5 6"
      />
    </svg>
  );
}
