"use client";

import { useEffect, useRef, useState } from "react";

const SPEED = 70; // kecepatan teks (unit per detik), ubah sesuka hati
const LABEL = "RESEP POPULER" + "\u00A0".repeat(8);

// Garis atas area putih, mengikuti desain (lebar 1728)
const EDGE =
  "M0,92 C80,52 180,28 270,28 C360,28 420,55 475,95 C520,127 575,137 640,137 " +
  "C830,137 1030,57 1190,57 C1265,57 1310,70 1345,93 C1390,125 1440,149 1510,149 " +
  "C1590,149 1660,128 1728,93";

// Jalur teks: sejajar dengan garis di atas (turun 80), dilebihkan di kiri dan kanan
const TEXT_PATH =
  "M-218,229 C-150,229 -80,212 0,172 C80,132 180,108 270,108 " +
  "C360,108 420,135 475,175 C520,207 575,217 640,217 " +
  "C830,217 1030,137 1190,137 C1265,137 1310,150 1345,173 " +
  "C1390,205 1440,229 1510,229 C1590,229 1660,208 1728,173 " +
  "C1800,135 1880,108 1960,108";

const textStyle = {
  fontFamily: "Ysabeau, Optima, Candara, serif",
  fontSize: 52,
  fontWeight: 700,
  letterSpacing: 1,
};

export default function HeroWave() {
  const pathRef = useRef(null);
  const measureRef = useRef(null);
  const textPathRef = useRef(null);
  const [size, setSize] = useState({ unit: 0, copies: 6 });

  // Ukur panjang satu "RESEP POPULER" supaya perulangannya mulus
  useEffect(() => {
    let active = true;
    const measure = () => {
      if (!active || !measureRef.current || !pathRef.current) return;
      const unit = measureRef.current.getComputedTextLength();
      if (!unit) return;
      const copies = Math.ceil(pathRef.current.getTotalLength() / unit) + 2;
      setSize({ unit, copies });
    };
    measure();
    document.fonts?.ready.then(measure); // ukur ulang setelah font dimuat
    return () => {
      active = false;
    };
  }, []);

  // Animasi berjalan terus
  useEffect(() => {
    if (!size.unit) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame;
    let last;
    let pos = 0;

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      if (last === undefined) last = now;
      if (now - last < 32) return; // cukup sekitar 30 fps
      pos = (pos + (Math.min(now - last, 100) / 1000) * SPEED) % size.unit;
      textPathRef.current?.setAttribute("startOffset", -pos);
      last = now;
    };

    // jalan hanya saat gelombang terlihat di layar
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = undefined;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(pathRef.current.ownerSVGElement);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [size.unit]);

  return (
    <div className="pointer-events-none absolute bottom-0 left-1/2 w-[max(100%,900px)] -translate-x-1/2">
      <svg
        viewBox="0 0 1728 250"
        className="block h-auto w-full"
        role="img"
        aria-label="Resep populer"
      >
        {/* bayangan tipis tanpa filter */}
        <path d={EDGE} fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="8" />
        <path d={`${EDGE} L1728,250 L0,250 Z`} fill="#ffffff" />
        <path ref={pathRef} id="populerWave" d={TEXT_PATH} fill="none" />

        {/* teks tak terlihat, hanya untuk mengukur */}
        <text ref={measureRef} style={textStyle} visibility="hidden">
          {LABEL}
        </text>

        <text style={textStyle} fill="#000000" aria-hidden="true">
          <textPath ref={textPathRef} href="#populerWave">
            {LABEL.repeat(size.copies)}
          </textPath>
        </text>
      </svg>
    </div>
  );
}