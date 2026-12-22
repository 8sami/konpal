const roots = [
  "M600 0C596 70 604 130 600 250",
  "M600 30C560 90 470 96 380 120C290 144 214 170 200 250",
  "M600 30C640 90 730 96 820 120C910 144 986 170 1000 250",
];

const rootlets = [
  "M600 90C580 110 566 130 562 168",
  "M600 120C622 140 634 158 636 196",
  "M480 98C476 128 456 146 450 186",
  "M330 136C340 162 330 184 336 212",
  "M716 96C726 128 742 142 750 184",
  "M872 138C862 164 872 186 866 214",
  "M254 172C236 180 176 178 140 206",
  "M946 172C964 180 1024 178 1060 206",
];

/** Roots that run from the sprout down to the three principles. */
export function Roots() {
  return (
    <svg aria-hidden="true" className="roots" viewBox="0 0 1200 260">
      {roots.map((root) => (
        <path className="root" d={root} key={root} pathLength={1} />
      ))}
      {rootlets.map((root) => (
        <path className="rootlet" d={root} key={root} pathLength={1} />
      ))}
      {[200, 600, 1000].map((x) => (
        <circle className="root-tip" cx={x} cy={250} key={x} r={7} />
      ))}
    </svg>
  );
}

const stones = [
  "M40 120C60 96 110 100 118 126C120 150 60 156 44 146C34 140 34 130 40 120Z",
  "M1290 210C1320 186 1380 194 1386 224C1384 250 1310 254 1294 240C1284 230 1284 220 1290 210Z",
  "M250 420C266 402 306 406 310 426C310 444 262 448 252 440C246 434 246 428 250 420Z",
  "M1130 470C1140 458 1168 462 1170 474C1168 488 1138 490 1132 484C1128 480 1128 474 1130 470Z",
  "M96 330C104 320 126 322 128 334C126 346 104 346 98 342C94 338 94 334 96 330Z",
];

export function SoilStones() {
  return (
    <svg
      aria-hidden="true"
      className="soil-stones"
      preserveAspectRatio="xMidYMin slice"
      viewBox="0 0 1440 560"
    >
      {stones.map((stone) => (
        <path d={stone} key={stone} />
      ))}
    </svg>
  );
}
