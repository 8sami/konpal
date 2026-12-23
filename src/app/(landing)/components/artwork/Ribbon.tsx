"use client";

import { useEffect, useRef } from "react";

const COPIES = 8;

/** Konpal's tagline on a ribbon that winds along as the page scrolls. */
export function Ribbon({ label, text }: { label: string; text: string }) {
  const root = useRef<SVGSVGElement>(null);
  const words = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    function move() {
      frame = 0;
      const box = root.current?.getBoundingClientRect();
      if (!box || box.bottom < 0 || box.top > window.innerHeight) return;
      const progress = (window.innerHeight - box.top) / window.innerHeight;
      words.current?.setAttribute("startOffset", `${-420 + progress * 280}`);
    }

    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(move);
    }

    move();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg aria-label={label} className="ribbon" ref={root} role="img" viewBox="0 0 1440 360">
      <path
        className="ribbon-band"
        d="M-60 210C120 60 300 70 460 190C620 310 780 330 940 190C1100 50 1300 60 1500 200"
        id="ribbon-line"
      />
      <text className="ribbon-text" dy="13">
        <textPath href="#ribbon-line" ref={words} startOffset="-280">
          {text.repeat(COPIES)}
        </textPath>
      </text>
    </svg>
  );
}
