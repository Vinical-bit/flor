/* =====================================================================
   CONFIG — troque pelos dados do seu repositório
   ===================================================================== */
const CONFIG = {
  brand: "(FLOR)",
  version: "( v1.0.0 )",
  tag: "[ VINICAL-BIT ]",
  repo: "Vinical-bit/flor",
  url: "https://github.com/Vinical-bit/flor",
  license: "© 2026 Vinical",
  // título do hero (linha 3 = palavra em itálico + "//" + resto)
  h1: "Onde o código",
  h2: "floresce",
  h3: "com",
  h4: "sua",
  h5: "ideia",
  description: "Uma flor de vidro desenhada só com código: 72 pétalas translúcidas que desabrocham, respiram e seguem o mouse, em HTML, CSS e JavaScript puros.",
  about: "Nenhuma imagem, nenhuma biblioteca. Cada pétala é *calculada* em 3D e desenhada no canvas a cada quadro — o código não mostra uma flor, ele a faz *florescer*.",
  marquee: ["flor de vidro", "canvas 2D", "zero dependências", "3D falso", "feito à mão", "javascript puro"],
  features: [
    { icon: "✿", title: "Flor procedural", text: "72 pétalas geradas por código, com estrias, bordas onduladas e centro dourado. Nenhuma imagem é carregada." },
    { icon: "❋", title: "3D no canvas",    text: "Cada pétala é posicionada em 3D, ordenada por profundidade e projetada em 2D, girando e inclinando com o mouse." },
    { icon: "✾", title: "Animação viva",   text: "Desabrocha anel por anel, respira, solta pólen dourado e floresce de novo ao clicar no selo." },
    { icon: "❀", title: "Zero dependências", text: "Só HTML, CSS e JavaScript. Leve, roda direto no navegador e publica no GitHub Pages sem build." },
  ],
  stack: ["HTML", "CSS", "JavaScript", "Canvas 2D", "GitHub Pages"],
  install: [
    { t: "c", s: "# clone o repositório" },
    { t: "p", s: "git clone https://github.com/Vinical-bit/flor.git" },
    { t: "p", s: "cd flor" },
    { t: "c", s: "# não precisa instalar nada — é só abrir" },
    { t: "p", s: "start index.html" },
  ],
  footer: "Floresça.",
};

/* ---------------- preencher a página ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
$$("[data-bind]").forEach(el => el.textContent = CONFIG[el.dataset.bind] ?? "");
$$("[data-bind-href]").forEach(el => el.href = CONFIG[el.dataset.bindHref]);
document.title = CONFIG.brand.replace(/[()]/g, "") + " — repositório";

$("#track").innerHTML = [...CONFIG.marquee, ...CONFIG.marquee].map(w => `<span>${w}</span>`).join("");

// texto "sobre" palavra por palavra (*palavra* = itálico dourado)
$("#about").innerHTML = CONFIG.about.split(" ").map(w => {
  const it = /^\*.*\*[.,!?]?$/.test(w);
  const clean = w.replace(/\*/g, "");
  return `<span class="w">${it ? `<em>${clean}</em>` : clean}</span>`;
}).join(" ");

$("#cards").innerHTML = CONFIG.features.map((f, i) => `
  <article class="card reveal hoverable" style="transition-delay:${i * 90}ms">
    <div class="n"><span>( ${String(i + 1).padStart(2, "0")} )</span><b>↗</b></div>
    <div><div class="ic">${f.icon}</div><h3>${f.title}</h3><p>${f.text}</p></div>
  </article>`).join("");

$("#chips").innerHTML = CONFIG.stack.map((s, i) =>
  `<span class="chip hoverable" style="transition-delay:${i * 70}ms">${s}</span>`).join("");

