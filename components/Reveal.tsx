"use client";

import { useEffect } from "react";

// Elemen muncul sekali saat pertama terlihat, setelah itu diam.
export default function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = document.querySelectorAll<HTMLElement>(
      ".hero > div:first-child > *, .hero > .portrait-wrap, section:not(.hero) > :not(.contact-glow)",
    );

    const io = new IntersectionObserver((entries) => {
      let order = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        io.unobserve(el);
        el.style.opacity = "";
        el.animate(
          [{ opacity: 0, translate: "0 28px" }, { opacity: 1, translate: "0 0" }],
          {
            duration: 800,
            delay: order++ * 100,
            easing: "cubic-bezier(.2,.7,.2,1)",
            fill: "backwards",
          },
        );
      });
    });

    items.forEach((el) => {
      el.style.opacity = "0";
      io.observe(el);
    });

    return () => {
      io.disconnect();
      items.forEach((el) => (el.style.opacity = ""));
    };
  }, []);

  return null;
}