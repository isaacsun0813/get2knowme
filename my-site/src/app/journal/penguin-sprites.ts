// Pixel drawings for the Penguins page. These penguins are our own characters:
// a big one in a knitted hat, a small one in a scarf and a chick.
export const STAGE = { width: 256, height: 108 };
export const WAVE_SECONDS = 4.2;

const LINE = "#2e4053";
const COAT = "#5d6684";
const COAT_LIGHT = "#79829f";
const PAPER = "#fffefa";
const ORANGE = "#ef9f55";
const PINK = "#f2b3bf";
const CORAL = "#dd7f6b";
const YELLOW = "#f4de85";
const GRAY = "#c3cdd6";
const ICE = "#e3f1f7";
const ICE_SHADE = "#b9d9e8";
const SEA = "#5aa5d6";
const WATER = "#6fbce8";
const WATER_LIGHT = "#a9dcf5";

const ICE_TOP = 80;
const JET_START = 0.5;
const JET_END = 2.3;
const WAVE_START = 86;

type Pen = CanvasRenderingContext2D;

function box(pen: Pen, x: number, y: number, w: number, h: number, c: string) {
  pen.fillStyle = c;
  pen.fillRect(Math.round(x), Math.round(y), w, h);
}

// A filled oval made of whole pixels, so its edge stays crisp.
function oval(
  pen: Pen,
  x: number,
  y: number,
  rx: number,
  ry: number,
  color: string,
) {
  pen.fillStyle = color;
  const left = Math.round(x);
  const top = Math.round(y);
  for (let row = -ry; row <= ry; row++) {
    const half = Math.round(rx * Math.sqrt(1 - (row / (ry + 0.5)) ** 2));
    pen.fillRect(left - half, top + row, half * 2 + 1, 1);
  }
}

function outlined(
  pen: Pen,
  x: number,
  y: number,
  rx: number,
  ry: number,
  color: string,
) {
  oval(pen, x, y, rx + 1, ry + 1, LINE);
  oval(pen, x, y, rx, ry, color);
}

// Eye, blush, beak and smile, looking right. `x` and `y` are the face's middle.
function face(pen: Pen, x: number, y: number, big: boolean, open: boolean) {
  const eye = big ? 3 : 2;
  for (const at of big ? [-5, 6] : [-4, 4]) {
    box(pen, x + at, y - 3, eye, eye + 1, LINE);
    box(pen, x + at, y - 3, 1, 1, PAPER);
  }
  box(pen, x - (big ? 8 : 6), y + 2, 3, 2, PINK);
  box(pen, x + (big ? 9 : 6), y + 2, 2, 2, PINK);
  const beak = big ? 5 : 3;
  box(pen, x, y, beak, 2, ORANGE);
  if (open) {
    box(pen, x - 1, y + 2, beak + 2, 3, LINE);
    box(pen, x, y + 3, beak, 1, CORAL);
  } else {
    box(pen, x - 2, y + 2, 1, 1, LINE);
    box(pen, x - 1, y + 3, beak + 2, 1, LINE);
    box(pen, x + beak + 1, y + 2, 1, 1, LINE);
  }
}

function feet(pen: Pen, x: number, y: number, gap: number, size: number) {
  for (const side of [-1, 1]) {
    box(pen, x + side * gap - size / 2 - 1, y - 2, size + 2, 3, LINE);
    box(pen, x + side * gap - size / 2, y - 2, size, 2, ORANGE);
  }
}

function bigPenguin(pen: Pen, x: number, y: number, open: boolean) {
  feet(pen, x, y, 7, 8);
  const wing = open ? -7 : 0;
  outlined(pen, x - 16, y - 20 + wing, 4, 9, COAT);
  outlined(pen, x + 16, y - 20 + wing, 4, 9, COAT);
  outlined(pen, x, y - 19, 16, 17, COAT);
  oval(pen, x + 2, y - 15, 11, 12, PAPER);
  outlined(pen, x + 1, y - 41, 14, 12, COAT);
  box(pen, x - 13, y - 31, 28, 4, COAT);
  oval(pen, x + 3, y - 38, 10, 8, PAPER);
  face(pen, x + 3, y - 38, true, open);
  // Knitted hat.
  oval(pen, x, y - 52, 13, 7, LINE);
  oval(pen, x, y - 52, 12, 6, YELLOW);
  box(pen, x - 11, y - 54, 23, 2, CORAL);
  box(pen, x - 14, y - 49, 29, 5, LINE);
  box(pen, x - 13, y - 48, 27, 3, CORAL);
  outlined(pen, x, y - 60, 3, 3, PAPER);
}

function smallPenguin(pen: Pen, x: number, y: number, open: boolean) {
  feet(pen, x, y, 4, 5);
  const wing = open ? -4 : 0;
  outlined(pen, x - 10, y - 9 + wing, 2, 5, COAT_LIGHT);
  outlined(pen, x + 10, y - 9 + wing, 2, 5, COAT_LIGHT);
  outlined(pen, x, y - 9, 9, 8, COAT_LIGHT);
  oval(pen, x + 1, y - 7, 6, 6, PAPER);
  outlined(pen, x, y - 21, 10, 9, COAT_LIGHT);
  oval(pen, x + 1, y - 19, 8, 6, PAPER);
  face(pen, x + 1, y - 20, false, open);
  // Scarf.
  box(pen, x - 9, y - 13, 19, 4, LINE);
  box(pen, x - 8, y - 12, 17, 2, CORAL);
  box(pen, x - 8, y - 10, 4, 7, LINE);
  box(pen, x - 7, y - 10, 2, 6, CORAL);
}

