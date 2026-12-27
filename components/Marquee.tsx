"use client";

import { useEffect, useRef, type ReactNode } from "react";

const SPEED = 40; // kecepatan jalan ke kiri (px per detik)
const clamp = (v: number) => Math.max(-2500, Math.min(2500, v));

// Barisan berjalan. render(index, isClone) menggambar satu kartu.
export function Marquee({ count, render }: { count: number; render: (i: number, clone: boolean) => ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const set = Array.from({ length: count * Math.ceil(6 / count) }, (_, i) => i % count);

  useEffect(() => {
    const box = viewport.current!;
    const row = track.current!;
    const base = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : SPEED;
    let offset = 0, velocity = base, last = performance.now(), frame = 0;
    let down = false, dragged = false, hover = false, startX = 0, x = 0, movedAt = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!down) {
        const target = hover || box.contains(document.activeElement) ? 0 : base;
        velocity = target + (velocity - target) * Math.exp(-dt * 2.2);
        offset += velocity * dt;
      }
      const width = row.scrollWidth / 2;
      if (width) offset = ((offset % width) + width) % width;
      box.scrollLeft = 0;
      row.style.transform = `translate3d(${-offset}px, 0, 0)`;
      frame = requestAnimationFrame(tick);
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      down = true;
      dragged = false;
      startX = x = e.clientX;
      movedAt = e.timeStamp;
      velocity = 0;
    };
    const onMove = (e: PointerEvent) => {
      hover = e.pointerType === "mouse" && !!(e.target as Element).closest("a");
      if (!down) return;
      // baru dianggap geser kalau sudah lebih dari 6px, supaya klik tetap jalan
      if (!dragged && Math.abs(e.clientX - startX) > 6) {
        dragged = true;
        box.setPointerCapture(e.pointerId);
      }
      if (!dragged) return;
      const dx = e.clientX - x;
      velocity = clamp((-dx / Math.max(e.timeStamp - movedAt, 8)) * 1000);
      offset -= dx;
      x = e.clientX;
      movedAt = e.timeStamp;
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      if (e.timeStamp - movedAt > 80) velocity = 0;
    };
    const onClick = (e: MouseEvent) => {
      if (!dragged || e.detail === 0) return;
      e.preventDefault();
      e.stopPropagation();
    };
    const onLeave = () => { hover = false; };
    const onDrag = (e: Event) => e.preventDefault();
    const onDouble = (e: MouseEvent) => {
      if (!(e.target as Element).closest("a")) velocity = 1200;
    };
    const onWheel = (e: WheelEvent) => {
      const dx = e.shiftKey ? e.deltaX || e.deltaY : e.deltaX;
      if (!dx || (!e.shiftKey && Math.abs(dx) <= Math.abs(e.deltaY))) return;
      e.preventDefault();
      offset += dx;
      velocity = clamp(dx * 12);
    };

    box.addEventListener("pointerdown", onDown);
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);
    box.addEventListener("click", onClick, true);
    box.addEventListener("dragstart", onDrag);
    box.addEventListener("dblclick", onDouble);
    box.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      box.removeEventListener("pointerdown", onDown);
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
      box.removeEventListener("click", onClick, true);
      box.removeEventListener("dragstart", onDrag);
      box.removeEventListener("dblclick", onDouble);
      box.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div ref={viewport} className="marquee">
      <div ref={track} className="marquee-track">
        {[...set, ...set].map((item, i) => (
          <div key={i} className="marquee-item" aria-hidden={i >= count}>
            {render(item, i >= count)}
          </div>
        ))}
      </div>
    </div>
  );
}

// Tombol "View all" beserta popup-nya
export function ViewAll({ title, children }: { title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="btn more" onClick={() => dialog.current?.showModal()}>
        View all →
      </button>
      <dialog
        ref={dialog}
        className="cert-modal"
        data-lenis-prevent
        aria-label={title}
        onClick={(e) => {
          if (e.target !== e.currentTarget) return;
          const r = e.currentTarget.getBoundingClientRect();
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
            e.currentTarget.close();
          }
        }}
      >
        <button type="button" className="btn" onClick={() => dialog.current?.close()}>
          ← Kembali
        </button>
        <h3>{title}</h3>
        {children}
      </dialog>
    </>
  );
}