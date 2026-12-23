import type { ProjectId } from "@/content/projects";
import {
  GREEN,
  INK,
  ORANGE,
  PAPER,
  PURPLE,
  RED,
  TEAL,
  YELLOW,
} from "./marker-colors";
import { At, Ink, pen, Scrawl, Tube } from "./SketchArt";

function Turbine({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <At x={x} y={y} s={size}>
      <Tube d="M0 0 6 170" w={9} color={PAPER} line={6} />
      <g className="grid-blades">
        {[0, 120, 240].map((turn) => (
          <path
            key={turn}
            d="M0 0C-16-30-10-66 6-86 16-58 14-26 0 0Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="6"
            transform={`rotate(${turn})`}
          />
        ))}
      </g>
      <circle r="9" fill={RED} stroke={INK} strokeWidth="6" />
    </At>
  );
}

function Gpu() {
  return (
    <>
      <path d="M26 96V118M46 96V118M66 96V118" stroke={INK} strokeWidth="6" />
      <Ink d="M0 4 206-2 210 96 4 100Z" fill={PURPLE} w={10} miss={[-4, 4]} />
      {[54, 154].map((x) => (
        <g key={x}>
          <circle
            cx={x}
            cy={46}
            r={35}
            fill={PAPER}
            stroke={INK}
            strokeWidth="6"
          />
          <path
            d={`M${x} 46C${x + 6} 34 ${x + 18} 34 ${x + 22} 42M${x} 46C${x + 7} 57 ${x + 1} 67 ${x - 8} 68M${x} 46C${x - 13} 47 ${x - 20} 38 ${x - 17} 29`}
            stroke={INK}
            strokeWidth="6"
          />
        </g>
      ))}
    </>
  );
}

// CarbonSight in one move: the same job, on a dirty grid or a clean one. The
// group classes are animated in projects.css.
export function GridScene() {
  return (
    <svg className="grid-scene" viewBox="0 -24 900 470" {...pen}>
      <g className="grid-smoke">
        {[
          [118, 96, 1],
          [170, 52, 1.35],
          [246, 78, 1.1],
          [300, 34, 1.5],
        ].map(([x, y, s]) => (
          <At key={x} x={x} y={y} s={s}>
            <path
              d="M-30 14C-50 8-46-20-24-18-20-40 14-42 20-22 44-24 46 10 24 14 10 26-16 26-30 14Z"
              fill="#c9cfd1"
              stroke={INK}
              strokeWidth="4"
            />
          </At>
        ))}
      </g>
      <Ink d="M92 340 104 150 146 148 152 340Z" fill={RED} w={9} />
      <Ink d="M196 340 206 130 250 128 258 340Z" fill={RED} w={9} />
      <path
        d="M100 196 148 194M202 180 252 178"
        stroke={PAPER}
        strokeWidth="14"
      />
      <Ink
        d="M50 344 52 270 120 236V270L190 236V270L262 236V270L350 272 352 346Z"
        fill="#d5dadb"
        w={9}
      />
      <path
        d="M90 300H122M160 300H192M230 300H262M296 302H324"
        stroke={YELLOW}
        strokeWidth="16"
      />
      <path
        d="M812 88C834 70 868 80 868 108S832 144 812 126 798 100 812 88Z"
        fill={YELLOW}
        stroke={INK}
        strokeWidth="6"
      />
      <Turbine x={600} y={160} size={1.12} />
      <Turbine x={712} y={210} size={0.82} />
      <Turbine x={800} y={184} size={0.98} />
      <Ink
        d="M8 372C60 330 190 340 270 340S420 344 424 378 330 434 214 432 4 424 8 372Z"
        fill="#e2d6c4"
        w={10}
      />
      <Ink
        d="M476 376C520 334 650 340 730 340S890 342 892 378 800 434 684 432 474 424 476 376Z"
        fill={GREEN}
        w={10}
      />
      <path
        d="M430 396C446 404 458 404 470 396"
        stroke={INK}
        strokeWidth="6"
        strokeDasharray="1 16"
      />
      <g className="grid-job">
        <At x={118} y={300} turn={-3}>
          <Gpu />
        </At>
      </g>
    </svg>
  );
}