/* ---------------- texto embaralhado ---------------- */
const GLYPHS = "!<>-_\\/[]{}—=+*^?#01✿";
function scramble(el, finalText, dur = 900) {
  const start = performance.now();
  function frame(now) {
    const p = Math.min(1, (now - start) / dur);
    const n = Math.floor(p * finalText.length);
    let out = finalText.slice(0, n);
    for (let i = n; i < finalText.length; i++)
      out += finalText[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    el.textContent = out;
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
$("#brand").addEventListener("mouseenter", e => scramble(e.target, CONFIG.brand, 600));

/* =====================================================================
   A FLOR — pétalas translúcidas desenhadas em canvas, em 3D falso
   ===================================================================== */
const cv = $("#flora"), ctx = cv.getContext("2d");
let W, H, DPR;
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR;
}
resize(); addEventListener("resize", resize);

// gerador pseudoaleatório com semente (flor sempre igual)
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const RINGS = [
  { n: 17, len: 1.00, w: .30, elev: -.12 },
  { n: 15, len: .92,  w: .29, elev: .18 },
  { n: 13, len: .80,  w: .27, elev: .48 },
  { n: 11, len: .66,  w: .25, elev: .80 },
  { n: 9,  len: .50,  w: .23, elev: 1.08 },
  { n: 7,  len: .34,  w: .22, elev: 1.32 },
];
const petals = [];
RINGS.forEach((r, ri) => {
  const off = rnd() * Math.PI * 2;
  for (let i = 0; i < r.n; i++) {
    petals.push({
      ring: ri,
      a: off + (i / r.n) * Math.PI * 2 + (rnd() - .5) * .25,
      e: r.elev + (rnd() - .5) * .18,
      len: r.len * (.86 + rnd() * .22),
      w: r.w * (.85 + rnd() * .3),
      ph: rnd() * 6.28,
      teeth: Array.from({ length: 4 }, () => rnd()),
      delay: ri * .16 + rnd() * .12,
    });
  }
});
const stamens = Array.from({ length: 46 }, () => ({
  a: rnd() * 6.28, r: .03 + rnd() * .09, h: .06 + rnd() * .1, s: .6 + rnd() * .9, ph: rnd() * 6.28,
}));
const pollen = Array.from({ length: 90 }, () => ({
  x: rnd(), y: rnd(), v: .00015 + rnd() * .0005, r: .5 + rnd() * 2.2, ph: rnd() * 6.28, dx: (rnd() - .5) * .0003,
}));

// sprite de brilho dourado
const spr = document.createElement("canvas"); spr.width = spr.height = 64;
{ const g = spr.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,235,180,1)"); gr.addColorStop(.25, "rgba(240,190,95,.55)"); gr.addColorStop(1, "rgba(233,187,98,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }

const ease = t => 1 - Math.pow(1 - t, 4);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

let bloomStart = Infinity;                   // começa quando o loader termina
const mouse = { x: .5, y: .5, tx: .5, ty: .5, px: -999, py: -999 };
let scrollP = 0;

function rotate(v, yaw, tilt) {
  // yaw em torno de z, depois tilt em torno de x
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  let x = v[0] * cy - v[1] * sy, y = v[0] * sy + v[1] * cy, z = v[2];
  const ct = Math.cos(tilt), st = Math.sin(tilt);
  return [x, y * ct - z * st, y * st + z * ct];
}

function drawFlower(t) {
  ctx.clearRect(0, 0, W, H);
  const mobile = innerWidth < 820;
  const sp = ease(clamp(scrollP, 0, 1));
  const cx = W * (mobile ? .5 : lerp(.64, .80, sp)) + (mouse.x - .5) * 30 * DPR;
  const cy = H * (mobile ? .34 : lerp(.47, .5, sp)) + (mouse.y - .5) * 20 * DPR;
  const R = Math.min(W, H) * (mobile ? .36 : .39) * lerp(1, .82, sp);
  const yaw = t * .00006 + (mouse.x - .5) * .5;
  const tilt = .82 + (mouse.y - .5) * .35 + Math.sin(t * .0003) * .04;
  const roll = -.32;
  const cr = Math.cos(roll), sr = Math.sin(roll);
  const proj = v => [v[0] * cr - v[1] * sr, v[0] * sr + v[1] * cr];
  const fade = lerp(1, mobile ? .22 : .38, sp);

  // brilho de fundo
  const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.5);
  bg.addColorStop(0, `rgba(233,187,98,${.10 * fade})`);
  bg.addColorStop(.4, `rgba(140,160,200,${.05 * fade})`);
  bg.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  const bt = (t - bloomStart) / 1000;
  const list = [];
  for (const p of petals) {
    const k = ease(clamp((bt - p.delay) / 2.4, 0, 1));
    if (k <= 0) continue;
    const e = lerp(1.45, p.e, k) + Math.sin(t * .0008 + p.ph) * .035;
    const a = p.a + Math.sin(t * .0006 + p.ph) * .02 + (1 - k) * .4;
    const L = p.len * lerp(.45, 1, k);
    const d = [Math.cos(a) * Math.cos(e), Math.sin(a) * Math.cos(e), Math.sin(e)];
    const s = [-Math.sin(a), Math.cos(a), 0];
    const n = [d[1] * s[2] - d[2] * s[1], d[2] * s[0] - d[0] * s[2], d[0] * s[1] - d[1] * s[0]];
    const dr = rotate(d, yaw, tilt), srr = rotate(s, yaw, tilt), nr = rotate(n, yaw, tilt);
    list.push({ p, k, L, dr, srr, z: dr[2] * L * .5, facing: Math.abs(nr[2]) });
  }
  list.sort((A, B) => A.z - B.z);

  ctx.lineJoin = "round";
  let visible = 0;
  for (const it of list) {
    visible++;
    const { p, k, L, dr, srr, facing } = it;
    const u2 = proj(dr), v2 = proj(srr);
    const ux = u2[0] * L * R, uy = u2[1] * L * R;
    const vx = v2[0] * p.w * R, vy = v2[1] * p.w * R;
    const bx = cx + u2[0] * R * .03, by = cy + u2[1] * R * .03;
    const M = (px, py) => [bx + ux * px + vx * py, by + uy * px + vy * py];

    ctx.beginPath();
    let q = M(0, 0); ctx.moveTo(q[0], q[1]);
    let c1 = M(.22, -.62), c2 = M(.6, -1.05), e1 = M(.88, -.78);
    ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], e1[0], e1[1]);
    const T = p.teeth.length;
    for (let i = 1; i <= T; i++) {
      const y0 = -.78 + 1.56 * (i - .5) / T, y1 = -.78 + 1.56 * i / T;
      const bulge = .9 + .1 * Math.sin(Math.PI * i / T);
      const cc = M(bulge + .07 - p.teeth[i - 1] * .035, y0);
      const ee = M(bulge - .015 - p.teeth[(i) % T] * .03, y1);
      ctx.quadraticCurveTo(cc[0], cc[1], ee[0], ee[1]);
    }
    c1 = M(.6, 1.05); c2 = M(.22, .62); q = M(0, 0);
    ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], q[0], q[1]);

    const al = (.55 + .45 * facing) * k * fade;
    const tip = M(1, 0);
    const g = ctx.createLinearGradient(bx, by, tip[0], tip[1]);
    g.addColorStop(0, `rgba(255,232,195,${.30 * al})`);
    g.addColorStop(.45, `rgba(225,233,250,${.09 * al})`);
    g.addColorStop(.85, `rgba(240,245,255,${.20 * al})`);
    g.addColorStop(1, `rgba(255,255,255,${.26 * al})`);
    ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = 1 * DPR;
    ctx.strokeStyle = `rgba(232,240,255,${(.28 + .35 * (1 - facing)) * k * fade})`;
    ctx.stroke();

    // estrias
    ctx.lineWidth = .55 * DPR;
    ctx.strokeStyle = `rgba(255,255,255,${.11 * k * fade})`;
    ctx.beginPath();
    for (let j = -4; j <= 4; j++) {
      const tt = j / 4.6;
      const a0 = M(.05, tt * .12), a1 = M(.5, tt * .95), a2 = M(.9, tt * .72);
      ctx.moveTo(a0[0], a0[1]); ctx.quadraticCurveTo(a1[0], a1[1], a2[0], a2[1]);
    }
    ctx.stroke();
  }

  // núcleo dourado
  { const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * .14);
    cg.addColorStop(0, `rgba(240,190,95,${.55 * fade})`); cg.addColorStop(1, 'rgba(240,190,95,0)');
    ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, R * .14, 0, 6.29); ctx.fill(); }
  // estames dourados no centro
  const sk = ease(clamp((bt - .6) / 2, 0, 1));
  if (sk > 0) {
    ctx.globalCompositeOperation = "lighter";
    for (const s of stamens) {
      const a = s.a + t * .0002;
      const base = rotate([Math.cos(a) * s.r * .3, Math.sin(a) * s.r * .3, 0], yaw, tilt);
      const top = rotate([Math.cos(a) * s.r, Math.sin(a) * s.r, (s.h + Math.sin(t * .002 + s.ph) * .008) * sk], yaw, tilt);
      const b2 = proj(base), t2 = proj(top);
      const x0 = cx + b2[0] * R, y0 = cy + b2[1] * R, x1 = cx + t2[0] * R, y1 = cy + t2[1] * R;
      ctx.strokeStyle = `rgba(233,187,98,${.5 * sk * fade})`; ctx.lineWidth = .8 * DPR;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      const sz = (3 + 4 * s.s) * DPR * sk * (.8 + .2 * Math.sin(t * .004 + s.ph));
      ctx.globalAlpha = .55 * fade;
      ctx.drawImage(spr, x1 - sz / 2, y1 - sz / 2, sz, sz);
      ctx.globalAlpha = 1;
    }
    ctx.globalCompositeOperation = "source-over";
  }

  // pólen flutuando
  ctx.globalCompositeOperation = "lighter";
  for (const p of pollen) {
    p.y -= p.v; p.x += p.dx + Math.sin(t * .0005 + p.ph) * .0002;
    if (p.y < -.05) { p.y = 1.05; p.x = Math.random(); }
    let x = p.x * W, y = p.y * H;
    const ddx = x - mouse.px * DPR, ddy = y - mouse.py * DPR, dd = Math.hypot(ddx, ddy);
    if (dd < 140 * DPR) { const f = (1 - dd / (140 * DPR)) * 40 * DPR; x += ddx / dd * f; y += ddy / dd * f; }
    const tw = .45 + .55 * Math.sin(t * .002 + p.ph * 3);
    const sz = p.r * 9 * DPR * tw;
    ctx.globalAlpha = clamp(tw, 0, 1) * .8;
    ctx.drawImage(spr, x - sz / 2, y - sz / 2, sz, sz);
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  return visible;
}

