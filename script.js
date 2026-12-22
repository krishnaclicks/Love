// ===== EDIT YOUR WORDS HERE =====
const TEXT = {
  sorry:
    "I'm sorry for the moments when my words or actions hurt you. Saying sorry cannot undo what happened, and I don't want to make excuses.\n\nYour feelings matter. I should have listened better and understood more.\n\nI'm not asking you to forget. I only hope to show you, through what I do from now on, that I mean it.",
  wish: "I hope your days are full of reasons to smile, that your dreams come true, and that you always feel as special as you are.",
  more: "I promise I will never hurt you like that again. When something is wrong, I will talk to you gently and listen first.",
  secret:
    "You looked closely enough to find this. Thank you. Even on the hard days, you matter to me more than I manage to say.",
  final:
    "I'm sorry for the times I fell short. Thank you for the laughter, the memories and the love. I want to be someone who makes you feel safe and cherished. I love you.",
};
// [caption, date (optional), description (optional)] — one row per photo, memory01 to memory13
const MEMORIES = [
  ["Where it began", "The beginning", "The hello I still think about."],
  ["That first long talk", "", ""],
  ["Your smile", "", "My favourite view."],
  ["A favourite day", "A day to keep", "I would replay it."],
  ["Silly us", "", ""],
  ["Little adventures", "", ""],
  ["Quiet together", "", "No words needed."],
  ["Laughing too hard", "", ""],
  ["A sweet surprise", "", ""],
  ["Just you", "", ""],
  ["Side by side", "Through it all", "Still choosing you."],
  ["Golden moments", "", ""],
  ["More to come", "Tomorrow", "Our next page."],
].map(([cap, date, desc], i) => ({
  src: `images/memory${String(i + 1).padStart(2, "0")}.jpg`,
  cap,
  date,
  desc,
}));
const REASONS = [
  "Your smile brightens ordinary days.",
  "Your kindness is quiet and real.",
  "You make me laugh without trying.",
  "I can be myself with you.",
  "You notice the little things.",
  "Your strength inspires me.",
  "Silence with you feels comfortable.",
  "You care so deeply.",
  "You make me want to grow.",
  "Your voice calms me.",
  "The way you dream about things.",
  "You are you, and that is enough.",
];
const PROMISES = [
  "I will listen to you fully, without interrupting or defending myself.",
  "I will respect your feelings, even when I don't understand them at first.",
  "I will tell you the truth, even when it is hard to say.",
  "I will make time for you, not just give you what is left over.",
  "When I make a mistake, I will own it and change what I do.",
];
const CODE = "24.12.2004"; // unlocks the final surprise
// ===== END OF EDITABLE PART =====

const $ = (s) => document.querySelector(s),
  R = Math.random;
history.scrollRestoration = "manual";
scrollTo(0, 0);
setTimeout(() => $("#loader").classList.add("gone"), 900);

// Missing photos get a labelled placeholder
function photo(m) {
  const i = new Image();
  i.alt = m.cap;
  i.onerror = () => {
    i.onerror = null;
    i.src =
      "data:image/svg+xml," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#3b1760"/><text x="200" y="240" fill="#ff9ccb" font-size="70" text-anchor="middle">♥</text><text x="200" y="300" fill="#fff" font-size="20" text-anchor="middle">Add ${m.src}</text></svg>`,
      );
  };
  i.src = m.src;
  return i;
}
const add = (parent, tag, cls, html = "") => {
  const e = document.createElement(tag);
  e.className = cls;
  e.innerHTML = html;
  $(parent).append(e);
  return e;
};

MEMORIES.forEach((m, i) => {
  const c = add(
    "#grid",
    "button",
    "pola rv",
    `<b>${m.cap}</b><small>${m.date}</small><div>${m.desc}</div>`,
  );
  c.style.setProperty("--r", [-4, 3, -2, 5, -3][i % 5] + "deg");
  c.prepend(photo(m));
  c.onclick = () => {
    show(i);
    $("#light").showModal();
  };
  if (m.date) add("#timeline", "li", "rv", `<b>${m.date}</b><br>${m.cap}`);
  const f = add(
    "#track",
    "figure",
    "slide",
    `<figcaption class="script">${m.cap}</figcaption>`,
  );
  f.prepend(photo(m));
});
REASONS.forEach((r, i) => {
  const c = add(
    "#cards",
    "button",
    "card rv",
    `<span><i>♥</i><i>${r}</i></span>`,
  );
  c.setAttribute("aria-label", "Reason " + (i + 1));
  c.onclick = () => {
    c.classList.toggle("flip");
    c.setAttribute(
      "aria-label",
      c.classList.contains("flip") ? r : "Reason " + (i + 1),
    );
    const b = c.getBoundingClientRect();
    burst(b.x + b.width / 2, b.y + b.height / 2, 25);
  };
});
PROMISES.forEach(
  (p, i) => (add("#plist", "li", "", p).style.transitionDelay = i * 0.9 + "s"),
);

