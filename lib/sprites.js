// Sprites en pixel art definidos como matrices de caracteres.
// Cada carácter es un color de la paleta; "." es transparente.

export const PALETTE = {
  K: "#1b1020", // contorno
  E: "#1b1020", // ojos
  W: "#ffffff",
  P: "#ff6fa5", // rosa (lengua, moño, rubor)
  R: "#ff3b5c",
  Y: "#ffd23f",
  O: "#f08a24",
  M: "#6b3d1c", // popó / lodo
  m: "#9a6334",
  L: "#4cc9f0",
  G: "#9aa1ad",
  T: "#5ad1ff", // lágrima / baba
};

export const COATS = {
  caramelo: { label: "Caramelo", B: "#e8963f", D: "#8c4a1f", C: "#ffe2b0" },
  chocolate: { label: "Choco", B: "#8a5430", D: "#3f2414", C: "#e0b088" },
  nieve: { label: "Nieve", B: "#f3f1fa", D: "#3a3550", C: "#ffffff" },
  gris: { label: "Gris", B: "#9aa3b5", D: "#4b5266", C: "#e6e9f0" },
  chicle: { label: "Chicle", B: "#ff9ec7", D: "#d94f8c", C: "#fff0f6" },
};

// Perrito sentado de frente: 18 columnas x 19 filas (3 filas libres arriba para accesorios)
const DOG_BASE = [
  "..................",
  "..................",
  "..................",
  "....KKKKKKKKKK....",
  "..KKBBBBBBBBBBKK..",
  ".KDDBBBBBBBBBBDDK.",
  "KDDDBBBBBBBBBBDDDK",
  "KDDDBBWEBBWEBBDDDK",
  "KDDDBBEEBBEEBBDDDK",
  "KDDKBCCCKKCCCBKDDK",
  ".KKKBCCCCCCCCBKKK.",
  "....KBCCCCCCBK....",
  ".....KKKKKKKK.....",
  "....KRRRYYRRRK....",
  "...KBBCCCCCCBBK...",
  "..KBBBCCCCCCBBBK..",
  "..KBBBCCCCCCBBBK..",
  "..KBBCCKCCKCCBBK..",
  "..KKKKKKKKKKKKKK..",
];

const px = (row, cols, ch) => cols.map((c) => [row, c, ch]);

const EYES = {
  open: [],
  closed: [...px(7, [6, 7, 10, 11], "B"), ...px(8, [6, 7, 10, 11], "K")],
  happy: [...px(7, [6, 7, 10, 11], "K"), ...px(8, [6, 7, 10, 11], "B"), ...px(8, [5, 8, 9, 12], "K")],
  sad: [...px(7, [6, 7, 10, 11], "B"), [9, 5, "T"], [10, 5, "T"]],
  tired: px(7, [6, 7, 10, 11], "K"),
  solid: px(7, [6, 10], "E"),
};

const MOUTHS = {
  smile: [[10, 6, "K"], [10, 11, "K"], ...px(11, [7, 8, 9, 10], "K")],
  tongue: [...px(10, [6, 7, 8, 9, 10, 11], "K"), [11, 6, "K"], ...px(11, [7, 8, 9, 10], "P"), [11, 11, "K"], [12, 8, "P"], [12, 9, "P"]],
  frown: [...px(10, [7, 8, 9, 10], "K"), [11, 6, "K"], [11, 11, "K"]],
  flat: px(11, [7, 8, 9, 10], "K"),
  chew: [...px(10, [7, 8, 9, 10], "K"), [11, 7, "K"], [11, 8, "P"], [11, 9, "P"], [11, 10, "K"]],
  drool: [...px(10, [6, 7, 8, 9, 10, 11], "K"), [11, 6, "K"], ...px(11, [7, 8, 9, 10], "P"), [11, 11, "K"], [12, 10, "T"]],
};

const TAILS = {
  up: [[14, 15, "D"], [13, 16, "D"], [12, 17, "D"]],
  mid: [[15, 16, "D"], [15, 17, "D"], [14, 17, "D"]],
  down: [[16, 16, "D"], [17, 17, "D"]],
};

const FACES = {
  idle: { eyes: "open", mouth: ["smile", "smile"], tail: "wag" },
  happy: { eyes: "happy", mouth: ["tongue", "tongue"], tail: "wag", blush: true },
  sad: { eyes: "sad", mouth: ["frown", "frown"], tail: "down" },
  hungry: { eyes: "open", mouth: ["drool", "tongue"], tail: "wag" },
  tired: { eyes: "tired", mouth: ["flat", "flat"], tail: "down" },
  sleep: { eyes: "closed", mouth: ["flat", "flat"], tail: "down" },
  eat: { eyes: "happy", mouth: ["chew", "flat"], tail: "wag", blush: true },
};

const DIRT = [[5, 6, "M"], [6, 12, "m"], [4, 9, "m"], [15, 4, "M"], [16, 12, "M"], [14, 11, "m"]];

