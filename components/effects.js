export default function initEffects() {

/* Set to a portrait image URL to replace the placeholder. */
const PORTRAIT_SRC = "/profil.jpeg";

(() => {
  // Portrait
  if (PORTRAIT_SRC) {
    const img = document.getElementById("portrait-img");
    img.src = PORTRAIT_SRC; img.hidden = false;
    document.getElementById("portrait-ph").hidden = true;
  }

  // Skills
  const skills = [
    ["JavaScript","devicon-javascript-plain","Language"],
    ["TypeScript","devicon-typescript-plain","Language"],
    ["React","devicon-react-original","Framework"],
    ["Next.js","devicon-nextjs-original","Framework"],
    ["Three.js","devicon-threejs-original","3D / WebGL"],
    ["Tailwind CSS","devicon-tailwindcss-original","Styling"],
    ["Node.js","devicon-nodejs-plain","Runtime"],
    ["Python","devicon-python-plain","Language"],
    ["PostgreSQL","devicon-postgresql-plain","Data"],
    ["Docker","devicon-docker-plain","Infrastructure"],
    ["Git","devicon-git-plain","Workflow"],
    ["Figma","devicon-figma-plain","Design"]
  ];
  const levels = [92,88,95,84,78,86,82,70,74,72,94,80];
  const grid = document.getElementById("skill-grid");
  grid.innerHTML = skills.map(([name, cls, cat], i) => `
    <div class="skill" style="--lvl:${levels[i]}%">
      <div class="skill-icon">
        <i class="${cls} m"></i>
        <span class="c"><i class="${cls} colored"></i></span>
      </div>
      <div>
        <div class="skill-name">${name}</div>
        <div class="skill-meta"><span>${cat}</span><span class="bar"><i></i></span></div>
      </div>
    </div>`).join("");
  grid.querySelectorAll(".skill").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--hx", (e.clientX - r.left) + "px");
      el.style.setProperty("--hy", (e.clientY - r.top) + "px");
    });
  });

  // Reveal on scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("on"); en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".rv, .skills").forEach(el => io.observe(el));

  // Header state
  const header = document.getElementById("top");
  const root = document.documentElement;
  let sy = 0;
  const onScroll = () => {
    sy = window.scrollY;
    header.classList.toggle("scrolled", sy > 40);
    root.style.setProperty("--sy", sy);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Pointer parallax + cursor glow
  const glow = document.getElementById("cursor-glow");
  let tx = window.innerWidth / 2, ty = window.innerHeight / 2, gx = tx, gy = ty;
  let mx = 0;
  window.addEventListener("pointermove", e => {
    tx = e.clientX; ty = e.clientY;
    mx = (e.clientX / window.innerWidth - 0.5) * 40;
    root.style.setProperty("--px", mx.toFixed(2) + "px");
  }, { passive: true });

  // Particle network
  const canvas = document.getElementById("net");
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), parts = [];
  const COUNT = () => Math.round(Math.min(90, Math.max(38, (innerWidth * innerHeight) / 17000)));
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    parts = Array.from({ length: COUNT() }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.4 + 0.4, z: Math.random() * 0.8 + 0.2
    }));
  }
  resize();
  window.addEventListener("resize", resize);

  const LINK = 140;
  function frame() {
    // ease glow toward pointer
    gx += (tx - gx) * 0.08; gy += (ty - gy) * 0.08;
    glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;

    ctx.clearRect(0, 0, W, H);
    const pull = { x: tx, y: ty + sy * 0 };
    for (const p of parts) {
      if (!reduce) {
        p.x += p.vx * p.z * 1.4; p.y += p.vy * p.z * 1.4;
        // gentle attraction to pointer
        const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy);
        if (d < 260 && d > 1) { p.x += dx / d * 0.12; p.y += dy / d * 0.12; }
      }
      if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20;
      if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20;
    }
    for (let i = 0; i < parts.length; i++) {
      const a = parts[i];
      for (let j = i + 1; j < parts.length; j++) {
        const b = parts[j];
        const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 < LINK * LINK) {
          const alpha = (1 - Math.sqrt(d2) / LINK) * 0.22 * Math.min(a.z, b.z);
          ctx.strokeStyle = `rgba(143,179,255,${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    for (const p of parts) {
      ctx.beginPath();
      ctx.fillStyle = `rgba(190,215,255,${(0.35 + p.z * 0.5).toFixed(2)})`;
      ctx.arc(p.x, p.y, p.r * p.z + 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  if (reduce) { parts.forEach(p => { p.vx = p.vy = 0; }); }
  frame();
})();

}