/* ---------------- loop ---------------- */
const coords = $("#coords");
let frameN = 0;
function loop(t) {
  mouse.x += (mouse.tx - mouse.x) * .05;
  mouse.y += (mouse.ty - mouse.y) * .05;
  const v = drawFlower(t);
  if (++frameN % 6 === 0)
    coords.innerHTML = `x ${String((mouse.x * 999) | 0).padStart(3, "0")}<br>y ${String((mouse.y * 999) | 0).padStart(3, "0")}<br>— pétalas ${String(v).padStart(2, "0")}`;
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

$("#rebloom").addEventListener("click", () => { bloomStart = performance.now(); });

/* ---------------- cursor ---------------- */
const cur = $(".cursor"), dot = $(".cursor-dot");
let cx = innerWidth / 2, cy = innerHeight / 2, rx = cx, ry = cy;
addEventListener("pointermove", e => {
  cx = e.clientX; cy = e.clientY;
  mouse.tx = cx / innerWidth; mouse.ty = cy / innerHeight; mouse.px = cx; mouse.py = cy;
});
(function c() {
  rx += (cx - rx) * .18; ry += (cy - ry) * .18;
  cur.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
  dot.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
  requestAnimationFrame(c);
})();
document.addEventListener("pointerover", e => { if (e.target.closest(".hoverable")) cur.classList.add("hover"); });
document.addEventListener("pointerout", e => { if (e.target.closest(".hoverable")) cur.classList.remove("hover"); });

/* ---------------- botão magnético ---------------- */
$$(".magnet").forEach(b => {
  b.addEventListener("pointermove", e => {
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .3}px,${(e.clientY - r.top - r.height / 2) * .4}px)`;
  });
  b.addEventListener("pointerleave", () => { b.style.transition = "transform .6s cubic-bezier(.16,1,.3,1),color .45s,border-color .45s"; b.style.transform = ""; });
});

/* ---------------- cards com inclinação ---------------- */
$$(".card").forEach(c => {
  c.addEventListener("pointermove", e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.setProperty("--mx", x * 100 + "%"); c.style.setProperty("--my", y * 100 + "%");
    c.style.transform = `rotateY(${(x - .5) * 10}deg) rotateX(${(.5 - y) * 10}deg) translateZ(0)`;
  });
  c.addEventListener("pointerleave", () => c.style.transform = "");
});

/* ---------------- revelar ao rolar ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  if (e.target.classList.contains("term")) typeTerminal();
  io.unobserve(e.target);
}), { threshold: .2 });
$$(".reveal, .chips").forEach(el => io.observe(el));

const words = $$("#about .w");
function onScroll() {
  scrollP = scrollY / innerHeight;
  const r = $("#about").getBoundingClientRect();
  const p = clamp((innerHeight * .85 - r.top) / (r.height + innerHeight * .4), 0, 1);
  const on = Math.floor(p * words.length * 1.15);
  words.forEach((w, i) => w.classList.toggle("on", i < on));
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* ---------------- terminal digitando ---------------- */
let typed = false;
function typeTerminal() {
  if (typed) return; typed = true;
  const pre = $("#term"); pre.innerHTML = "";
  let li = 0, ci = 0, html = "";
  (function step() {
    if (li >= CONFIG.install.length) { pre.innerHTML = html + '<span class="caret"></span>'; return; }
    const line = CONFIG.install[li];
    const prefix = line.t === "p" ? '<span class="p">❯ </span>' : "";
    ci++;
    const part = line.s.slice(0, ci);
    pre.innerHTML = html + prefix + `<span class="${line.t === "c" ? "c" : ""}">${part}</span><span class="caret"></span>`;
    if (ci >= line.s.length) {
      html += prefix + `<span class="${line.t === "c" ? "c" : ""}">${line.s}</span>\n`;
      li++; ci = 0; setTimeout(step, 320);
    } else setTimeout(step, 18 + Math.random() * 40);
  })();
}
$("#copy").addEventListener("click", async e => {
  const txt = CONFIG.install.filter(l => l.t === "p").map(l => l.s).join("\n");
  try { await navigator.clipboard.writeText(txt); e.target.textContent = "copiado ✓"; }
  catch { e.target.textContent = "erro"; }
  setTimeout(() => e.target.textContent = "copiar", 1600);
});

/* ---------------- loader ---------------- */
(function loader() {
  const count = $(".l-count"), bar = $(".l-bar i");
  scramble($(".l-name"), CONFIG.brand, 1100);
  const start = performance.now(), dur = 1800;
  (function tick(now) {
    const p = Math.min(1, (now - start) / dur), e = ease(p);
    count.textContent = String(Math.round(e * 100)).padStart(3, "0");
    bar.style.transform = `scaleX(${e})`;
    if (p < 1) return requestAnimationFrame(tick);
    setTimeout(() => {
      $("#loader").classList.add("out");
      document.body.classList.remove("loading");
      document.body.classList.add("ready");
      bloomStart = performance.now();
      scramble($("#brand"), CONFIG.brand, 900);
      $$(".headline .ln > span").forEach((s, i) => s.style.transitionDelay = (200 + i * 110) + "ms");
    }, 250);
  })(start);
})();