function ShoeBoxes() {
  return (
    <>
      <Ink d="M52 262 372 254 376 352 56 360Z" fill={ORANGE} w={9} />
      <Ink d="M44 244 380 236 382 270 46 278Z" fill={RED} w={9} />
      <Ink d="M84 160 348 152 350 236 88 244Z" fill={YELLOW} w={9} />
      <Ink d="M76 144 356 136 358 168 78 176Z" fill={GREEN} w={9} />
      <Ink
        d="M118 136C112 108 116 80 124 58 142 74 166 66 176 44L236 88C268 98 312 100 320 128L318 142 120 148Z"
        fill={PAPER}
        w={9}
      />
      <path d="M118 128C180 134 250 130 320 128" stroke={INK} strokeWidth="7" />
      <path
        d="M184 74 200 60M200 86 216 72M216 96 232 84M150 110C176 112 196 100 206 92"
        stroke={PURPLE}
        strokeWidth="6"
      />
      <Ink
        d="M220 184 324 180 326 226 222 230Z"
        fill={PAPER}
        w={6}
        miss={[0, 0]}
      />
      <path
        d="M236 192V218M246 192V218M253 191V217M264 191V217M276 190V216M283 190V216M296 190V216M308 189V215"
        stroke={INK}
        strokeWidth="5"
      />
      <path d="M206 206 344 201" stroke={RED} strokeWidth="6" />
      <Scrawl x={92} y={330} size={46} color={PAPER} turn={-1}>
        in stock
      </Scrawl>
    </>
  );
}

function Tickets() {
  return (
    <>
      <g transform="rotate(-9 210 200)">
        <Ink
          d="M50 128 370 120 372 168C350 170 350 204 374 206L376 250 54 258 52 212C76 210 74 176 51 174Z"
          fill={YELLOW}
          w={10}
        />
        <path
          d="M292 132 296 244"
          stroke={INK}
          strokeWidth="6"
          strokeDasharray="10 13"
        />
        <path
          d="M84 214C80 196 82 176 88 164 98 174 114 168 120 154L160 184C182 190 210 192 216 210L214 222 86 226Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="6"
        />
        <Scrawl x={208} y={196} size={44} color={RED} turn={-4}>
          win!
        </Scrawl>
      </g>
    </>
  );
}

function LeakyCloud() {
  return (
    <>
      <Ink
        d="M74 204C24 196 30 128 82 130 84 72 158 52 190 92 226 54 296 76 296 130 356 126 366 202 308 206 240 212 140 212 74 204Z"
        fill={PAPER}
        w={11}
      />
      <ellipse cx="146" cy="138" rx="7" ry="10" fill={INK} />
      <ellipse cx="206" cy="136" rx="7" ry="10" fill={INK} />
      <path d="M162 168C170 158 184 158 192 167" stroke={INK} strokeWidth="7" />
      {[
        [98, 248],
        [138, 300],
        [180, 246],
        [212, 318],
      ].map(([x, y]) => (
        <g key={x}>
          <circle
            cx={x}
            cy={y}
            r="19"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="6"
          />
          <path d={`M${x} ${y - 8}V${y + 8}`} stroke={INK} strokeWidth="6" />
        </g>
      ))}
      <Tube d="M312 282 370 344" w={16} color={RED} line={8} />
      <circle
        cx="274"
        cy="242"
        r="52"
        fill="#cfe5f8"
        stroke={INK}
        strokeWidth="8"
      />
      <path
        d="M248 262C242 224 270 210 304 214 304 248 284 270 248 262ZM248 266C258 248 270 236 286 230"
        fill={TEAL}
        stroke={INK}
        strokeWidth="7"
      />
    </>
  );
}

const ART = {
  grey: ShoeBoxes,
  prizesole: Tickets,
  verdra: LeakyCloud,
};

export function ProjectArt({ id }: { id: ProjectId }) {
  if (id === "carbon") return <GridScene />;
  const Drawing = ART[id];
  return (
    <svg viewBox="0 0 420 380" {...pen}>
      <Drawing />
    </svg>
  );
}