// Lightbox
let cur = 0;
function show(i) {
  cur = (i + 13) % 13;
  const m = MEMORIES[cur],
    p = photo(m);
  p.id = "big";
  p.onclick = () => p.classList.toggle("z");
  $("#big").replaceWith(p);
  $("#cap").textContent = [m.cap, m.date, m.desc].filter(Boolean).join(". ");
}
$("#lp").onclick = () => show(cur - 1);
$("#ln").onclick = () => show(cur + 1);
$("#lx").onclick = () => $("#light").close();
$("#zoom").onclick = () => $("#big").classList.toggle("z");
addEventListener("keydown", (e) => {
  if ($("#light").open) {
    if (e.key == "ArrowLeft") show(cur - 1);
    if (e.key == "ArrowRight") show(cur + 1);
  }
});

// Carousel
let at = 0,
  paused = false,
  x0 = null,
  timer;
function slide(i) {
  at = (i + 13) % 13;
  $("#track").style.transform = `translateX(${-100 * at}%)`;
  clearInterval(timer);
  if (!paused) timer = setInterval(() => slide(at + 1), 3500);
}
$("#prev").onclick = () => slide(at - 1);
$("#next").onclick = () => slide(at + 1);
$("#pause").onclick = (e) => {
  paused = !paused;
  e.target.textContent = paused ? "Play" : "Pause";
  slide(at);
};
$("#car").onpointerdown = (e) => (x0 = e.clientX);
$("#car").onpointerup = (e) => {
  if (x0 !== null && Math.abs(e.clientX - x0) > 40)
    slide(at + (e.clientX < x0 ? 1 : -1));
  x0 = null;
};
slide(0);

// Typing and scroll reveals
function type(el, s, done) {
  let i = 0;
  (function t() {
    el.textContent = s.slice(0, ++i);
    i < s.length
      ? setTimeout(t, /[.!?]/.test(s[i - 1]) ? 350 : 30)
      : done && done();
  })();
}
function watch() {
  const o = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        o.unobserve(e.target);
        const id = e.target.id;
        id == "sorry" || id == "wishtext"
          ? type(e.target, id == "sorry" ? TEXT.sorry : TEXT.wish)
          : e.target.classList.add("on");
        if (id == "love")
          setTimeout(() => {
            const b = $("#love .bigheart").getBoundingClientRect();
            burst(b.x + b.width / 2, b.y + b.height / 2, 160);
          }, 1100);
      }),
    { threshold: 0.15 },
  );
  document
    .querySelectorAll(".rv,.typed,.drop,#plist")
    .forEach((e) => o.observe(e));
}

$("#env").onclick = () => {
  if ($("#env").classList.contains("open")) return;
  $("#env").classList.add("open");
  setTimeout(() => {
    $("#intro").classList.add("gone");
    document.body.classList.remove("locked");
    watch();
    $("#cake").classList.add("arrive");
  }, 3700);
};
document.querySelectorAll("[data-go]").forEach(
  (b) =>
    (b.onclick = () => {
      const m = $("main");
      if (b.dataset.go == "memories") m.className = "";
      else if (m.className == "s0") m.className = "s1";
      document.getElementById(b.dataset.go).scrollIntoView();
    }),
);
$("#morebtn").onclick = (e) => {
  e.target.hidden = true;
  $("#more").hidden = false;
  type($("#more"), TEXT.more);
};
$("#secret").onclick = () => {
  $("#secrettext").textContent = TEXT.secret;
  $("#sl").showModal();
};
$("#sx").onclick = () => $("#sl").close();

// Music
const music = $("#music"),
  noMusic = () => ($("#merr").textContent = "Add music/unnale_unnale.mp3");
music.onerror = noMusic;
$("#play").onclick = () =>
  music.paused ? music.play().catch(noMusic) : music.pause();
music.onplay = music.onpause = () => {
  $("#play").textContent = music.paused ? "Play" : "Pause";
  $("#player").classList.toggle("playing", !music.paused);
};
$("#mute").onclick = (e) => {
  music.muted = !music.muted;
  e.target.textContent = music.muted ? "Unmute" : "Mute";
};

// NEW: play on open, or on the first tap if the browser blocks it
const startMusic = () => music.play().catch(() => {});
document.addEventListener("click", startMusic);
document.addEventListener("keydown", startMusic);
music.addEventListener("play", () => {
  document.removeEventListener("click", startMusic);
  document.removeEventListener("keydown", startMusic);
}, { once: true });
startMusic();

