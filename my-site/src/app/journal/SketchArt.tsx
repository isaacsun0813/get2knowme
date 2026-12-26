import type { ReactNode } from "react";
import {
  BLUE,
  GREEN,
  INK,
  ORANGE,
  PAPER,
  PINK,
  PURPLE,
  RED,
  TEAL,
  YELLOW,
} from "./marker-colors";

// The site's small drawings: one thin pen line, and pencil color that misses it
// slightly. No people: Isaac would rather have objects than faces.
const PEN = 0.72;

// A pen outline with the color a little off from it.
export function Ink({
  d,
  w = 9,
  fill,
  miss = [-5, 4],
}: {
  d: string;
  w?: number;
  fill?: string;
  miss?: [number, number];
}) {
  return (
    <>
      {fill && (
        <path d={d} fill={fill} transform={`translate(${miss.join(" ")})`} />
      )}
      <path d={d} stroke={INK} strokeWidth={w * PEN} />
    </>
  );
}

// A thick colored line with a contour on both sides: brass, bars, boards.
export function Tube({
  d,
  w,
  color,
  line = 8,
}: {
  d: string;
  w: number;
  color: string;
  line?: number;
}) {
  return (
    <>
      <path d={d} stroke={INK} strokeWidth={w + line * 2 * PEN} />
      <path d={d} stroke={color} strokeWidth={w} />
    </>
  );
}

export function Scrawl({
  children,
  x,
  y,
  size = 34,
  color = INK,
  turn = 0,
}: {
  children: ReactNode;
  x: number;
  y: number;
  size?: number;
  color?: string;
  turn?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={color}
      fontSize={size}
      fontFamily="var(--font-display), cursive"
      transform={`rotate(${turn} ${x} ${y})`}
    >
      {children}
    </text>
  );
}

export const At = ({
  x,
  y,
  s = 1,
  turn = 0,
  children,
}: {
  x: number;
  y: number;
  s?: number;
  turn?: number;
  children: ReactNode;
}) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
    {children}
  </g>
);

