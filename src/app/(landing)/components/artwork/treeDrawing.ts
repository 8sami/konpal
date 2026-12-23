/**
 * Draws Konpal's tree: one leaf per tree the organisation hopes to plant.
 * The crown is a set of foliage clumps, each on its own canvas so CSS can sway
 * it without redrawing thousands of leaves.
 */

export const TREE_SIZE = { width: 1000, height: 960 } as const;

export type Clump = {
  x: number;
  y: number;
  rx: number;
  ry: number;
  /** 0 is behind the branches, 1 is in front of them. */
  depth: 0 | 1;
};

export const clumps: Clump[] = [
  { x: 500, y: 190, rx: 190, ry: 125, depth: 0 },
  { x: 300, y: 270, rx: 170, ry: 120, depth: 0 },
  { x: 710, y: 270, rx: 175, ry: 120, depth: 0 },
  { x: 160, y: 420, rx: 135, ry: 95, depth: 0 },
  { x: 850, y: 420, rx: 130, ry: 95, depth: 0 },
  { x: 505, y: 350, rx: 200, ry: 120, depth: 1 },
  { x: 285, y: 430, rx: 165, ry: 100, depth: 1 },
  { x: 735, y: 435, rx: 165, ry: 100, depth: 1 },
  { x: 395, y: 135, rx: 130, ry: 80, depth: 1 },
  { x: 640, y: 150, rx: 130, ry: 85, depth: 1 },
  { x: 165, y: 540, rx: 105, ry: 62, depth: 1 },
  { x: 850, y: 535, rx: 110, ry: 62, depth: 1 },
];

/** Room around a clump for leaves that stick out of it. */
export const CLUMP_BLEED = 34;

const leafTones = ["#16351a", "#1c4220", "#245127", "#2f6431", "#437f42"];
const plantedTones = ["#f3c04b", "#f8d272", "#fbe39c"];

/** Small seeded generator: the tree is the same on every visit. */
function createRandom(seed: number) {
  let state = seed;

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Shares a whole number out over the clumps by area, with nothing lost. */
function shareByArea(total: number) {
  const areas = clumps.map((clump) => clump.rx * clump.ry);
  const sum = areas.reduce((a, b) => a + b, 0);
  let passed = 0;
  let given = 0;

  return areas.map((area) => {
    passed += area;
    const upTo = Math.round((passed / sum) * total);
    const share = upTo - given;
    given = upTo;
    return share;
  });
}

function leafPath(length: number) {
  const path = new Path2D();
  path.moveTo(0, 0);
  path.quadraticCurveTo(length * 0.42, -length * 0.42, length, 0);
  path.quadraticCurveTo(length * 0.42, length * 0.42, 0, 0);
  return path;
}

export function drawClump(
  canvas: HTMLCanvasElement,
  index: number,
  { goal, planted, scale }: { goal: number; planted: number; scale: number },
) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const clump = clumps[index];
  const width = (clump.rx + CLUMP_BLEED) * 2;
  const height = (clump.ry + CLUMP_BLEED) * 2;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);

  const plantedHere = shareByArea(Math.min(planted, goal))[index];
  const greenHere = shareByArea(goal)[index] - plantedHere;
  const random = createRandom(97 + index * 131);
  const green = leafPath(23);
  const golden = leafPath(27);

  function place(edge: number) {
    const angle = random() * Math.PI * 2;
    const lobes = 1 + 0.09 * Math.sin(angle * 5 + index * 1.7);
    const reach = random() ** edge * lobes;
    return {
      x: Math.cos(angle) * reach,
      y: Math.sin(angle) * reach,
      angle,
    };
  }

  function paint(
    path: Path2D,
    spot: { x: number; y: number; angle: number },
    tone: string,
    size: number,
  ) {
    context!.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
    context!.translate(spot.x * clump.rx, spot.y * clump.ry);
    context!.rotate(Math.atan2(spot.y * clump.ry + 40, spot.x * clump.rx) + (random() - 0.5) * 2);
    context!.scale(size, size);
    context!.fillStyle = tone;
    context!.fill(path);
  }

  const greens = Array.from({ length: greenHere }, () => place(0.5));
  // Lower leaves first, so the lit upper ones lie on top like shingles.
  greens.sort((a, b) => b.y - a.y);

  for (const spot of greens) {
    const light = 0.5 - spot.y * 0.42 - spot.x * 0.2 + (random() - 0.5) * 0.5;
    const step = Math.floor(light * leafTones.length);
    const tone = leafTones[Math.max(0, Math.min(leafTones.length - 1, step))];
    paint(green, spot, tone, 0.75 + random() * 0.45);
  }

  for (let i = 0; i < plantedHere; i++) {
    const tone = plantedTones[Math.floor(random() * plantedTones.length)];
    paint(golden, place(0.55), tone, 0.8 + random() * 0.4);
  }
}
