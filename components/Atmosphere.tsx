"use client";

import { useEffect, useRef } from "react";

export default function Atmosphere() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let tx = innerWidth / 2, ty = innerHeight / 2, gx = tx, gy = ty;
    let W = 0, H = 0, frame = 0;
    let parts: { x: number; y: number; vx: number; vy: number; r: number; z: number }[] = [];

    const resize = () => {
      if (canvas.clientWidth === W) return; // abaikan perubahan tinggi aja
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, Math.max(38, (innerWidth * innerHeight) / 17000)));
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.4 + 0.4,
        z: Math.random() * 0.8 + 0.2,
      }));
    };

    const draw = () => {
      gx += (tx - gx) * 0.08;
      gy += (ty - gy) * 0.08;
      glowRef.current!.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      ctx.clearRect(0, 0, W, H);

      for (const p of parts) {
        if (!reduce) {
          p.x += p.vx * p.z * 1.4;
          p.y += p.vy * p.z * 1.4;
          const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy);
          if (d < 260 && d > 1) {
            p.x += (dx / d) * 0.12;
            p.y += (dy / d) * 0.12;
          }
        }
        if (p.x < -20) p.x = W + 20;
        if (p.x > W + 20) p.x = -20;
        if (p.y < -20) p.y = H + 20;
        if (p.y > H + 20) p.y = -20;
      }

      parts.forEach((a, i) => {
        for (const b of parts.slice(i + 1)) {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d >= 140) continue;
          const alpha = (1 - d / 140) * 0.22 * Math.min(a.z, b.z);
          ctx.strokeStyle = `rgba(143,179,255,${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(190,215,255,${(0.35 + a.z * 0.5).toFixed(2)})`;
        ctx.arc(a.x, a.y, a.r * a.z + 0.4, 0, Math.PI * 2);
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      root.style.setProperty("--px", `${((tx / innerWidth - 0.5) * 40).toFixed(2)}px`);
    };
  const desktop = matchMedia("(pointer: fine)").matches;
const scroll = () => {
  if (desktop) root.style.setProperty("--sy", String(scrollY));
};

    resize();
    draw();
    scroll();
    addEventListener("resize", resize);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <div ref={rootRef} className="atmos" aria-hidden>
      <div className="grid-bg" />
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <div className="orb orb-c" />
      <div className="sweep" />
      <canvas ref={canvasRef} />
      <div ref={glowRef} className="glow" />
      <div className="vignette" />
    </div>
  );
}