// Particles: stars, floating hearts, petals, cursor sparkle, explosion
const cv = $("#fx"),
  g = cv.getContext("2d");
let W,
  H,
  parts = [],
  stars = [],
  ending = false;
function size() {
  W = cv.width = innerWidth;
  H = cv.height = innerHeight;
  stars = Array.from({ length: W < 600 ? 40 : 100 }, () => [
    R() * W,
    R() * H,
    R() * 6,
  ]);
}
addEventListener("resize", size);
size();
function spawn(x, y, vx, vy, ch, life, gr = 0) {
  if (parts.length < 700)
    parts.push({
      x,
      y,
      vx,
      vy,
      ch,
      life,
      gr,
      s: 8 + R() * 14,
      c: ["#ff5fa2", "#a866e0", "#64b5f0"][(R() * 3) | 0],
    });
}
function burst(x, y, n) {
  for (let i = 0; i < n; i++) {
    const a = R() * 7,
      v = 1 + R() * (n > 100 ? 10 : 3);
    spawn(
      x,
      y,
      Math.cos(a) * v,
      Math.sin(a) * v,
      R() < 0.7 ? "♥" : "✦",
      60 + R() * 90,
      0.04,
    );
  }
}
addEventListener("pointermove", (e) => {
  if (e.pointerType == "mouse" && R() < 0.4)
    spawn(e.clientX, e.clientY, R() - 0.5, 0.6, R() < 0.5 ? "♥" : "✦", 35);
});
(function draw(t = 0) {
  g.clearRect(0, 0, W, H);
  g.fillStyle = "#fff";
  for (const [x, y, p] of stars) {
    g.globalAlpha = 0.25 + 0.25 * Math.sin(t / 700 + p);
    g.fillRect(x, (y - ((scrollY * 0.15) % H) + H) % H, 2, 2);
  }
  if (R() < 0.03) spawn(R() * W, H + 20, R() - 0.5, -0.8 - R(), "♥", 500);
  if (R() < (ending ? 0.25 : 0.04))
    spawn(
      R() * W,
      -20,
      R() - 0.5,
      0.7 + R(),
      ending && R() < 0.4 ? "✦" : "❀",
      600,
    );
  parts = parts.filter((p) => p.life-- > 0);
  for (const p of parts) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gr;
    g.globalAlpha = Math.min(0.75, p.life / 40);
    g.fillStyle = p.c;
    g.font = p.s + "px serif";
    g.fillText(p.ch, p.x, p.y);
  }
  requestAnimationFrame(draw);
})();

// Finale
const digits = (s) => s.replace(/\D/g, "");
$("#final").onclick = () => {
  $("#code").value = $("#wrong").textContent = "";
  $("#lock").showModal();
};
$("#cancel").onclick = () => $("#lock").close();
$("#unlock").onclick = () => {
  if (digits($("#code").value) !== digits(CODE)) {
    $("#wrong").textContent = "Not quite. Try again, like 01.01.2000.";
    return;
  }
  $("#lock").close();
  finale();
};
$("#code").onkeydown = (e) => {
  if (e.key == "Enter") $("#unlock").click();
};
$("#cake").onclick = () => {
  const c = $("#cake"),
    out = c.classList.toggle("out");
  $("#wishmsg").textContent = out
    ? "Yay! May your wish come true."
    : "Make a wish, then tap the cake.";
  const b = c.getBoundingClientRect();
  if (out) burst(b.x + b.width / 2, b.y + 30, 120);
};
function finale() {
  const f = $("#finale");
  f.hidden = false;
  document.body.classList.add("locked");
  setTimeout(() => {
    const b = $("#boom").getBoundingClientRect();
    $("#boom").classList.add("burst");
    burst(b.x + b.width / 2, b.y + b.height / 2, 500);
    ending = true;
    f.classList.add("photo");
    // photo first, then handwriting, then the message
    setTimeout(() => {
      $("#hb").hidden = false;
      const wait = writeGreeting($("#hb"));
      const msg = $("#finaltext");
      msg.textContent = TEXT.final;
      msg.style.minHeight = msg.offsetHeight + "px"; // no jumping while typing
      msg.textContent = "";
      setTimeout(
        () =>
          type(msg, TEXT.final, () => {
            $("#boom").classList.remove("burst");
            f.classList.add("done");
            $("#again").hidden = false;
          }),
        wait,
      );
    }, 2200);
  }, 1500);
}
$("#again").onclick = () => location.reload();
// The player and particles stay above the finale
