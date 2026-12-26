import { Ink, pen } from "./SketchArt";
import { BLUE, INK, ORANGE, PAPER, PINK } from "./marker-colors";
import type { penguins } from "@/content/penguins";

const COAT = "#5b7389";
const ICE = "#dcebf3";

// Standing and facing us, 300 tall with its feet near y 340.
function Standing() {
  return (
    <>
      <path
        d="M168 334C150 326 136 338 144 350L196 350C200 338 188 328 168 334ZM252 334C270 326 284 338 276 350L224 350C220 338 232 328 252 334Z"
        fill={ORANGE}
        stroke={INK}
        strokeWidth="5"
      />
      <Ink
        d="M136 158C98 184 76 232 82 280 108 270 134 238 142 206ZM284 158C322 184 344 232 338 280 312 270 286 238 278 206Z"
        fill={COAT}
        w={8}
      />
      <Ink
        d="M210 42C264 42 286 84 288 134 318 192 316 288 284 326 250 348 170 348 136 326 104 288 102 192 132 134 134 84 156 42 210 42Z"
        fill={COAT}
        w={8}
      />
      <path
        d="M210 152C258 152 276 206 268 262 262 312 242 332 210 332S158 312 152 262C144 206 162 152 210 152Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="5"
      />
      <path
        d="M210 90C222 66 256 68 258 98 258 126 236 136 210 136S162 126 162 98C164 68 198 66 210 90Z"
        fill={PAPER}
      />
      <circle cx="184" cy="98" r="6.5" fill={INK} />
      <circle cx="236" cy="98" r="6.5" fill={INK} />
      <path d="M168 114H178M242 114H252" stroke={PINK} strokeWidth="8" />
      <path
        d="M196 108C204 102 216 102 224 108L210 124Z"
        fill={ORANGE}
        stroke={INK}
        strokeWidth="4"
      />
    </>
  );
}

// On its belly and heading right.
function Lying() {
  return (
    <>
      <path d="M78 214 34 196M78 224 32 226" stroke={INK} strokeWidth="17" />
      <path d="M78 214 34 196M78 224 32 226" stroke={ORANGE} strokeWidth="9" />
      <Ink
        d="M66 226C84 164 178 142 262 152 288 118 350 122 364 164 374 200 350 236 312 246 236 270 100 272 66 226Z"
        fill={COAT}
        w={8}
      />
      <path
        d="M84 234C160 226 250 226 318 218 332 206 356 206 352 214 340 236 322 243 312 246 240 268 124 268 84 234Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="5"
      />
      <path
        d="M318 154C332 144 352 156 350 174 344 188 322 188 316 174Z"
        fill={PAPER}
      />
      <circle cx="334" cy="166" r="6.5" fill={INK} />
      <path
        d="M364 172 400 186 362 194Z"
        fill={ORANGE}
        stroke={INK}
        strokeWidth="5"
      />
      <Ink
        d="M226 184C186 156 142 146 112 160 134 190 178 212 220 212Z"
        fill={COAT}
        w={7}
      />
    </>
  );
}

const DRAWINGS = {
  chick: () => (
    <>
      <path d="M40 354C120 344 300 344 380 354" stroke={INK} strokeWidth="6" />
      <Standing />
      <Ink
        d="M210 252C236 252 246 284 244 312 242 336 228 346 210 346S178 336 176 312C174 284 184 252 210 252Z"
        fill="#c9d2d8"
        miss={[-3, 3]}
        w={6}
      />
      <circle cx="200" cy="284" r="4.5" fill={INK} />
      <circle cx="220" cy="284" r="4.5" fill={INK} />
      <path
        d="M204 291H216L210 299Z"
        fill={ORANGE}
        stroke={INK}
        strokeWidth="3"
      />
    </>
  ),
  pebble: () => (
    <>
      <Standing />
      <path
        d="M196 134C200 124 222 124 226 134 228 146 194 146 196 134Z"
        fill={BLUE}
        stroke={INK}
        strokeWidth="5"
      />
      <path
        d="M304 352C304 336 332 336 334 352ZM336 352C338 332 370 334 370 352ZM320 338C322 322 350 322 352 338ZM372 352C374 340 396 340 396 352Z"
        fill="#c9d2d8"
        stroke={INK}
        strokeWidth="5"
      />
      <path d="M40 354H396" stroke={INK} strokeWidth="6" />
    </>
  ),
  slide: () => (
    <>
      <path d="M8 208 404 292 404 344 8 344Z" fill={ICE} />
      <path d="M8 208 404 292" stroke={INK} strokeWidth="6" />
      <g transform="translate(6 -14) rotate(12 210 210)">
        <Lying />
      </g>
      <path
        d="M20 104 82 118M8 142 58 153M46 70 98 82"
        stroke={INK}
        strokeWidth="6"
      />
    </>
  ),
  swim: () => (
    <>
      <path
        d="M10 74C44 52 72 92 108 74S172 52 208 74 272 92 308 74 372 54 408 72L408 346 10 346Z"
        fill={ICE}
      />
      <path
        d="M10 74C44 52 72 92 108 74S172 52 208 74 272 92 308 74 372 54 408 72"
        stroke={INK}
        strokeWidth="6"
      />
      <g transform="translate(0 20) rotate(-14 210 210)">
        <Lying />
      </g>
      <g stroke={INK} strokeWidth="4.5" fill={PAPER}>
        <circle cx="66" cy="318" r="11" />
        <circle cx="36" cy="290" r="7" />
        <circle cx="104" cy="332" r="6" />
      </g>
    </>
  ),
};

export function PenguinDrawing({
  name,
}: {
  name: (typeof penguins.facts)[number]["drawing"];
}) {
  const Drawing = DRAWINGS[name];
  return (
    <svg viewBox="0 0 420 380" {...pen}>
      <Drawing />
    </svg>
  );
}
