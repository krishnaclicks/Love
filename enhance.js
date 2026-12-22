// ===== DECORATIONS (images/decor) and the one centre bouquet (images/bouquet.png) =====
const DECOR = [
  // [where, image path, how many, extra class]
  ["#bday", "images/decor/1-rabbit.png", 2],
  ["#moments", "images/decor/2-beach.jpg", 1], // placed just above the beach section
  ["#relive", "images/decor/3-icecream.png", 2],
  ["#reasons", "images/bouquet.png", 1, "bouquet"],
  ["#promises", "images/decor/5-butterflies.png", 2, "wings"],
  ["#wish", "images/decor/6-cute.webp", 2],
];
// Each set sits in its own row, so it never covers content
DECOR.forEach(([where, src, count, extra]) => {
  const row = document.createElement("div");
  row.className = "decor-row " + (extra || "");
  row.setAttribute("aria-hidden", "true");
  const target = document.querySelector(where);
  where == "#moments" ? target.before(row) : target.append(row);
  for (let i = 0; i < count; i++) {
    const img = new Image();
    img.alt = "";
    img.className = "decor";
    img.src = src;
    img.onerror = () => img.remove();
    row.append(img);
  }
});

// Letter-by-letter handwriting; returns how long it takes (ms)
function writeGreeting(el) {
  const text = el.textContent.trim();
  el.setAttribute("aria-label", text);
  el.textContent = "";
  let n = 0;
  const [first, second, ...rest] = text.split(" ");
  [`${first} ${second}`, rest.join(" ")].forEach((line) => {
    const row = document.createElement("span");
    row.className = "line";
    row.setAttribute("aria-hidden", "true");
    for (const ch of line) {
      const s = document.createElement("span");
      s.textContent = ch;
      s.className = "ch";
      if (ch != " ") s.style.animationDelay = n++ * 0.22 + "s";
      row.append(s);
    }
    el.append(row);
  });
  return n * 220 + 700;
}

// Flying butterflies
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = document.createElement("div");
  layer.id = "butterflies";
  layer.setAttribute("aria-hidden", "true");
  document.body.append(layer);
  const wing =
    '<svg viewBox="0 0 20 32"><path d="M20 15C14 1 1 0 2 9c1 7 9 8 18 7C8 17 4 22 7 27c4 6 11 0 13-10z"/></svg>';
  let mouse = null,
    idle;
  addEventListener("pointermove", (e) => {
    mouse = [e.clientX, e.clientY];
    clearTimeout(idle);
    idle = setTimeout(() => (mouse = null), 2500);
  });
  const reset = (b) => {
    b.x = Math.random() * innerWidth;
    b.y = Math.random() * innerHeight;
    b.a = Math.random() * 6.28;
    b.speed = 0.5 + Math.random() * 0.7;
    b.age = 0;
    b.life = 9000 + Math.random() * 9000;
  };
  const list = Array.from({ length: innerWidth < 600 ? 4 : 7 }, (_, i) => {
    const el = document.createElement("div");
    el.className = "bf " + (i % 2 ? "blue" : "pink");
    el.innerHTML = `<span>${wing}</span><span>${wing}</span>`;
    el.style.setProperty("--flap", 0.28 + Math.random() * 0.2 + "s");
    el.style.setProperty("--size", 28 + Math.random() * 16 + "px");
    layer.append(el);
    const b = { el, follow: i < 3, i };
    reset(b);
    b.age = i * 1200;
    return b;
  });
  let last = performance.now();
  requestAnimationFrame(function fly(t) {
    const dt = Math.min(50, t - last),
      k = dt / 16.7;
    last = t;
    for (const b of list) {
      b.age += dt;
      b.a += (Math.random() - 0.5) * 0.16 * k + Math.sin(t / 1500 + b.i * 2) * 0.008 * k;
      if (b.follow && mouse) {
        const dx = mouse[0] + (b.i - 1) * 45 - b.x,
          dy = mouse[1] - 35 - b.y;
        if (Math.hypot(dx, dy) > 40) {
          const turn = Math.atan2(dy, dx) - b.a;
          b.a += Math.atan2(Math.sin(turn), Math.cos(turn)) * 0.04 * k;
        }
      }
      b.x += Math.cos(b.a) * b.speed * k;
      b.y += (Math.sin(b.a) * b.speed + Math.sin(t / 220 + b.i) * 0.35) * k;
      if (b.age > b.life || b.x < -50 || b.y < -50 || b.x > innerWidth + 50 || b.y > innerHeight + 50) reset(b);
      b.el.style.opacity = Math.max(0, Math.min(1, b.age / 1500, (b.life - b.age) / 1500)) * 0.75;
      b.el.style.transform = `translate3d(${b.x}px,${b.y}px,0) rotate(${Math.cos(b.a) * 22}deg)`;
    }
    requestAnimationFrame(fly);
  });
})();
