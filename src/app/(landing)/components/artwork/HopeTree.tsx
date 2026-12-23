"use client";

import { useEffect, useRef } from "react";

import { CLUMP_BLEED, clumps, drawClump, TREE_SIZE, type Clump } from "./treeDrawing";

const branches = [
  "M452 960C470 850 462 760 440 690C405 610 330 560 280 450C330 540 420 580 462 610C470 520 440 380 395 210C455 340 490 440 500 560C520 440 560 320 640 200C590 340 560 470 545 600C600 560 680 530 735 440C700 560 610 620 568 700C552 780 560 860 590 960Z",
  "M440 700C380 650 260 620 170 540C270 600 380 610 500 690L500 780Z",
  "M500 720C620 630 750 610 850 535C770 610 610 660 556 815L500 800Z",
];

function clumpStyle({ x, y, rx, ry }: Clump, index: number) {
  return {
    left: `${((x - rx - CLUMP_BLEED) / TREE_SIZE.width) * 100}%`,
    top: `${((y - ry - CLUMP_BLEED) / TREE_SIZE.height) * 100}%`,
    width: `${(((rx + CLUMP_BLEED) * 2) / TREE_SIZE.width) * 100}%`,
    height: `${(((ry + CLUMP_BLEED) * 2) / TREE_SIZE.height) * 100}%`,
    animationDelay: `${120 + index * 70}ms, ${index * -900}ms`,
  };
}

export function HopeTree({
  goal,
  planted,
  label,
}: {
  goal: number;
  planted: number;
  label: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    let drawnWidth = 0;

    function draw() {
      const width = element!.clientWidth;
      // Phones resize while scrolling: only redraw for a real change.
      if (Math.abs(width - drawnWidth) < 40) return;
      drawnWidth = width;

      const density = Math.min(window.devicePixelRatio || 1, 2);
      const scale = (width / TREE_SIZE.width) * density;
      const canvases = element!.querySelectorAll<HTMLCanvasElement>("canvas");

      for (const canvas of canvases) {
        drawClump(canvas, Number(canvas.dataset.clump), {
          goal,
          planted,
          scale,
        });
      }
      element!.dataset.drawn = "";
    }

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(element);
    return () => observer.disconnect();
  }, [goal, planted]);

  function crown(depth: Clump["depth"]) {
    return clumps.map((clump, index) =>
      clump.depth === depth ? (
        <canvas
          className="hope-tree-clump"
          data-clump={index}
          key={index}
          style={clumpStyle(clump, index)}
        />
      ) : null,
    );
  }

  return (
    <div aria-label={label} className="hope-tree" ref={root} role="img">
      {crown(0)}
      <svg
        aria-hidden="true"
        className="hope-tree-wood"
        viewBox={`0 0 ${TREE_SIZE.width} ${TREE_SIZE.height}`}
      >
        {branches.map((branch) => (
          <path d={branch} key={branch} />
        ))}
      </svg>
      {crown(1)}
    </div>
  );
}
