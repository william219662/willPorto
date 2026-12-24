"use client";

import { useEffect } from "react";
import initEffects from "./effects";

export default function Effects() {
  useEffect(() => {
    const canvas = document.getElementById("net");
    if (!canvas || canvas.dataset.ready) return;
    canvas.dataset.ready = "1";
    initEffects();
  }, []);
  return null;
}
