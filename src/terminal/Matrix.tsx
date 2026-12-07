"use client";

import { useEffect, useRef } from "react";

/** Falling-glyph overlay. Colours follow the active theme. Respects reduced motion. */
export default function Matrix({ onStop }: { onStop: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onStop();
      return;
    }
    const style = getComputedStyle(document.documentElement);
    const color = style.getPropertyValue("--t-ok").trim() || "#00ff41";
    const bg = style.getPropertyValue("--t-bg").trim() || "#000";
    const glyphs = "アイウエオカキクケコサシスセソ01{}<>/=;ΣΩλπ";
    let raf = 0;
    let cols = 0;
    let drops: number[] = [];
    let size = 16;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      size = Math.max(12, Math.round(r.width / 70));
      cols = Math.ceil(r.width / size);
      drops = Array.from({ length: cols }, () => Math.random() * -40);
    };
    resize();
    window.addEventListener("resize", resize);

    let last = 0;
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 50) return;
      last = t;
      const { width, height } = canvas.getBoundingClientRect();
      ctx.fillStyle = bg + "22";
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = color;
      ctx.font = `${size}px monospace`;
      for (let i = 0; i < cols; i++) {
        ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], i * size, drops[i] * size);
        if (drops[i] * size > height && Math.random() > 0.96) drops[i] = 0;
        drops[i]++;
      }
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [onStop]);

  return <canvas ref={ref} className="matrix-canvas" aria-hidden="true" onClick={onStop} />;
}
