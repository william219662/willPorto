
"use client";

import { useEffect, useRef } from "react";
import { certificates } from "@/data/portfolio";

const SPEED = 40; // kecepatan jalan ke kiri (px per detik)

type Cert = (typeof certificates)[number];

function Card({ c, link }: { c: Cert; link?: boolean }) {
  const isPdf = /\.pdf(?:$|[?#])/i.test(c.url);
  const content = (
    <>
      <div className="cert-art">
        {c.image ? (
          <img src={c.image} alt={c.title} draggable={false} />
        ) : isPdf ? (
          <iframe
            src={`${c.url}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            title={c.title}
            tabIndex={-1}
            loading="lazy"
          />
        ) : (
          <div className="seal">
            <span>{c.badge}</span>
          </div>
        )}
      </div>
      <div className="cert-body">
        <span className="cert-y">{c.year}</span>
        <h3 className="cert-t">{c.title}</h3>
        <span className="cert-i">{c.issuer}</span>
        {link && c.url && <span className="cert-v">View certificate ↗</span>}
      </div>
    </>
  );

  return link && c.url ? (
    <a href={c.url} target="_blank" rel="noopener noreferrer" className="cert">
      {content}
    </a>
  ) : (
    <article className="cert">{content}</article>
  );
}

export default function Certificates() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  // Ulangi daftar supaya cukup lebar, lalu gandakan untuk looping
  const set = Array.from({ length: Math.ceil(6 / certificates.length) }, () => certificates).flat();

  useEffect(() => {
    const box = viewport.current!;
    const row = track.current!;
    const base = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : SPEED;
    let offset = 0, velocity = base, last = performance.now(), frame = 0;
    let dragging = false, x = 0, moved = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!dragging) {
        // setelah dilempar, meluncur lalu kembali ke kecepatan awal
        velocity = base + (velocity - base) * Math.exp(-dt * 2.2);
        offset += velocity * dt;
      }

      const width = row.scrollWidth / 2;
      if (width) offset = ((offset % width) + width) % width;
      row.style.transform = `translate3d(${-offset}px, 0, 0)`;
      frame = requestAnimationFrame(tick);
    };

    const down = (e: PointerEvent) => {
      dragging = true;
      x = e.clientX;
      moved = e.timeStamp;
      velocity = 0;
      box.setPointerCapture(e.pointerId);
    };

    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - x;
      const dt = Math.max(e.timeStamp - moved, 8) / 1000;
      x = e.clientX;
      moved = e.timeStamp;
      offset -= dx;
      velocity = Math.max(-2500, Math.min(2500, -dx / dt));
    };

    const up = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (e.timeStamp - moved > 80) velocity = 0;
    };

    const wheel = (e: WheelEvent) => {
      const dx = e.shiftKey ? e.deltaX || e.deltaY : e.deltaX;
      if (Math.abs(dx) <= (e.shiftKey ? 0 : Math.abs(e.deltaY))) return;
      e.preventDefault();
      offset += dx;
      velocity = Math.max(-2500, Math.min(2500, dx * 12));
    };

    const boost = () => {
      velocity = 1200;
    };

    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    box.addEventListener("wheel", wheel, { passive: false });
    box.addEventListener("dblclick", boost);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
      box.removeEventListener("wheel", wheel);
      box.removeEventListener("dblclick", boost);
    };
  }, []);

  return (
    <div>
      <div ref={viewport} className="marquee">
        <div ref={track} className="marquee-track">
          {[...set, ...set].map((c, i) => (
            <div key={i} className="marquee-item" aria-hidden={i >= certificates.length}>
              <Card c={c} />
            </div>
          ))}
        </div>
      </div>

      <button type="button" className="btn more" onClick={() => dialog.current?.showModal()}>
        View all →
      </button>

      <dialog
        ref={dialog}
        className="cert-modal"
        data-lenis-prevent
        aria-label="Daftar sertifikat"
        onClick={(e) => {
          if (e.target !== e.currentTarget) return;
          const box = e.currentTarget.getBoundingClientRect();
          const outside =
            e.clientX < box.left || e.clientX > box.right ||
            e.clientY < box.top || e.clientY > box.bottom;
          if (outside) e.currentTarget.close();
        }}
      >
        <button type="button" className="btn" onClick={() => dialog.current?.close()}>
          ← Kembali
        </button>
        <h3>Semua sertifikat</h3>
        <div className="certs">
          {certificates.map((c) => <Card key={c.title} c={c} link />)}
        </div>
      </dialog>
    </div>
  );
}