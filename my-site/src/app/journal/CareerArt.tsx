import { BLUE, GREEN, INK, PURPLE, YELLOW } from "./marker-colors";

// The symbol from Foxglove's logo.
const FOXGLOVE_MARK =
  "M224.9153,75.9572l-39.0881-22.5716c-1.0294-.5944-2.2977-.5945-3.3272-.0001l-48.0015,27.7136V25.6782c0-1.1886-.6341-2.2868-1.6634-2.8812L93.7436.2254c-1.109-.6403-2.4953.16-2.4953,1.4406l-.0002,79.4332-47.9968-27.711c-1.0293-.5943-2.2975-.5943-3.3269,0L.8319,75.9571c-1.109.6403-1.109,2.241,0,2.8812l68.791,39.7166L.8317,158.2717c-1.109.6403-1.109,2.2409,0,2.8812l39.0898,22.5704c1.0294.5944,2.2977.5944,3.3271,0l47.9995-27.7124v55.4286c0,1.1887.6342,2.2871,1.6638,2.8814l39.0916,22.5643c1.109.6401,2.4951-.1602,2.4951-1.4407v-79.4336l47.9991,27.7124c1.0294.5943,2.2977.5943,3.327,0l39.0902-22.5703c1.1089-.6403,1.1089-2.2409,0-2.8812l-68.7911-39.7167,68.7915-39.7167c1.1089-.6402,1.109-2.2408.0001-2.8812ZM134.4985,131.0403l-21.6252,12.4853-21.6252-12.4853v-24.9705l21.6252-12.4853,21.6252,12.4853v24.9705Z";

// The symbol from Meta's logo.
const META_MARK =
  "M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z";

// One landmark per stop, 160 by 140, standing on its own patch of ground.
export function StopDrawing({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 160 140" fill="none" aria-hidden="true">
      <g strokeLinecap="round" strokeLinejoin="round">
        {id !== "next" && (
          <path
            d="M10 118C22 98 52 104 80 100S142 100 152 118 122 136 80 134 4 136 10 118Z"
            fill={GREEN}
            stroke={INK}
            strokeWidth="3.1"
          />
        )}
        {id === "northwestern" && (
          <>
            <path
              d="M36 114 34 14 60 12 104 72 102 14 128 12 130 114 104 116 60 56 62 114Z"
              fill={PURPLE}
              transform="translate(-4 4)"
            />
            <path
              d="M36 114 34 14 60 12 104 72 102 14 128 12 130 114 104 116 60 56 62 114Z"
              stroke={INK}
              strokeWidth="3.6"
            />
            <path d="M136 40v-26l16-4v24" stroke={INK} strokeWidth="2.6" />
            <ellipse cx="131" cy="41" rx="6" ry="5" fill={INK} />
            <ellipse cx="147" cy="35" rx="6" ry="5" fill={INK} />
          </>
        )}
        {id === "meta" && (
          <path
            d={META_MARK}
            fill="#0081fb"
            stroke={INK}
            strokeWidth="1.15"
            paintOrder="stroke"
            transform="translate(17 -2) scale(5.25)"
          />
        )}
        {id === "transition" && (
          <>
            <path
              d="M50 116 56 50M116 114 112 66"
              stroke={INK}
              strokeWidth="4.2"
            />
            <path
              d="M56 48C50 30 54 14 62 6 68 20 66 36 56 48ZM56 48C72 46 88 54 94 64 78 66 64 60 56 48ZM56 48C44 60 28 64 16 60 24 48 40 42 56 48Z"
              fill="#faf9ef"
              stroke={INK}
              strokeWidth="3.1"
            />
            <path
              d="M112 64C108 50 112 40 118 34 122 46 120 56 112 64ZM112 64C124 62 136 68 142 76 128 78 118 74 112 64ZM112 64C104 74 92 76 86 72 92 64 102 60 112 64Z"
              fill={YELLOW}
              stroke={INK}
              strokeWidth="2.6"
            />
          </>
        )}
        {id === "license" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M14 26 142 18 148 104 20 112Z"
              fill="#fffefa"
              stroke={INK}
              strokeWidth="3.6"
            />
            <path
              d="M28 60C32 38 48 32 60 34S80 44 82 58C74 52 66 54 60 58 52 52 40 52 28 60Z"
              fill={BLUE}
              stroke={INK}
              strokeWidth="2.8"
            />
            <path
              d="M29 60 57 84 60 58M81 58 57 84M96 42 128 40M97 56 122 54M34 98 78 95"
              stroke={INK}
              strokeWidth="2.6"
            />
            <path
              d="M106 88 100 112 113 104 124 111 121 86Z"
              fill={YELLOW}
              stroke={INK}
              strokeWidth="2.6"
            />
            <circle
              cx="113"
              cy="82"
              r="12"
              fill={YELLOW}
              stroke={INK}
              strokeWidth="2.8"
            />
          </g>
        )}
        {id === "next" && (
          <g stroke="#5c6b74" strokeWidth="2.1" strokeDasharray="7 9">
            <path d="M10 118C22 98 52 104 80 100S142 100 152 118 122 136 80 134 4 136 10 118Z" />
            <path d="M80 100C80 76 82 62 78 44M78 62C50 64 40 46 40 30 64 28 78 42 78 62ZM80 50C84 26 104 16 124 18 122 40 104 54 80 50Z" />
          </g>
        )}
      </g>
      {id === "foxglove" && (
        <path
          d={FOXGLOVE_MARK}
          fill="#664fff"
          stroke={INK}
          strokeWidth="13"
          strokeLinejoin="round"
          paintOrder="stroke"
          transform="translate(26 2) scale(.47)"
        />
      )}
    </svg>
  );
}