export const pen = {
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function Paraglider() {
  return (
    <>
      <path
        d="M12 78 112 148M46 62 114 146M84 64 118 144M160 64 124 144M196 60 128 146M230 77 130 148"
        stroke={INK}
        strokeWidth="2.5"
      />
      <path
        d="M8 78C22 24 84 5 122 5S220 24 232 77C208 60 182 56 160 64 142 51 102 51 84 64 60 54 32 60 8 78Z"
        fill={PAPER}
      />
      <path
        d="M54 24C32 38 16 56 8 78 20 68 34 62 46 60ZM122 5C112 20 110 40 112 54 102 55 92 59 84 64 82 44 84 24 92 9ZM232 77C224 52 208 34 188 22L194 59C208 62 220 68 232 77Z"
        fill={BLUE}
      />
      <path
        d="M54 24C48 36 46 48 46 60M92 9C84 24 82 44 84 64M122 5C112 20 110 40 112 54M154 9C162 26 162 46 160 64M188 22C194 36 195 48 194 59"
        stroke={INK}
        strokeWidth="3"
      />
      <path
        d="M8 78C22 24 84 5 122 5S220 24 232 77C208 60 182 56 160 64 142 51 102 51 84 64 60 54 32 60 8 78Z"
        stroke={INK}
        strokeWidth="5"
      />
      <path
        d="M110 158C103 172 108 186 122 189L164 193C171 191 168 183 158 180L134 174 130 158Z"
        fill={RED}
        stroke={INK}
        strokeWidth="4"
      />
      <circle
        cx="120"
        cy="149"
        r="11"
        fill={YELLOW}
        stroke={INK}
        strokeWidth="4"
      />
    </>
  );
}

// The career map's marker.
export function Glider() {
  return (
    <svg viewBox="0 0 240 200" {...pen}>
      <Paraglider />
    </svg>
  );
}

function Paragliding() {
  return (
    <At x={18} y={34} s={1.6}>
      <Paraglider />
    </At>
  );
}

function Brass({ color }: { color: string }) {
  return (
    <>
      <Tube d="M252 128C286 124 300 108 296 86" w={9} color={color} line={6} />
      <Tube
        d="M98 92C96 160 88 204 96 244 108 306 236 304 246 238 252 200 250 160 240 136 222 104 172 108 164 144 158 176 166 214 168 238"
        w={25}
        color={color}
      />
      <Ink
        d="M12 26C62 40 74 66 78 106L118 104C120 66 138 38 186 18 132-6 54-2 12 26Z"
        fill={color}
        miss={[-4, 4]}
        w={10}
      />
      <path d="M34 26C76 34 130 30 164 18" stroke={INK} strokeWidth="6" />
      <path
        d="M186 172V214M206 170V214M226 172V212M178 168H194M198 165H214M218 168H234"
        stroke={INK}
        strokeWidth="9"
      />
      <path d="M278 82 312 80" stroke={INK} strokeWidth="13" />
    </>
  );
}

function Note({
  x,
  y,
  turn = 0,
  color = INK,
  size = 1,
}: {
  x: number;
  y: number;
  turn?: number;
  color?: string;
  size?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <path d="M22 66 30 6 82-4 76 54" stroke={color} strokeWidth="9" />
      <path d="M30 16 80 6" stroke={color} strokeWidth="13" />
      <path
        d="M22 66C4 58-8 74 2 84S28 82 22 66ZM76 54C58 46 46 62 56 72S82 70 76 54Z"
        fill={color}
        stroke={color}
        strokeWidth="5"
      />
    </g>
  );
}

function Ball() {
  return (
    <>
      <Ink
        d="M86 6C36 4 4 42 8 90S50 170 96 166 170 126 166 80 132 8 86 6Z"
        fill={ORANGE}
        w={11}
      />
      <path
        d="M84 8C94 60 92 112 94 164M10 92C60 78 120 78 166 84M34 28C68 58 66 116 40 146M142 30C108 60 112 112 146 138"
        stroke={INK}
        strokeWidth="7"
      />
    </>
  );
}

function Barbell() {
  return (
    <>
      <Tube d="M8 82C120 52 280 52 392 86" w={9} color={PAPER} line={6} />
      <Ink d="M52 20 82 14 88 124 58 130Z" fill={PURPLE} w={10} />
      <Ink d="M94 34 116 30 122 108 100 114Z" fill={PINK} w={9} />
      <Ink d="M320 14 350 20 342 130 312 122Z" fill={PURPLE} w={10} />
      <Ink d="M284 30 306 34 300 112 278 106Z" fill={PINK} w={9} />
      <path
        d="M170 38 164 14M200 34V6M230 38 238 14"
        stroke={RED}
        strokeWidth="8"
      />
    </>
  );
}

function Puff({ x, y, turn }: { x: number; y: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <Tube
        d="M0 0C12-20 40-22 52-4 56 6 48 12 42 8"
        w={13}
        color={RED}
        line={6}
      />
      <path
        d="M10-9 13-3M28-15 28-9M44-8 40-4"
        stroke={YELLOW}
        strokeWidth="4"
      />
    </g>
  );
}

const BAG =
  "M14 66 34 48 52 64 72 42 92 62 114 40 132 60 154 44 176 62C164 110 170 180 186 246L164 258 144 246 120 262 96 248 72 262 48 248 22 256 8 244C24 186 26 120 14 66Z";

function HotCheetos() {
  return (
    <At x={96} y={44} s={1.14} turn={4}>
      <Puff x={30} y={34} turn={-24} />
      <Puff x={92} y={16} turn={18} />
      <Puff x={150} y={34} turn={50} />
      <Ink d={BAG} fill={RED} w={9} />
      <path
        d="M60 244C36 222 44 194 62 178 62 192 68 198 76 200 72 174 88 158 104 146 102 168 128 178 122 202 132 198 134 190 134 182 152 204 150 230 128 244Z"
        fill={ORANGE}
        stroke={INK}
        strokeWidth="5"
      />
      <path
        d="M78 244C68 228 80 216 92 204 94 218 112 222 106 244Z"
        fill={YELLOW}
      />
      <Scrawl x={66} y={96} size={30} color={PAPER} turn={-4}>
        hot
      </Scrawl>
      <Scrawl x={36} y={134} size={34} color={YELLOW} turn={-4}>
        Cheetos
      </Scrawl>
    </At>
  );
}

function KettleChips() {
  return (
    <At x={96} y={44} s={1.14} turn={-3}>
      <Ink
        d="M34 62C22 36 40 14 64 18 84 22 86 48 74 66Z"
        fill={YELLOW}
        w={7}
      />
      <Ink
        d="M104 62C92 30 116 8 140 16 164 26 160 52 146 68Z"
        fill={YELLOW}
        w={7}
      />
      <path d="M48 36 56 32M122 34 132 32" stroke={INK} strokeWidth="4" />
      <Ink d={BAG} fill={PAPER} w={9} />
      <path
        d="M23 92C70 82 122 82 169 92L172 160C122 150 74 152 25 164Z"
        fill={BLUE}
        stroke={INK}
        strokeWidth="5"
      />
      <Scrawl x={62} y={118} size={32} turn={-2}>
        Miss
      </Scrawl>
      <Scrawl x={36} y={149} size={35} turn={-2}>
        Vickie&apos;s
      </Scrawl>
      <path
        d="M62 212C54 188 78 178 98 184 122 178 136 196 126 214 108 226 80 226 62 212Z"
        fill={YELLOW}
        stroke={INK}
        strokeWidth="5"
      />
      <path d="M80 200 88 196M102 208 110 204" stroke={INK} strokeWidth="4" />
    </At>
  );
}

function Tuba() {
  return (
    <>
      <At x={56} y={24} s={1.02}>
        <Brass color={YELLOW} />
      </At>
      <Note x={284} y={36} turn={12} size={0.9} color={PURPLE} />
    </>
  );
}

function Hoops() {
  return (
    <>
      <At x={96} y={64} s={1.36}>
        <Ball />
      </At>
    </>
  );
}

function Lifting() {
  return (
    <>
      <At x={14} y={136} s={0.98} turn={-3}>
        <Barbell />
      </At>
    </>
  );
}

function Skiing() {
  return (
    <>
      <Ink d="M36 262 138 96 186 158 240 60 386 268Z" fill="#dcebf3" w={8} />
      <Ink
        d="M204 126 240 60 288 128 262 118 244 138 226 114Z"
        fill={PAPER}
        w={6}
      />
      <Tube
        d="M152 330 222 124C228 108 242 104 252 112"
        w={13}
        color={RED}
        line={7}
      />
      <Tube
        d="M268 330 200 124C194 108 180 104 170 112"
        w={13}
        color={BLUE}
        line={7}
      />
      <path
        d="M94 326 118 172M80 302 112 308M326 326 304 172M310 308 342 302"
        stroke={INK}
        strokeWidth="6"
      />
      <path
        d="M22 328C90 310 150 338 214 326S340 316 400 332"
        stroke={INK}
        strokeWidth="6"
      />
    </>
  );
}

function Bouldering() {
  return (
    <>
      <Ink
        d="M92 34 330 24 366 128 334 214 348 312 78 316 96 208 62 126Z"
        fill="#f3e3cb"
        w={8}
      />
      <path
        d="M132 276C150 230 220 238 226 190S150 150 178 106 262 92 278 66"
        stroke={INK}
        strokeWidth="5"
        strokeDasharray="3 15"
      />
      <Ink
        d="M104 282C112 262 150 262 156 280 146 296 116 298 104 282Z"
        fill={BLUE}
        w={7}
      />
      <Ink
        d="M210 196C218 172 258 174 262 194 252 212 222 214 210 196Z"
        fill={YELLOW}
        w={7}
      />
      <Ink
        d="M132 118C142 94 180 94 188 114 180 134 144 138 132 118Z"
        fill={PINK}
        w={7}
      />
      <Ink
        d="M258 66C266 44 304 44 310 64 300 82 270 84 258 66Z"
        fill={GREEN}
        w={7}
      />
      <Ink
        d="M278 262C286 246 312 248 316 262 308 276 286 276 278 262Z"
        fill={PURPLE}
        w={7}
      />
      <Ink d="M56 326 366 322 374 354 48 358Z" fill={TEAL} w={8} />
    </>
  );
}

function Surfing() {
  return (
    <>
      <Ink
        d="M30 330C28 200 66 88 186 80 244 78 268 112 254 138 226 114 186 126 180 168 172 222 232 268 396 274L392 332Z"
        fill={BLUE}
        w={8}
      />
      <path
        d="M72 304C72 228 98 156 148 124M116 310C110 262 118 226 136 198M170 312C198 298 220 318 248 306M290 308C312 296 332 314 358 302"
        stroke={PAPER}
        strokeWidth="6"
      />
      <g transform="rotate(24 318 170)">
        <Ink
          d="M318 60C350 110 352 210 318 262 284 210 286 110 318 60Z"
          fill={YELLOW}
          w={8}
        />
        <path d="M318 62V260M294 176 342 160" stroke={INK} strokeWidth="5" />
      </g>
    </>
  );
}

// Every small drawing shares one 420 by 380 frame. The names are the ids in
// src/content/logbook.ts.
const DOODLES = {
  paragliding: Paragliding,
  skiing: Skiing,
  bouldering: Bouldering,
  surfing: Surfing,
  tuba: Tuba,
  hoops: Hoops,
  lifting: Lifting,
  cheetos: HotCheetos,
  kettle: KettleChips,
};
export type DoodleName = keyof typeof DOODLES;

export function Doodle({ name }: { name: DoodleName }) {
  const Drawing = DOODLES[name];
  return (
    <svg viewBox="0 0 420 380" {...pen}>
      <Drawing />
    </svg>
  );
}
