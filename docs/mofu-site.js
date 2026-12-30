// Mofu on the web: the desktop app's Rust engine (mofu-engine.js, WebAssembly), loose on the whole page.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const stage = $('#stage'), layer = $('#cats'), pill = $('#pill'), fish = $('#fish'), yarn = $('#yarn'), laser = $('#laser');
  const call = $('#call'), rate = $('#rate'), bubble = $('#bubble'), panel = $('#panel'), thread = $('#thread-path'), pupils = $('#pupils');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const small = () => innerWidth < 700, SIZE = () => small() ? 108 : 172;

  // Same values as the app: cat.go and profiles.go.
  const COATS = [0x070709, 0xe6d6b9, 0xb65a39, 0x444956, 0xb07982, 0x617361, 0x433049];
  const COAT_NAMES = ['Ink', 'Rice', 'Clay', 'Slate', 'Sakura', 'Moss', 'Plum'];
  const EYES = [0xffcf56, 0xffbe47, 0x77dfbf, 0x91ceff];
  const EYE_NAMES = ['Natural', 'Amber', 'Jade', 'Sky'];
  const PATTERNS = ['Solid', 'Tabby', 'Spotted', 'Bicolor', 'Calico', 'Tuxedo', 'Siamese'];
  const WEAR = ['None', 'Jiji', 'Scarf', 'Leaf', 'Beret', 'Tangerine', 'Glasses', 'Bandana', 'Straw hat', 'Crown', 'Headphones', 'Bowtie', 'Sakura'];
  const PRESETS = {
    Nori: { style: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 65, 0], coat: 0, eyes: 0, acc: 0, fluff: 0 },
    Mochi: { style: [4, 6, -4, 0, -8, 10, -15, 0, 0, 2, 59, 0], coat: 1, eyes: 2, acc: 3, fluff: 0 },
    Yuzu: { style: [12, 4, 14, 0, 12, -6, 22, 0, 0, 1, 73, 0], coat: 2, eyes: 1, acc: 2, fluff: 0 },
    'Peach': { style: [6, 10, 6, 0, 8, 0, 14, 0, 0, 3, 65, 0], coat: 4, eyes: 3, acc: 1, fluff: 0 },
    'Sesame': { style: [-4, 0, -6, 0, -10, 14, -20, 0, 0, 3, 69, 0], coat: 3, eyes: 2, acc: 0, fluff: 0 },
  };
  const copyLook = l => ({ ...l, style: [...l.style] });
  let look = { ...copyLook(PRESETS.Nori), acc: 1 };

  let mode = 'follow';   // follow | perch | focus | call
  let toy = null;        // fish | yarn | laser
  let duo = false, sound = true;
  let engine = null, cats = [];
  let pointer = { x: 0, y: 0, touched: false }, client = null, held = false, press = false;
  let focusEnd = 0, treat = null, queue = 0, ball = null, dot = null, over = null, stay = null;

  const show = (el, on) => el.toggleAttribute('hidden', !on);   // SVG elements have no .hidden
  const feet = c => c.y + 39 * c.size / 136;
  const box = el => { const r = el.getBoundingClientRect(); return { l: r.left + scrollX, t: r.top + scrollY, r: r.right + scrollX, b: r.bottom + scrollY, w: r.width, h: r.height }; };
  const view = () => ({ l: scrollX, t: scrollY, r: scrollX + document.documentElement.clientWidth, b: scrollY + innerHeight, w: document.documentElement.clientWidth, h: innerHeight });

  // Mofu speaks in a paper bubble rather than a status line.
  let hush = 0;
  function say(text, s = 2.8) {
    bubble.firstElementChild.textContent = text;
    bubble.classList.remove('on'); void bubble.offsetWidth; bubble.classList.add('on');
    bubble.w = bubble.offsetWidth; bubble.h = bubble.offsetHeight;
    clearTimeout(hush); hush = setTimeout(() => bubble.classList.remove('on'), s * 1000);
  }

  // ---------- Engine ----------
  async function boot() {
    const { scale, wasm } = window.MOFU_ENGINE;
    const bytes = Uint8Array.from(atob(wasm), c => c.charCodeAt(0));
    const { instance } = await WebAssembly.instantiate(bytes, {});
    const x = instance.exports, now = new Date();
    x.mofu_web_init((Math.random() * 2 ** 31) | 0, now.getHours() * 60 + now.getMinutes());
    engine = { x, n: 360 * scale };
    cats = [makeCat(() => look)];
  }

  const pool = [];
  function makeCat(getLook, from) {
    const { x, n } = engine, ptr = x.mofu_engine_new();
    // Reuse WASM frame buffers across Duo toggles (0 bytes leaked!)
    const mem = pool.pop() || { req: x.mofu_web_alloc(240), hdr: x.mofu_web_alloc(96), pix: x.mofu_web_alloc(n * n * 4) };
    const { req, hdr, pix } = mem;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = n;
    layer.append(canvas);
    const ctx = canvas.getContext('2d');
    const cat = { x: from ? from.x : pointer.x, y: from ? from.y : pointer.y, dx: 0, dy: 0, size: SIZE(), cmd: 0, hit: null, h: null, asleep: false, purrAt: -9, canvas };
    cat.step = (t, target, act) => {
      const l = getLook(), st = l.style, unit = cat.size / 136;
      const q = new Float64Array(x.memory.buffer, req, 30);
      q.fill(0);
      q[0] = t; q[1] = target.x - cat.dx; q[2] = target.y - cat.dy; q[3] = unit;
      if (act.press) { q[4] = 1; cat.hit = { t, x: target.x, y: target.y }; }
      q[6] = act.drag ? 1 : 0;
      q[9] = target.pace || 1.6; q[10] = target.gap || 42; q[11] = cat.cmd; cat.cmd = 0;
      q[12] = innerWidth; q[13] = innerHeight; q[14] = reduced ? 1 : 0;
      for (let i = 0; i < 7; i++) q[16 + i] = st[i] / 50;
      q[23] = COATS[l.coat] + 1; q[24] = EYES[l.eyes] + 1; q[25] = (st[9] & 7) + (l.acc << 3);
      q[26] = (st[10] ? st[10] - 1 : 64) / 100; q[28] = mode === 'focus' || mode === 'call' ? 20 : 45;
      q[29] = l.fluff / 100 * .99;   // packed like live.go: the whole part is the music flag, always 0 on the web
      x.mofu_engine_step(ptr, req, hdr, pix);
      const h = cat.h = Array.from(new Float64Array(x.memory.buffer, hdr, 12));
      cat.x = h[0] + cat.dx; cat.y = h[1] + cat.dy; cat.asleep = h[6] > .95;
      ctx.clearRect(0, 0, n, n);
      ctx.putImageData(new ImageData(new Uint8ClampedArray(x.memory.buffer, pix, n * n * 4), n, n), 0, 0, h[8], h[9], h[10] - h[8], h[11] - h[9]);
      effects(ctx, n, cat, t, unit);
      const side = 180 * unit;
      canvas.style.width = canvas.style.height = side + 'px';
      canvas.style.transform = `translate3d(${(cat.x - side / 2).toFixed(2)}px,${(cat.y - side / 2).toFixed(2)}px,0)`;
      if (h[4] > .35 && t - cat.purrAt > 2.4) { cat.purrAt = t; purr(); }
    };
    cat.free = () => { x.mofu_engine_free(ptr); pool.push(mem); canvas.remove(); };
    return cat;
  }

  // Hearts, stars, sleep marks, meow bubble and click ring, redrawn from live.go.
  function effects(c, n, cat, t, unit) {
    const h = cat.h;
    c.save(); c.scale(n / 120, n / 120);
    if (h[3] > .08) {
      const s = clamp(h[3] * 2.2, .25, 1);
      c.fillStyle = '#272433'; oval(c, 83, 20, 19 * s, 9 * s);
      c.fillStyle = '#fff9ec'; oval(c, 83, 20, 18 * s, 8 * s);
      if (s > .55) { c.fillStyle = '#292639'; for (let i = -1; i < 2; i++) oval(c, 83 + i * 7 * s, 20, 1.4 * s, (1.4 + h[3]) * s); }
    }
    if (h[6] > .2) {
      c.globalAlpha = Math.min(1, (h[6] - .2) / .35); c.lineJoin = c.lineCap = 'round';
      for (let i = 0; i < 2; i++) {
        const a = 72 + i * 8, b = 49 - i * 9 + 2 * Math.sin(t * 2 + i);
        c.beginPath(); c.moveTo(a - 2, b); c.lineTo(a + 2, b); c.lineTo(a - 2, b + 4); c.lineTo(a + 2, b + 4);
        c.strokeStyle = '#fff9ec'; c.lineWidth = 3.2; c.stroke();
        c.strokeStyle = '#353247'; c.lineWidth = 1.5; c.stroke();
      }
      c.globalAlpha = 1;
    }
    if (!reduced && (h[4] > .08 || h[5] > .08)) {
      const amp = Math.min(1, Math.max(h[4], h[5]) * 2.6);
      for (let i = 0; i < 3; i++) {
        const a = t * 4 + i * 2 * Math.PI / 3, s = clamp(amp * 1.25 - i * .14, 0, 1);
        if (s <= .05) continue;
        const x = 60 + 20 * Math.cos(a), y = 23 + 5 * Math.sin(a);
        c.beginPath();
        if (h[5] > .08) {
          c.fillStyle = '#ffc448'; c.moveTo(x, y - 6 * s);
          for (const [p, q] of [[1, 0], [5, 0], [1, 0], [0, 6], [-1, 0], [-5, 0], [-1, 0], [0, -6]]) c.lineTo(x + p * s, y + q * s);
        } else {
          c.fillStyle = '#e66362'; c.moveTo(x, y + 4 * s);
          c.bezierCurveTo(x - 9 * s, y - 2 * s, x - 3 * s, y - 6 * s, x, y - 3 * s);
          c.bezierCurveTo(x + 3 * s, y - 6 * s, x + 9 * s, y - 2 * s, x, y + 4 * s);
        }
        c.fill();
      }
    }
    c.restore();
    if (cat.hit && t - cat.hit.t < .34 && !reduced) {
      const a = (t - cat.hit.t) / .34, k = n / (180 * unit);
      c.beginPath(); c.arc(n / 2 + (cat.hit.x - cat.x) * k, n / 2 + (cat.hit.y - cat.y) * k, (3 + 9 * Math.sqrt(a)) * k, 0, 7);
      c.strokeStyle = `rgba(31,32,36,${.45 * (1 - a)})`; c.lineWidth = 1.6 * k; c.stroke();
    }
  }
  function oval(c, x, y, a, b) { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fill(); }

  // ---------- Sound: everything is synthesised, nothing plays before a first click ----------
  let audio, purrBuf;
  function purr() {
    if (!sound || !audio) return;
    if (!purrBuf) {   // same recipe as writePurr in live.go
      purrBuf = audio.createBuffer(1, 20400, 24000);
      const d = purrBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) {
        const t = i / 24000, w = 2 * Math.PI * t;
        d[i] = Math.sin(Math.PI * i / d.length) ** .65 * (.55 + .45 * Math.sin(25 * w)) * (.62 * Math.sin(52 * w) + .28 * Math.sin(104 * w) + .12 * Math.sin(156 * w)) * .3;
      }
    }
    const s = audio.createBufferSource(); s.buffer = purrBuf; s.connect(audio.destination); s.start();
  }
  // A small wooden key: a fundamental and its fourth harmonic, both dying fast.
  function note(f, len = .5, vol = .11, to = f) {
    if (!sound || !audio) return;
    const t = audio.currentTime;
    for (const [m, v, l] of [[1, vol, len], [4, vol * .3, len * .25]]) {
      const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.setValueAtTime(f * m, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(to * m, t + l * .5);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0004, t + l);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + l + .02);
    }
  }
  const pop = () => note(420, .13, .08, 640);
  const SCALE = [392, 440, 523.25, 587.33, 659.25, 783.99];

  // ---------- Springs: letters squash, hanging things swing ----------
  const springs = [];
  function spring(el, kind, tone) { const s = { el, kind, tone, a: 0, v: 0, q: 0, w: 0, on: false, live: false }; springs.push(s); return s; }
  const letters = $$('#word g').map((g, i) => spring(g, 'letter', SCALE[i]));
  spring($('#chime'), 'swing', 1174.66);
  $$('.peg').forEach((p, i) => spring(p, 'swing', SCALE[i % SCALE.length]));
  function measure() { for (const s of springs) { const b = box(s.el); if (s.live && s.b) continue; s.b = b; } }
  const kick = (s, a, q = 0) => { if (reduced) return; s.v = clamp(s.v + a, -420, 420); s.w = clamp(s.w + q, -9, 9); s.live = true; };
  function ring(s) {
    kick(s, (Math.random() < .5 ? -1 : 1) * (s.kind === 'swing' ? 150 : 40), -5.500);
    note(s.tone, s.kind === 'swing' ? 1.1 : .6);
  }
  function wobble(dt) {
    for (const s of springs) {
      if (!s.live) continue;
      for (let i = 0; i < 2; i++) {
        const h = dt / 2, k = s.kind === 'swing' ? 38 : 170, c = s.kind === 'swing' ? 2.100 : 9;
        s.v += (-k * s.a - c * s.v) * h; s.a += s.v * h;
        s.w += (-260 * s.q - 11 * s.w) * h; s.q += s.w * h;
      }
      const still = Math.abs(s.a) < .03 && Math.abs(s.v) < .3 && Math.abs(s.q) < .0008 && Math.abs(s.w) < .02;
      if (still) { s.a = s.v = s.q = s.w = 0; s.live = false; }
      if (s.kind === 'swing') s.el.style.rotate = s.a.toFixed(2) + 'deg';
      else { const y = clamp(1 + s.q, .7, 1.3); s.el.style.transform = `skewX(${(-clamp(s.a, -14, 14)).toFixed(2)}deg) scale(${(1 / y).toFixed(4)},${y.toFixed(4)})`; }
    }
  }
  const hits = (s, x, y, m = 0) => s.b && x > s.b.l - m && x < s.b.r + m && y > s.b.t - m && y < s.b.b + m;
  // Whatever brushes past, cursor or cat, pushes.
  function brush(x, y, vx, cat) {
    for (const s of springs) {
      const on = hits(s, x, y, cat ? 0 : 4);
      if (on && Math.abs(vx) > 60) kick(s, clamp(-vx * (s.kind === 'swing' ? .05 : .03), -45, 45) * (s.kind === 'letter' ? -1 : 1));
      if (!cat && s.kind === 'swing' && s.tone > 1000 && on && !s.on && Math.abs(vx) > 200) note(s.tone, 1.2, .05);
      if (!cat) s.on = on;
    }
  }

  // ---------- Ink paw prints ----------
  const prints = Array.from({ length: reduced ? 0 : 26 }, () => {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    p.setAttribute('viewBox', '0 0 20 20');
    p.innerHTML = '<ellipse cx="10" cy="13.500" rx="5" ry="4.200"/><circle cx="3.500" cy="8" r="2"/><circle cx="7.700" cy="4.500" r="2.100"/><circle cx="12.300" cy="4.500" r="2.100"/><circle cx="16.500" cy="8" r="2"/>';
    $('#prints').append(p); return p;
  });
  let printI = 0, night = Infinity;
  function stamp(cat) {
    const x = cat.x, y = feet(cat) - 6, p = cat.print ||= { x, y, side: 1 }, d = Math.hypot(x - p.x, y - p.y);
    if (d > 400) { cat.print = null; return; }
    if (d < 30 || !prints.length) return;
    const a = Math.atan2(y - p.y, x - p.x), el = prints[printI++ % prints.length];
    p.side *= -1; p.x = x; p.y = y;
    el.style.transform = `translate(${x - 7 - Math.sin(a) * 7 * p.side}px,${y - 7 + Math.cos(a) * 7 * p.side}px) rotate(${a + Math.PI / 2}rad)`;
    el.setAttribute('class', y > night ? 'pale' : ''); void el.getBoundingClientRect(); el.classList.add('on');
  }

  // ---------- Where the cat wants to be ----------
  const floor = v => v.b - (small() ? 104 : 118);
  const pinned = () => mode === 'focus';
  const corner = v => mode === 'call' ? (s => ({ x: s.r - 74, y: s.b - 68 }))(box(stage)) : { x: v.r - (small() ? 66 : 96), y: v.b - (small() ? 132 : 96) };
  const ledges = $$('[data-perch]');
  function tops(v) {
    return ledges.filter(e => mode !== 'call' || !stage.contains(e)).map(e => ({ e, ...box(e) }))
      .filter(b => b.w && b.t > v.t + 36 && b.t < v.b - 64 && b.r > v.l + 30 && b.l < v.r - 30);
  }
  function ledge(v) {
    let best = null, score = 1e9;
    for (const b of tops(v)) {
      const m = Math.min(34, b.w / 3), x = clamp(pointer.x, Math.max(b.l + m, v.l + 40), Math.min(b.r - m, v.r - 40));
      const d = Math.hypot(pointer.x - x, (pointer.y - b.t) * 1.2);
      if (d < score) { score = d; best = { x, y: b.t + 4 }; }
    }
    return best;
  }

  function drop(v, at) {
    const c = cats[0], right = c.x < (v.l + v.r) / 2, far = Math.min(320, v.w * .5) * (.8 + Math.random() * .4);
    const top = v.t + (small() ? 180 : 190);
    const tx = at ? clamp(at.x, v.l + 50, v.r - 50) : clamp(c.x + (right ? far : -far), v.l + 60, v.r - 60);
    const ty = at ? clamp(at.y, v.t + 60, floor(v) - 16) : clamp(feet(c) + (Math.random() - .4) * 200, top, floor(v) - 20);
    treat = { x: tx, y: ty, lx: c.x, ly: c.y, t: performance.now() / 1000 };
    fish.style.cssText = `left:${treat.x - 31}px;top:${treat.y - 22}px`;
    show(fish, true); fish.classList.remove('drop'); void fish.getBoundingClientRect(); fish.classList.add('drop');
    setTimeout(() => note(180, .18, .12, 90), 380);
  }

  function target(v, dt, t) {
    const cat = cats[0];
    if (mode === 'focus' || mode === 'call') return corner(v);
    if (treat) {
      if (!treat.eat) {
        const dx = treat.x - treat.lx, dy = treat.y - treat.ly, d = Math.hypot(dx, dy), step = Math.min(d, 300 * dt);
        if (d > 1) { treat.lx += dx / d * step; treat.ly += dy / d * step; }
        if (t - treat.t > .55 && (Math.hypot(cat.x - treat.x, feet(cat) - treat.y) < Math.max(60, cat.size * .46) || t - treat.t > 7)) { treat.eat = t; cat.cmd = 5; fish.classList.remove('drop'); }
      } else {
        const p = (t - treat.eat) / 1.55, k = p < .33 ? .86 : p < .66 ? .66 : .45, bite = p * 3 | 0;
        if (bite !== treat.bite && bite < 3) { treat.bite = bite; note(300 - bite * 40, .08, .1, 160); }
        fish.style.opacity = p > .66 ? clamp(1 - (p - .66) / .34, 0, 1) : 1;
        fish.style.scale = k; fish.style.translate = `0 ${Math.sin(p * 24) * 1.6}px`;
        if (p >= 1) {
          treat = null; show(fish, false); purr();
          if (queue > 0) { queue--; drop(v); } else { toy = null; paint(); say('Three bites. Another?'); }
        }
      }
      if (treat) return { x: treat.lx, y: treat.ly, gap: 8 };
    }
    if (toy === 'laser' && dot) return dot;
    if (mode === 'perch') return ledge(v) || pointer;
    if (stay) { if (t < stay.until) return stay; stay = null; }
    // Over the toy box, Mofu sits on its edge instead of covering the buttons.
    if (over && client && !over.hidden) return { x: pointer.x, y: box(over).t + 4 };
    return pointer;
  }

  const wool = [];
  let prevPtr = null, lastKick = 0;
  function toys(v, dt) {
    if (toy === 'yarn' && ball) {
      if (!ball.grab) {
        const c = cats[0], nowMs = performance.now();
        if (prevPtr && nowMs - lastKick > 140) {
          const pvx = (pointer.x - prevPtr.x) / dt, pvy = (pointer.y - prevPtr.y) / dt, pspd = Math.hypot(pvx, pvy);
          if (pspd > 240 && Math.hypot(pointer.x - ball.x, pointer.y - ball.y) < 38) {
            lastKick = nowMs;
            const sc = Math.min(1, 1450 / pspd);
            ball.vx = pvx * .78 * sc; ball.vy = pvy * .78 * sc;
            note(280, .09, .06, 390);
            if (c) {
              const dc = Math.hypot(ball.x - c.x, ball.y - feet(c));
              if (dc < 170) c.cmd = 4; else if (dc < 340) c.cmd = 12;
            }
          }
        }
        const d = c ? Math.hypot(ball.x - c.x, ball.y - feet(c)) : 9999;
        if (c && d < c.size * .55 && nowMs - ball.at > 700) {
          ball.at = nowMs;
          const a = Math.atan2(ball.y - feet(c), ball.x - c.x) + (Math.random() - .5) * 1.2, k = 420 + Math.random() * 420;
          ball.vx = Math.cos(a) * k; ball.vy = Math.sin(a) * k * .8;
          c.cmd = 12;
          note(240, .1, .07, 330);
        }
        ball.x += ball.vx * dt; ball.y += ball.vy * dt;
        const f = Math.exp(-1.3 * dt); ball.vx *= f; ball.vy *= f;
        const l = v.l + 34, r = v.r - 34, u = v.t + 90, b = floor(v) - 10;
        if (ball.x < l || ball.x > r) { ball.vx *= -.85; ball.x = clamp(ball.x, l, r); }
        if (ball.y < u || ball.y > b) { ball.vy *= -.85; ball.y = clamp(ball.y, u, b); }
        brush(ball.x, ball.y, ball.vx, true);
      }
      prevPtr = { x: pointer.x, y: pointer.y };
      ball.a += (ball.vx * dt) / 26;
      yarn.style.transform = `translate(${ball.x - 29}px,${ball.y - 29}px) rotate(${ball.a}rad)`;
      const p = wool[wool.length - 1];
      if (!p || Math.hypot(p.x - ball.x, p.y - ball.y) > 16) wool.push({ x: ball.x, y: ball.y });
      if (wool.length > 46) wool.shift();
    } else if (wool.length) wool.splice(0, 2);
    if (wool.length > 2) {
      let d = `M${wool[0].x - v.l} ${wool[0].y - v.t}`;
      for (let i = 1; i < wool.length - 1; i++) d += `Q${(wool[i].x - v.l).toFixed(1)} ${(wool[i].y - v.t).toFixed(1)} ${((wool[i].x + wool[i + 1].x) / 2 - v.l).toFixed(1)} ${((wool[i].y + wool[i + 1].y) / 2 - v.t).toFixed(1)}`;
      if (ball && toy === 'yarn') d += `L${ball.x - v.l} ${ball.y - v.t}`;
      thread.setAttribute('d', d);
    } else if (thread.hasAttribute('d')) thread.removeAttribute('d');
    if (toy === 'laser') {
      dot ||= { x: pointer.x, y: pointer.y, pace: 2.7 };
      const k = Math.min(1, dt * 11);
      dot.x += (clamp(pointer.x, v.l + 16, v.r - 16) - dot.x) * k; dot.y += (clamp(pointer.y, v.t + 16, v.b - 16) - dot.y) * k;
      laser.style.transform = `translate(${dot.x - 12}px,${dot.y - 12}px)`;
    }
  }

  // Until someone takes the pointer, Mofu hops from ledge to ledge: letters, windows, the moon.
  let strollAt = 0, strollLast = null, seen = 0, lastTouch = 0;
  function stroll(v, t) {
    const lost = pointer.y < v.t - 60 || pointer.y > v.b + 60;
    if (pointer.touched && !client && (lost || t - lastTouch > 7)) pointer.touched = false;
    if (lost && !pointer.touched && (!pointer.goal || pointer.goal.y < v.t - 60 || pointer.goal.y > v.b + 60)) { strollAt = 0; pointer.y = clamp(pointer.y, v.t, v.b); }
    if (pointer.touched || reduced || t < strollAt) return;
    const all = tops(v), some = all.filter(b => b.e !== strollLast && (seen || !letters[0] || b.e !== letters[0].el));
    strollAt = t + (small() ? 4.200 : 3.200);
    const b = seen === 0 && letters[3] && all.find(q => q.e === letters[3].el) || some[Math.random() * some.length | 0];
    seen++;
    strollLast = b ? b.e : null;
    const m = b ? Math.min(40, b.w / 2.500) : 0;
    pointer.goal = b ? { x: clamp(b.l + m + Math.random() * (b.w - 2 * m), v.l + 50, v.r - 50), y: b.t + 4 }
      : { x: v.l + v.w * (.2 + Math.random() * .6), y: v.t + v.h * (.35 + Math.random() * .35) };
  }

  // ---------- Loop: 30 Hz at rest, 10 Hz asleep, like the app ----------
  let last = 0, drawn = 0, idleAt = 0, lastT = { x: 0, y: 0 }, frames = 0, hzAt = 0, wasHeld = false, lastY = scrollY, landed = null, measured = -9, scrollDist = 0;
  const trail = [];
  function loop(ms) {
    requestAnimationFrame(loop);
    const t = ms / 1000;
    if (document.hidden) { last = t; return; }
    const v = view(), dt = clamp(t - last, .001, .06), roll = scrollY - lastY; last = t; lastY = scrollY;
    if (t - measured > 1.500) { measured = t; measure(); night = box($('.night')).t; }
    if (Math.abs(roll) > 2) {
      scrollDist += Math.abs(roll);
      for (const s of springs) if (s.kind === 'swing' && s.b && s.b.b > v.t && s.b.t < v.b) kick(s, clamp(roll * .5, -26, 26) * (s.tone % 2 > 1 ? 1 : -1));
      // Auto-unseat smoothly when scrolling away from a perch, nap, stay, or off-screen treat/yarn
      if (stay && (scrollDist > 110 || stay.y < v.t + 20 || stay.y > v.b - 60)) { stay = null; idleAt = t; }
      if (!pinned() && cats[0] && cats[0].asleep && scrollDist > 130) { idleAt = t; }
      if (mode === 'perch' && scrollDist > 150) {
        if (!tops(v).length) { mode = 'follow'; stay = null; paint(); say('Coming!', 1.6); scrollDist = 0; }
        else { stay = null; }
      }
      if (treat && !treat.eat && (treat.y < v.t - 150 || treat.y > v.b + 150)) { setToy(null); }
      if (toy === 'yarn' && ball && !ball.grab && (ball.y < v.t - 40 || ball.y > v.b + 40)) {
        ball.y = clamp(ball.y, v.t + 96, floor(v) - 24);
        ball.vy = roll > 0 ? 220 : -220;
        wool.length = 0;
      }
    } else {
      scrollDist = Math.max(0, scrollDist - 420 * dt);
    }
    wobble(dt);
    if (client) { pointer.x = client.x + scrollX; pointer.y = client.y + scrollY; }
    stroll(v, t);
    if (pointer.goal) { const k = 1 - Math.exp(-dt * 2.600); pointer.x += (pointer.goal.x - pointer.x) * k; pointer.y += (pointer.goal.y - pointer.y) * k; }
    toys(v, dt);
    const g = target(v, dt, t), cat = cats[0], free = g === pointer;
    const size = SIZE() * (mode === 'focus' || mode === 'call' ? .78 : 1);
    if (Math.hypot(g.x - lastT.x, g.y - lastT.y) > .4 || held || press || cat.cmd || Math.abs(size - cat.size) > .5) idleAt = t;
    lastT = { x: g.x, y: g.y };
    follow(cat, v);
    const tick = cat.asleep && t - idleAt > 4 ? .1 : t - idleAt > 1.8 ? 1 / 30 : 0;
    if (t - drawn < tick - .004) { if (pinned() && roll) for (const c of cats) c.dy += roll; return; }
    const step = t - drawn; drawn = t; frames++;
    if (t - hzAt > 1) { if (hzAt) rate.textContent = Math.round(frames / (t - hzAt)); frames = 0; hzAt = t; }
    cat.size += (size - cat.size) * Math.min(1, dt * 9);

    // In a corner Mofu is pinned to the screen. Otherwise it runs in from the edge if you scroll far away.
    if (pinned()) { for (const c of cats) c.dy += roll; }
    if (!treat && g.y > v.t - 60 && g.y < v.b + 60) {
      const lo = v.t - 110, hi = v.b + 110, m = cat.y < lo ? lo - cat.y : cat.y > hi ? hi - cat.y : 0;
      if (Math.abs(m) > 1) for (const c of cats) c.dy += m;
    }
    const drag = free && held && wasHeld && Math.hypot(pointer.x - held.x, pointer.y - held.y) > 5;
    const bx = cat.x, by = cat.y;
    cat.step(t, g, { press: free && press, drag });
    wasHeld = !!held; press = false;
    const vx = (cat.x - bx) / Math.max(step, .008), slow = Math.hypot(cat.x - bx, cat.y - by) / Math.max(step, .008) < 160;
    brush(cat.x, feet(cat), vx, true); stamp(cat);
    // Landing on a letter squashes it.
    const on = letters.find(s => s.b && cat.x > s.b.l && cat.x < s.b.r && Math.abs(feet(cat) - s.b.t) < 30);
    if (!on) landed = null; else if (slow && landed !== on) { landed = on; kick(on, 0, -3.500); }

    trail.push({ x: g.x, y: g.y, t });
    while (trail.length > 2 && t - trail[1].t > .5) trail.shift();
    if (cats[1]) {
      const p = trail[0], away = mode === 'focus' || mode === 'call' ? 1.1 : 1, side = p.x - 130 < v.l + 30 ? -1 : 1;
      cats[1].size = cat.size * .86;
      cats[1].step(t, { x: p.x - 124 * away * side, y: p.y + (mode === 'perch' ? 0 : 34) }, {}); stamp(cats[1]);
    }
  }
  // Bubble, focus timer and the eyes in the corner, all looking at the cat.
  function follow(cat, v) {
    const head = cat.size * (cat.asleep ? .28 : .6);
    let up = 0;
    if (mode === 'focus') {
      const left = Math.max(0, Math.ceil(focusEnd - performance.now() / 1000));
      if (left === 0) {
        mode = 'follow'; pill.hidden = true; cat.cmd = 12; note(587.33, .28, .12, 880); paint(); say('Time’s up! Stretch break.', 3.4);
      } else {
        const txt = `Focus ${String(left / 60 | 0).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
        if (pill.textContent !== txt) pill.textContent = txt;
        pill.style.transform = `translate(${clamp(cat.x - 60, v.l + 8, v.r - 128)}px,${cat.y - head - 38}px)`; up = 40;
      }
    }
    if (bubble.w) {
      const x = clamp(cat.x - bubble.w / 2, v.l + 10, v.r - bubble.w - 10), y = clamp(cat.y - head - bubble.h - 18 - up, v.t + 10, v.b - bubble.h - 100);
      bubble.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      bubble.style.setProperty('--tail', clamp(cat.x - x, 22, bubble.w - 22).toFixed(0) + 'px');
    }
    if (v.t < 200) { const dx = cat.x - 90, dy = cat.y - 60, d = Math.hypot(dx, dy) || 1; pupils.setAttribute('transform', `translate(${(dx / d * 24).toFixed(1)} ${(dy / d * 24).toFixed(1)})`); }
  }

  // ---------- Actions ----------
  function setMode(m) {
    const was = mode;
    mode = mode === m ? 'follow' : m;
    if (mode !== 'follow') setToy(null);
    call.hidden = mode !== 'call'; pill.hidden = mode !== 'focus';
    if (mode === 'focus') { focusEnd = performance.now() / 1000 + 1500; say('25 minutes. I’ll keep quiet.'); }
    if (mode === 'call') say('You’re on a call. I’ll sit here.');
    if (mode === 'perch') {
      const l = ledge(view());
      if (l) stay = { x: l.x, y: l.y, until: performance.now() / 1000 + 2.2 };
      say('Ooh, ledges. Point at one.');
    }
    if (mode === 'follow' && was !== 'follow') { if (was === 'focus') cats[0].cmd = 12; say(was === 'focus' ? 'Stretch first.' : 'Where to?'); }
    paint();
  }
  function setToy(k) {
    toy = toy === k ? null : k;
    if (toy && mode !== 'follow') { mode = 'follow'; call.hidden = pill.hidden = true; }
    treat = stay = null; queue = 0; show(fish, false); show(yarn, toy === 'yarn'); show(laser, toy === 'laser');
    document.body.classList.toggle('lasering', toy === 'laser'); dot = null;
    const v = view();
    if (toy === 'fish') { drop(v); say('Fish!'); }
    if (toy === 'yarn') { ball = { x: v.l + v.w * .5, y: v.t + v.h * .42, vx: (Math.random() < .5 ? -1 : 1) * 480, vy: -320, a: 0, at: 0 }; wool.length = 0; say('Throw it! Throw it!'); }
    if (toy === 'laser') say(client ? 'The dot. I see the dot.' : 'Tap around. I’ll get it.');
    paint();
  }
  function setDuo(on) {
    duo = on;
    if (duo && !cats[1]) { const p = look.coat === 1 ? PRESETS.Nori : PRESETS.Mochi; cats[1] = makeCat(() => p, { x: cats[0].x - 90, y: cats[0].y + 20 }); cats[1].dy = cats[0].dy; }
    if (!duo && cats[1]) { cats[1].free(); cats.length = 1; }
    say(duo ? 'I brought a friend.' : 'Just me again.');
    paint();
  }
  const cute = ['Meow.', 'How do I look?', 'Ooh.', 'Still me.', 'Fancy.'];
  let cuteI = 0;
  const dressed = () => { const c = cats[0]; if (c) c.cmd = 12; say(cute[cuteI++ % cute.length], 1.800); paint(); };
  const code = () => 'MOFU-' + btoa(JSON.stringify({ Name: 'Mofu', Style: look.style, Coat: look.coat, Eyes: look.eyes, Size: 1, Pace: 0, Gap: 0, Mode: 0, Nap: 0, Accessory: look.acc, Fluff: look.fluff || undefined, Fixed: false, Once: false })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  function openPanel(on) { panel.hidden = !on; $('[data-act=cat]').setAttribute('aria-expanded', on); }
  const ACT = {
    fish: () => { if (toy === 'fish' && treat) { queue = Math.min(queue + 1, 8); say(queue > 2 ? 'So many fish.' : 'Another one!'); } else { toy = null; setToy('fish'); } },
    yarn: () => setToy('yarn'), laser: () => setToy('laser'),
    perch: () => setMode('perch'), focus: () => setMode('focus'), call: () => setMode('call'),
    duo: () => setDuo(!duo), cat: () => openPanel(panel.hidden),
    sound: () => { sound = !sound; if (sound) { note(523.25); purr(); } say(sound ? 'Purrr.' : 'Shhh.'); paint(); },
    surprise() {
      const r = (n, o) => Math.floor(Math.random() * n) - o;
      look = { coat: r(7, 0), eyes: r(4, 0), acc: r(13, 0), fluff: r(101, 0), style: [r(41, 15), r(35, 10), r(41, 15), 0, r(31, 15), r(31, 15), r(61, 30), 0, 0, r(7, 0), 48 + r(38, 0), 0] };
      [0, 1, 2].forEach(i => setTimeout(() => note(SCALE[r(6, 0)], .4), i * 80)); dressed();
    },
    async code(b) {
      const l = $('b', b);
      try { await navigator.clipboard.writeText(code()); l.textContent = 'Copied!'; b.classList.add('copied'); say('That’s me, in one line.'); }
      catch { getSelection().selectAllChildren($('code', b)); l.textContent = 'Selected'; }
      setTimeout(() => { l.textContent = 'Copy'; b.classList.remove('copied'); }, 1600);
    },
  };
  function perform(k) {
    const c = cats[0];
    if (mode !== 'follow') setMode(mode);
    if (toy) setToy(null);
    if (k !== 'trot') stay = { x: c.x, y: feet(c), until: performance.now() / 1000 + (k === 'nap' ? 6 : 3.2) };
    if (k === 'trot') { const v = view(); setToy('yarn'); ball.vx = pointer.x > v.l + v.w / 2 ? -1100 : 1100; ball.vy = -200; return; }
    if (k === 'swat') { stay = { x: c.x + 18, y: c.y, until: performance.now() / 1000 + 1.4 }; press = true; c.cmd = 3; say('Got it.', 1.6); }
    if (k === 'dizzy') { c.cmd = 6; say('Whoaaa.', 2.2); }
    if (k === 'purr') { c.cmd = 5; purr(); say('Purrr.', 2.2); }
    if (k === 'nap') { c.cmd = 7; idleAt = performance.now() / 1000 - 50; say('Zzz.', 2.4); }
  }

  const hex = c => '#' + c.toString(16).padStart(6, '0');
  function paint() {
    const on = { fish: toy === 'fish', yarn: toy === 'yarn', laser: toy === 'laser', perch: mode === 'perch', focus: mode === 'focus', call: mode === 'call', duo, sound };
    $$('[data-act]').forEach(b => { if (b.dataset.act in on && !b.matches('.leave')) b.setAttribute('aria-pressed', on[b.dataset.act]); });
    $$('[data-coat]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.coat === look.coat));
    $$('[data-eyes]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.eyes === look.eyes));
    $$('[data-pattern]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.pattern === look.style[9]));
    $$('[data-wear]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.wear === look.acc));
    $$('[data-preset]').forEach(b => { const p = PRESETS[b.dataset.preset]; b.setAttribute('aria-pressed', p.coat === look.coat && p.eyes === look.eyes && p.acc === look.acc && p.fluff === look.fluff && String(p.style) === String(look.style)); });
    const f = $('#fluff'), soft = look.fluff <= 0 ? 'Smooth' : look.fluff >= 100 ? 'Angora' : look.fluff + '%';
    f.value = look.fluff; f.style.setProperty('--v', look.fluff + '%'); f.setAttribute('aria-valuetext', soft); f.nextElementSibling.textContent = soft;
    $('#ticket code').textContent = code();
    const me = $('[data-act=cat]'); me.style.setProperty('--coat', hex(COATS[look.coat])); me.style.setProperty('--eyes', hex(EYES[look.eyes]));
  }

  // ---------- Controls ----------
  $('#coats').innerHTML = COATS.map((c, i) => `<button class="dot" data-coat="${i}" style="--c:${hex(c)}" aria-label="${COAT_NAMES[i]}" title="${COAT_NAMES[i]}"></button>`).join('');
  $('#eyes').innerHTML = EYES.map((c, i) => `<button class="dot eye" data-eyes="${i}" style="--c:${hex(c)}" aria-label="${EYE_NAMES[i]}" title="${EYE_NAMES[i]}"></button>`).join('');
  $('#patterns').innerHTML = PATTERNS.map((p, i) => `<button data-pattern="${i}">${p}</button>`).join('');
  $('#wear').innerHTML = WEAR.map((p, i) => `<button data-wear="${i}">${p}</button>`).join('');

  $('#fluff').addEventListener('input', e => { look.fluff = +e.target.value; idleAt = performance.now() / 1000; paint(); });
  $('#fluff').addEventListener('change', () => { if (cats.length) dressed(); });

  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!panel.hidden && !e.target.closest('#panel,[data-act=cat]')) openPanel(false);
    if (!b) return;
    const d = b.dataset;
    if (d.note) return openNote(d.note);
    if (d.eyesOn) { $('.chat').classList.toggle('cat', d.eyesOn === 'cat'); pressEyes(d.eyesOn); pop(); return; }
    if (!cats.length) return;
    const peg = springs.find(s => s.el === b);
    if (peg) ring(peg); else if (d.act !== 'surprise') pop();
    if (d.act) ACT[d.act](b);
    else if (d.verb) perform(d.verb);
    else if (d.coat) { look.coat = +d.coat; dressed(); }
    else if (d.eyes) { look.eyes = +d.eyes; dressed(); }
    else if (d.pattern) { look.style[9] = +d.pattern; dressed(); }
    else if (d.wear) { look.acc = b.matches('.peg') && look.acc === +d.wear ? 0 : +d.wear; dressed(); }
    else if (d.preset) { look = copyLook(PRESETS[d.preset]); dressed(); say(`I’m ${d.preset} now.`); }
  });
  const KEYS = { c: 'cat', t: 'fish', y: 'yarn', l: 'laser', p: 'perch', f: 'focus', d: 'duo', m: 'sound', s: 'surprise' };
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target && (e.target.isContentEditable || (e.target.type !== 'range' && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)))) return;
    if (e.key === 'Escape') {
      if (!panel.hidden) { openPanel(false); $('[data-act=cat]').focus(); }
      else if (toy) setToy(null);
      else if (mode !== 'follow') setMode(mode);
      return;
    }
    const act = KEYS[e.key.toLowerCase()];
    if (act && cats.length) {
      e.preventDefault();
      if (sound || act === 'sound') { audio ||= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); }
      if (act !== 'surprise') pop();
      ACT[act]();
    }
  });
  const pressEyes = k => $$('[data-eyes-on]').forEach(b => b.setAttribute('aria-pressed', b.dataset.eyesOn === k));
  $('#chime').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (sound) { audio ||= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); }
      const s = springs.find(q => q.el === $('#chime')); if (s) ring(s);
    }
  });

  // ---------- Pointer ----------
  let was = null;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    over = e.target.closest?.('#bar,#panel') || null;
    pointer.goal = null; pointer.touched = true; client = { x: e.clientX, y: e.clientY };
    if (was) { const d = Math.max(4, e.timeStamp - was.t); brush(e.pageX, e.pageY, (e.clientX - was.x) / d * 1000); }
    was = { x: e.clientX, y: e.clientY, t: e.timeStamp };
  }, { passive: true });
  addEventListener('pointerdown', e => {
    if (sound || e.target.closest('[data-act=sound]')) { audio ||= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); }
    const own = e.target.closest('button,a,.bar,#bar,#panel,#yarn');
    if (e.pointerType !== 'mouse' && !own) { client = null; pointer.goal = null; pointer.touched = true; lastTouch = performance.now() / 1000; pointer.x = e.pageX; pointer.y = e.pageY; }
    const s = springs.find(q => q.el.contains(e.target) && !q.el.matches('button'));
    if (s) ring(s);
    if (e.button || own || e.target.closest('.win,p,h1,h2,h3,li,img')) return;
    held = { x: e.pageX, y: e.pageY }; press = true;
  });
  for (const k of ['pointerup', 'pointercancel', 'blur']) addEventListener(k, () => { held = false; });
  addEventListener('dblclick', e => {
    if (!cats.length || e.target.closest('button,a,.bar,#bar,#panel,#yarn,.win,input,textarea,[contenteditable]')) return;
    if (mode !== 'follow') setMode(mode);
    toy = 'fish'; queue = 0; show(yarn, false); show(laser, false); document.body.classList.remove('lasering');
    drop(view(), { x: e.pageX, y: e.pageY }); say('Fish!'); paint();
  });

  yarn.addEventListener('pointerdown', e => {
    if (!ball) return;
    yarn.setPointerCapture(e.pointerId); e.preventDefault(); ball.grab = true;
    let lx = e.pageX, ly = e.pageY, lt = e.timeStamp;
    yarn.onpointermove = m => {
      const d = Math.max(.008, (m.timeStamp - lt) / 1000);
      ball.vx = .5 * ball.vx + .5 * (m.pageX - lx) / d; ball.vy = .5 * ball.vy + .5 * (m.pageY - ly) / d;
      ball.x = lx = m.pageX; ball.y = ly = m.pageY; lt = m.timeStamp;
    };
    yarn.onpointerup = yarn.onpointercancel = () => { ball.grab = false; ball.at = performance.now(); ball.vx = clamp(ball.vx, -1900, 1900); ball.vy = clamp(ball.vy, -1900, 1900); if (cats[0]) cats[0].cmd = 12; yarn.onpointermove = null; };
  });

  // ---------- Windows ----------
  function front(w) { $$('.win', stage).forEach(x => x.classList.toggle('front', x === w)); $('#app-name').textContent = w.dataset.app; }
  $$('.win', stage).forEach(w => {
    w.addEventListener('pointerdown', () => front(w));
    $('.bar', w).addEventListener('pointerdown', e => {
      if (e.button) return;
      const s = stage.getBoundingClientRect(), r = w.getBoundingClientRect(), ox = e.clientX - r.left, oy = e.clientY - r.top, bar = e.currentTarget, rim = stage.clientLeft;
      bar.setPointerCapture(e.pointerId); e.preventDefault();
      bar.onpointermove = m => {
        w.style.left = clamp(m.clientX - s.left - rim - ox, 60 - r.width, s.width - 80) + 'px';
        w.style.top = clamp(m.clientY - s.top - rim - oy, 34, s.height - 80) + 'px';
        if (mode === 'perch') stay = null;
      };
      bar.onpointerup = bar.onpointercancel = () => { bar.onpointermove = null; };
    });
  });
  // Re-measure springs & keep active toys inside viewport on resize
  let resizeT = 0;
  addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      measure(); night = box($('.night')).t;
      const v = view();
      if (ball) { ball.x = clamp(ball.x, v.l + 34, v.r - 34); ball.y = clamp(ball.y, v.t + 90, floor(v) - 10); }
      if (treat) { treat.x = clamp(treat.x, v.l + 50, v.r - 50); treat.y = clamp(treat.y, v.t + 60, floor(v) - 16); fish.style.left = (treat.x - 31) + 'px'; fish.style.top = (treat.y - 22) + 'px'; }
    }, 90);
  });
  // Scrolling away hangs up.
  new IntersectionObserver(([e]) => { if (!e.isIntersecting && mode === 'call') setMode('call'); }).observe(stage);

  const NOTES = {
    today: '<h3>Today</h3><ul class="todo"><li class="done">Reply to Hana about the print proofs</li><li>Finish the second chapter</li><li>Water the plants</li><li>Leave the desk before seven</li></ul><p>Type anything here. Mofu reacts to your cursor and never sees your keystrokes.</p>',
    kyoto: '<h3>Kyoto, in March</h3><p>Two nights near Demachiyanagi. Walk up the river in the morning, before the bikes.</p><p>Bring the small camera. Ask about the paper shop behind the shrine.</p>',
    soup: '<h3>Miso soup</h3><ul><li>Dashi, 600 ml</li><li>Two spoons of white miso</li><li>Silken tofu, cut small</li><li>Wakame, spring onion</li></ul><p>Miso goes in last, off the heat.</p>',
  };
  function openNote(k) { $('#note').innerHTML = NOTES[k]; $$('[data-note]').forEach(b => b.setAttribute('aria-pressed', b.dataset.note === k)); }
  $('#note').addEventListener('click', e => { const li = e.target.closest('.todo li'); if (li && e.offsetX < 30) { e.preventDefault(); li.classList.toggle('done'); } });

  const clock = () => { $('#clock').textContent = new Date().toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).replace(/,/g, ''); };
  clock(); setInterval(clock, 10000);
  openNote('kyoto'); front($('#film-win')); pressEyes('cat'); paint();

  { const v = view(), w = box($('#word')); pointer.x = v.r - (small() ? 95 : 190); pointer.y = w.t + w.h * .22; strollAt = performance.now() / 1000 + 1.300; }
  boot().then(() => {
    requestAnimationFrame(loop);
    setTimeout(() => { if (!toy && mode === 'follow') say(matchMedia('(hover: hover)').matches ? 'Move your mouse!' : 'Tap anywhere!', 4); }, 1500);
  }).catch(err => { console.error('Mofu engine:', err); });
})();
