const shapes = {
  rolling:
    "M0 92C130 40 250 34 400 62C560 92 690 128 860 104C1030 80 1130 18 1290 26C1360 30 1410 48 1440 62V200H0Z",
  gentle: "M0 60C180 104 330 118 520 92C720 64 860 30 1040 44C1210 58 1330 100 1440 84V200H0Z",
  dip: "M0 40C170 26 300 52 470 86C640 120 800 124 960 92C1120 60 1270 24 1440 46V200H0Z",
} as const;

type TreeKind = "round" | "tall" | "bush" | "fir";
type TreeTone = "forest" | "leaf" | "moss" | "marigold" | "cream";

type PaperTree = {
  x: number;
  y: number;
  size: number;
  kind: TreeKind;
  tone: TreeTone;
};

const crowns: Record<TreeKind, string> = {
  round:
    "M0-34C-20-32-36-44-34-62C-50-70-50-92-34-98C-34-118-10-126 0-114C12-126 34-116 34-98C50-92 50-70 34-62C36-44 20-32 0-34Z",
  tall: "M0-22C-22-26-28-58-24-88C-20-118-8-142 0-150C8-142 20-118 24-88C28-58 22-26 0-22Z",
  bush: "M-52 4C-66-20-46-40-30-34C-28-58 4-62 10-42C28-56 50-40 44-22C62-20 62 0 54 4Z",
  fir: "M0-150C8-124 20-110 30-102C24-100 20-100 16-100C22-80 34-66 44-58C36-56 30-56 24-57C28-40 38-28 50-20C20-12-20-12-50-20C-38-28-28-40-24-57C-30-56-36-56-44-58C-34-66-22-80-16-100C-20-100-24-100-30-102C-20-110-8-124 0-150Z",
};

function PaperTreeShape({ x, y, size, kind, tone }: PaperTree) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path className={`paper-tree paper-tree-${tone}`} d={crowns[kind]} />
      {kind === "bush" ? null : (
        <path
          className="paper-tree-vein"
          d={
            kind === "round"
              ? "M0 8V-84M0-52L-16-70M0-62L16-80"
              : "M0 8V-118M0-46L-12-62M0-64L12-80"
          }
        />
      )}
    </g>
  );
}

const woods: PaperTree[] = [
  { x: 40, y: 82, size: 0.62, kind: "fir", tone: "leaf" },
  { x: 98, y: 66, size: 0.86, kind: "round", tone: "forest" },
  { x: 156, y: 56, size: 0.6, kind: "bush", tone: "marigold" },
  { x: 205, y: 50, size: 0.8, kind: "tall", tone: "moss" },
  { x: 262, y: 48, size: 0.55, kind: "fir", tone: "forest" },
  { x: 318, y: 54, size: 0.7, kind: "bush", tone: "leaf" },
  { x: 1002, y: 88, size: 0.6, kind: "bush", tone: "moss" },
  { x: 1062, y: 74, size: 0.72, kind: "tall", tone: "forest" },
  { x: 1120, y: 58, size: 0.9, kind: "round", tone: "leaf" },
  { x: 1184, y: 42, size: 0.62, kind: "bush", tone: "marigold" },
  { x: 1240, y: 34, size: 0.84, kind: "fir", tone: "forest" },
  { x: 1300, y: 34, size: 0.64, kind: "round", tone: "moss" },
  { x: 1358, y: 40, size: 0.8, kind: "tall", tone: "leaf" },
  { x: 1412, y: 58, size: 0.7, kind: "bush", tone: "forest" },
];

/**
 * The rolling top edge of a section. It takes the page colour of the section
 * it sits in and rises over the one before it.
 */
export function Ridge({
  shape = "rolling",
  trees,
}: {
  shape?: keyof typeof shapes;
  trees?: "both" | "left";
}) {
  return (
    <svg aria-hidden="true" className="ridge" viewBox="0 0 1440 130">
      {woods
        .filter((tree) => trees === "both" || (trees && tree.x < 700))
        .map((tree) => (
          <PaperTreeShape key={tree.x} {...tree} />
        ))}
      <path className="ridge-ground" d={shapes[shape]} />
    </svg>
  );
}

/** The far hill, behind the hero tree. */
export function FarHill() {
  return (
    <svg
      aria-hidden="true"
      className="hero-hills"
      preserveAspectRatio="xMidYMax slice"
      viewBox="0 0 1440 300"
    >
      <path
        className="hill-far"
        d="M0 120C160 60 320 70 500 120C680 168 820 150 980 96C1140 44 1310 60 1440 104V300H0Z"
      />
      <g transform="translate(470 96)">
        {woods
          .filter((tree) => tree.x < 700)
          .map((tree) => (
            <PaperTreeShape key={tree.x} {...tree} y={tree.y + 44} />
          ))}
      </g>
    </svg>
  );
}

/** The near hill, which hides the foot of the hero tree. */
export function NearHill() {
  return (
    <svg
      aria-hidden="true"
      className="hero-hills"
      preserveAspectRatio="xMidYMax slice"
      viewBox="0 0 1440 300"
    >
      <path
        className="hill-near"
        d="M0 188C170 150 330 168 520 196C720 224 860 166 1040 142C1200 122 1330 140 1440 168V300H0Z"
      />
    </svg>
  );
}