const TRAIL = {
  stroke: INK,
  strokeWidth: 6,
  strokeLinecap: "round" as const,
  strokeDasharray: "2 22",
};

// Scenery and the trail between stops. The points match --x/--y and --mx/--my
// in career.css.
export function MapWide() {
  return (
    <svg
      className="career-land career-land-wide"
      viewBox="0 0 1100 480"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M22 96 180 40 420 66 640 22 900 58 1074 40 1084 250 1060 440 820 462 560 446 300 468 40 440 14 270Z"
        fill="#deebf4"
      />
      <path
        d="M40 190C150 60 330 90 420 170S610 60 770 90 1040 100 1050 230 1000 440 830 436 640 428 510 432 260 460 130 420-10 300 40 190Z"
        fill="#ebf0c8"
        stroke={INK}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path
        d="M264 128 300 74 322 98 346 58 388 136Z"
        fill={PURPLE}
        stroke={INK}
        strokeWidth="3.1"
        strokeLinejoin="round"
      />
      <path
        d="M334 78 346 58 360 84 348 80Z"
        fill="#faf9ef"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M920 370C940 358 960 382 980 370M940 396C960 384 980 408 1000 396M206 420C226 408 246 432 266 420"
        stroke={BLUE}
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      <path
        {...TRAIL}
        d="M121 278C170 370 230 380 286 336S390 180 462 202 540 380 616 355 700 226 792 240 900 330 957 298"
      />
    </svg>
  );
}

export function MapTall() {
  return (
    <svg
      className="career-land career-land-tall"
      viewBox="0 0 360 770"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M26 40C120-6 230 10 300 60 340 100 344 250 336 350S340 560 270 600 70 610 28 540 40 420 24 310-6 90 26 40Z"
        fill="#ebf0c8"
        stroke={INK}
        strokeWidth="3.6"
        transform="scale(1 1.24)"
        strokeLinejoin="round"
      />
      <path
        d="M46 250 74 204 90 224 108 196 136 256Z"
        fill={PURPLE}
        stroke={INK}
        strokeWidth="2.6"
        strokeLinejoin="round"
        transform="translate(8 450)"
      />
      <path
        d="M210 60C224 50 236 68 250 58M226 82C240 72 252 90 266 80"
        stroke={BLUE}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        {...TRAIL}
        strokeWidth="3.6"
        strokeDasharray="2 17"
        d="M94 108C150 120 210 130 252 200S110 255 104 308 220 375 252 439 120 500 101 562 190 610 245 693"
      />
    </svg>
  );
}
