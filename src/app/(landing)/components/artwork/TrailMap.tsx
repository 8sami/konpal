const contours = [0, 1, 2, 3, 4, 5];

/** Contour lines of two hills. */
export function TrailMap() {
  return (
    <svg
      aria-hidden="true"
      className="trail-map"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1440 800"
    >
      {contours.map((ring) => (
        <path
          className="contour"
          d="M-230 -10C-240 -150 -90 -210 60 -190C200 -172 270 -80 236 40C204 150 60 200 -70 176C-170 158 -224 90 -230 -10Z"
          key={`a${ring}`}
          transform={`translate(250 330) scale(${0.35 + ring * 0.36})`}
        />
      ))}
      {contours.map((ring) => (
        <path
          className="contour"
          d="M-210 20C-220 -110 -110 -190 40 -176C190 -160 250 -40 214 70C180 170 30 206 -90 170C-170 146 -206 100 -210 20Z"
          key={`b${ring}`}
          transform={`translate(1180 500) scale(${0.3 + ring * 0.34})`}
        />
      ))}
    </svg>
  );
}

/** The path that joins the two pins, drawn above the text of each stop. */
export function TrailPath() {
  return (
    <svg aria-hidden="true" className="trail-path" viewBox="0 0 1280 260">
      <path d="M-240 96C-150 60 -70 36 36 36C220 36 300 -36 460 -6C640 28 580 212 716 212C860 212 900 60 1060 72C1180 80 1280 150 1520 40" />
    </svg>
  );
}

/** A marker on the trail: a leaf once trees stand there, a ring before that. */
export function TrailPin({ planted = false }: { planted?: boolean }) {
  return (
    <svg aria-hidden="true" className="trail-pin" viewBox="0 0 64 64">
      <circle className={planted ? "pin-planted" : "pin-next"} cx="32" cy="32" r="27" />
      {planted ? (
        <path className="pin-leaf" d="M22 46C14 32 24 20 42 16C46 34 38 48 22 46ZM20 50L34 30" />
      ) : (
        <circle className="pin-seed" cx="32" cy="32" r="8" />
      )}
    </svg>
  );
}