export const ACCESSORIES = {
  cap: { top: 1, rows: ["......KKKKKK......", ".....KRRRRRRK.....", "....KRRRWRRRRKRRK."] },
  bow: { top: 1, rows: ["..KPK.KPK.........", "..KPPKPPK.........", "..KPK.KPK........."] },
  glasses: { top: 7, rows: ["....KKKKKKKKKK....", ".....KWKKKWKK....."] },
  crown: { top: 0, rows: [".....Y..YY..Y.....", ".....YYYYYYYY.....", ".....YYRYYRYY....."] },
};

export function buildDog({ mood = "idle", frame = 0, blink = false, accessory = null, dirty = false, ghost = false } = {}) {
  const g = DOG_BASE.map((r) => r.split(""));
  const put = (list) => list.forEach(([r, c, ch]) => { g[r][c] = ch; });
  const stamp = ({ rows, top }) =>
    rows.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") g[top + y][x] = ch; }));

  if (ghost) {
    put(EYES.solid);
    put(MOUTHS.frown);
    g[18] = "..KK..KK..KK..KK..".split("");
  } else {
    const face = FACES[mood] || FACES.idle;
    put(blink && face.eyes !== "closed" ? EYES.closed : EYES[face.eyes]);
    put(MOUTHS[face.mouth[frame % 2]]);
    if (face.blush) put([[9, 5, "P"], [9, 12, "P"]]);
    put(face.tail === "down" ? TAILS.down : frame % 2 ? TAILS.mid : TAILS.up);
    if (dirty) put(DIRT);
  }
  if (accessory && ACCESSORIES[accessory]) stamp(ACCESSORIES[accessory]);
  return g;
}

export function dogPalette(coat = "caramelo", ghost = false) {
  if (ghost) {
    return { ...PALETTE, K: "#6d4bd8", E: "#6d4bd8", B: "#ece7ff", D: "#c9bdff", C: "#ffffff", R: "#c9bdff", Y: "#ece7ff", P: "#c9bdff" };
  }
  const c = COATS[coat] || COATS.caramelo;
  return { ...PALETTE, B: c.B, D: c.D, C: c.C };
}

// Quita filas y columnas vacías (útil para mostrar accesorios sueltos)
export function trimRows(rows) {
  const r = rows.map((x) => (typeof x === "string" ? x : x.join("")));
  const filled = r.filter((x) => /[^.]/.test(x));
  let min = Infinity;
  let max = -1;
  filled.forEach((x) => {
    for (let i = 0; i < x.length; i++) if (x[i] !== ".") { min = Math.min(min, i); max = Math.max(max, i); }
  });
  return filled.map((x) => x.slice(min, max + 1));
}

const BONE = [".KK...KK.", "KWWKKKWWK", ".KWWWWWK.", "KWWKKKWWK", ".KK...KK."];

export const ICONS = {
  heart: [".KK.KK.", "KWRKRRK", "KRRRRRK", ".KRRRK.", "..KRK..", "...K..."],
  bone: BONE,
  goldbone: BONE.map((r) => r.replace(/W/g, "Y")),
  poop: ["...KK...", "..KMMK..", "..KMmK..", ".KMMMMK.", ".KMmMMK.", "KMMMMmMK", "KKKKKKKK"],
  coin: ["..KKK..", ".KYYYK.", "KYYWYOK", "KYYWYOK", "KYYWYOK", ".KOOOK.", "..KKK.."],
  meat: ["....KKK.", "...KOOOK", "..KOOYOK", "..KOOOOK", ".KKOOOK.", "KWK.KK..", "KWWK....", ".KK....."],
  ball: ["..KKKK..", ".KRRWWK.", "KRRRWWWK", "KRRRWWWK", "KLLLYYYK", "KLLLYYYK", ".KLLYYK.", "..KKKK.."],
  bubbles: ["....KK..", "...KWLK.", ".KK.KK..", "KWLK....", "KLLK.KK.", ".KK.KWLK", "....KLLK", ".....KK."],
  moon: ["..KKKK..", ".KYYK...", "KYYK....", "KYYK....", "KYYK....", "KYYYK...", ".KYYYKKK", "..KKKK.."],
  sun: ["..YYYY..", ".YYYYYY.", "YYWWYYYY", "YYWYYYYY", "YYYYYYYY", "YYYYYYOY", ".YYYYOO.", "..YOOO.."],
  gamepad: [".KKKKKKKK.", "KGGGGGGGGK", "KGWGGGGRGK", "KWWWGGRGRK", "KGWGGGGRGK", "KGGKKKKGGK", ".KK....KK."],
  star: ["...K...", "..KYK..", "KKKYKKK", "KYYYYYK", ".KYYYK.", ".KYKYK.", "KK...KK"],
  cloud: ["....WWW.....", "..WWWWWWW...", ".WWWWWWWWWW.", "WWWWWWWWWWWW"],
};