function chick(pen: Pen, x: number, y: number, happy: boolean) {
  feet(pen, x, y, 3, 3);
  const wing = happy ? -3 : 0;
  outlined(pen, x - 8, y - 7 + wing, 1, 3, GRAY);
  outlined(pen, x + 8, y - 7 + wing, 1, 3, GRAY);
  outlined(pen, x, y - 9, 7, 8, GRAY);
  oval(pen, x, y - 10, 5, 4, PAPER);
  box(pen, x - 3, y - 12, 1, 2, LINE);
  box(pen, x + 3, y - 12, 1, 2, LINE);
  box(pen, x - 1, y - 10, 3, 1, ORANGE);
  box(pen, x - 1, y - 8, 3, 1, LINE);
  box(pen, x - 2, y - 9, 1, 1, LINE);
  box(pen, x + 2, y - 9, 1, 1, LINE);
}

// Draws the scene `time` seconds after the button press. Before the jet starts
// and after the wave has left, everyone just stands on the ice.
export function drawPenguins(pen: Pen, time: number) {
  const { width, height } = STAGE;
  pen.clearRect(0, 0, width, height);
  const blowing = time > JET_START && time < JET_END;
  const crest = WAVE_START + Math.max(0, time - JET_START) * 62;
  const rise = Math.min(1, Math.max(0, time - JET_START) * 1.6);

  // Height of the water above the ice: one crest with smaller ones behind it.
  const water = (x: number) => {
    if (time <= JET_START || x < WAVE_START - 6) return 0;
    const ahead = x - crest;
    const front = 25 * Math.exp(-((ahead / (ahead > 0 ? 9 : 17)) ** 2));
    const behind =
      ahead < 0
        ? (6 + 4 * Math.sin(ahead / 7 - time * 5)) *
          Math.exp(ahead / 45) *
          (1 - Math.exp(ahead / 9))
        : 0;
    return Math.max(0, front + behind) * rise;
  };
  // The ice dips under the crest and rocks after it.
  const dip = (x: number) =>
    time <= JET_START
      ? 0
      : Math.round(
          3 *
            Math.cos((x - crest) / 13) *
            Math.exp(-Math.abs(x - crest) / 34) *
            rise,
        );

  box(pen, 0, ICE_TOP + 14, width, height, SEA);
  for (let x = 4; x < width; x += 26)
    box(pen, x + ((x * 7) % 11), ICE_TOP + 21, 9, 1, WATER_LIGHT);
  for (let x = 6; x < width - 6; x++) {
    const top = ICE_TOP + dip(x);
    const edge = Math.min(x - 6, width - 7 - x, 5);
    box(pen, x, top, 1, 12 + edge, LINE);
    box(pen, x, top + 1, 1, 10 + edge, ICE_SHADE);
    box(pen, x, top + 1, 1, 6, ICE);
  }

  const riderX = 196;
  const lift = water(riderX);
  chick(pen, riderX, ICE_TOP + dip(riderX) - lift, lift > 5);
  for (let x = WAVE_START - 6; x < width - 6; x++) {
    const tall = Math.round(water(x));
    if (tall < 1) continue;
    const top = ICE_TOP + dip(x) - tall;
    box(pen, x, top, 1, tall, WATER);
    if (tall > 6 && (x + Math.round(time * 40)) % 9 < 4)
      box(pen, x, top + 5, 1, 2, WATER_LIGHT);
    box(pen, x, top, 1, Math.min(tall, 3), PAPER);
    // Reach down to the next column, so the outline has no gaps on steep water.
    const next = Math.round(
      Math.max(
        Math.abs(water(x + 1) - water(x)),
        Math.abs(water(x) - water(x - 1)),
      ),
    );
    box(pen, x, top - 1, 1, Math.max(1, next), LINE);
  }

  bigPenguin(pen, 30, ICE_TOP + 2, blowing);
  smallPenguin(pen, 66, ICE_TOP + 2, blowing);
  if (blowing) {
    const reach = Math.min(1, (time - JET_START) * 4);
    const jet = (fromX: number, fromY: number, thick: number, arc: number) => {
      const end = WAVE_START + 14;
      for (let x = fromX; x < fromX + (end - fromX) * reach; x++) {
        const along = (x - fromX) / (end - fromX);
        const wobble = Math.sin(x / 4 - time * 22) * 1.5 * along;
        const y = fromY + (ICE_TOP - 6 - fromY) * along ** arc + wobble;
        const size = Math.round(thick + along * 4);
        box(pen, x, y - size / 2 - 1, 1, size + 2, LINE);
        box(pen, x, y - size / 2, 1, size, WATER);
        box(pen, x, y - size / 2 + 1, 1, 2, WATER_LIGHT);
      }
    };
    jet(40, ICE_TOP - 34, 5, 3.4);
    jet(73, ICE_TOP - 15, 3, 2);
  }
  // Spray off the crest.
  if (time > JET_START && crest < width + 20)
    for (let drop = 0; drop < 9; drop++) {
      const age = (time * 1.7 + drop * 0.37) % 1;
      const x = crest + 4 + age * (6 + (drop % 4) * 5);
      const y = ICE_TOP - 26 * rise - Math.sin(age * Math.PI) * (6 + drop);
      if (x < width - 8) box(pen, x, y, 2, 2, drop % 2 ? WATER : WATER_LIGHT);
    }
}
