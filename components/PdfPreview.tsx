"use client";

import { useEffect, useState } from "react";

const cache = new Map<string, Promise<string>>();

async function toImage(url: string) {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
    import.meta.url,
  ).toString();

const doc = await pdfjs.getDocument({ url: encodeURI(url) }).promise;
  const page = await doc.getPage(1);
  const viewport = page.getViewport({ scale: 640 / page.getViewport({ scale: 1 }).width });
  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  await page.render({ canvas, canvasContext: canvas.getContext("2d")!, viewport }).promise;
  return canvas.toDataURL("image/png");
}

export default function PdfPreview({ url, title }: { url: string; title: string }) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    if (!cache.has(url)) cache.set(url, toImage(url));
    cache.get(url)!.then(setSrc).catch(console.error);
  }, [url]);

  return src ? <img src={src} alt={title} draggable={false} /> : <span>Memuat…</span>;
}