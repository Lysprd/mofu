// Mofu on the web: the desktop app's Rust engine (mofu-engine.js, WebAssembly) driven by this page.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const stage = $('#stage'), layer = $('#cats'), pill = $('#pill'), fish = $('#fish'), yarn = $('#yarn'), laser = $('#laser');
  const still = $('#still'), status = $('#status'), call = $('#call'), rate = $('#rate');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // Same values as the app: cat.go and profiles.go.
  const COATS = [0x070709, 0xe6d6b9, 0xb65a39, 0x444956, 0xb07982, 0x617361, 0x433049];
  const COAT_NAMES = ['Ink', 'Rice', 'Clay', 'Slate', 'Sakura', 'Moss', 'Plum'];
  const EYES = [0xffcf56, 0xffbe47, 0x77dfbf, 0x91ceff];
  const EYE_NAMES = ['Natural', 'Amber', 'Jade', 'Sky'];
  const PATTERNS = ['Solid', 'Tabby', 'Spotted', 'Bicolor'];
  const WEAR = ['None', 'Jiji', 'Scarf', 'Leaf', 'Beret', 'Tangerine', 'Glasses'];
  const PRESETS = {
    Nori: { style: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 65, 0], coat: 0, eyes: 0, acc: 0 },
    Mochi: { style: [4, 6, -4, 0, -8, 10, -15, 0, 0, 2, 59, 0], coat: 1, eyes: 2, acc: 3 },
    Yuzu: { style: [12, 4, 14, 0, 12, -6, 22, 0, 0, 1, 73, 0], coat: 2, eyes: 1, acc: 2 },
    'Pêche': { style: [6, 10, 6, 0, 8, 0, 14, 0, 0, 3, 65, 0], coat: 4, eyes: 3, acc: 1 },
    'Sésame': { style: [-4, 0, -6, 0, -10, 14, -20, 0, 0, 3, 69, 0], coat: 3, eyes: 2, acc: 0 },
  };
  const copyLook = l => ({ ...l, style: [...l.style] });
  let look = { ...copyLook(PRESETS.Nori), acc: 1 };

  let mode = 'follow';   // follow | perch | focus | call
  let toy = null;        // fish | yarn | laser
  let duo = false, sound = false;
  let engine = null, cats = [];
  let pointer = { x: 0, y: 0, touched: false }, client = null, held = false, press = false;
  let activeWin = $('#studio-win'), focusEnd = 0;
  let treat = null, ball = null, dot = null;

  const show = (el, on) => el.toggleAttribute('hidden', !on);   // SVG elements have no .hidden
  const feet = c => c.y + 39 * c.size / 136;
  const say = t => { status.textContent = t; };
  const box = el => { const r = el.getBoundingClientRect(); return { l: r.left + scrollX, t: r.top + scrollY, r: r.right + scrollX, b: r.bottom + scrollY, w: r.width, h: r.height }; };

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

  function makeCat(getLook, from) {
    const { x, n } = engine, ptr = x.mofu_engine_new();
    const req = x.mofu_web_alloc(240), hdr = x.mofu_web_alloc(96), pix = x.mofu_web_alloc(n * n * 4);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = n;
    layer.append(canvas);
    const ctx = canvas.getContext('2d');
    const cat = { x: from ? from.x : pointer.x, y: from ? from.y : pointer.y, dx: 0, dy: 0, size: 150, cmd: 0, hit: null, h: null, asleep: false, purrAt: -9, canvas };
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
      q[23] = COATS[l.coat] + 1; q[24] = EYES[l.eyes] + 1; q[25] = st[9] + l.acc * 4;
      q[26] = (st[10] ? st[10] - 1 : 64) / 100; q[28] = mode === 'focus' || mode === 'call' ? 20 : 45;
      x.mofu_engine_step(ptr, req, hdr, pix);
      const h = cat.h = Array.from(new Float64Array(x.memory.buffer, hdr, 12));
      cat.x = h[0] + cat.dx; cat.y = h[1] + cat.dy; cat.asleep = h[6] > .95;
      ctx.clearRect(0, 0, n, n);
      ctx.putImageData(new ImageData(new Uint8ClampedArray(x.memory.buffer, pix, n * n * 4), n, n), 0, 0, h[8], h[9], h[10] - h[8], h[11] - h[9]);
      effects(ctx, n, cat, t, unit);
      const side = 180 * unit;
      canvas.style.width = canvas.style.height = side + 'px';
      canvas.style.transform = `translate3d(${(cat.x - side / 2).toFixed(2)}px,${(cat.y - side / 2).toFixed(2)}px,0)`;
      if (sound && h[4] > .35 && t - cat.purrAt > 2.4) { cat.purrAt = t; purr(); }
    };
    cat.free = () => { x.mofu_engine_free(ptr); canvas.remove(); };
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

  // The app's purr, synthesised the same way (writePurr in live.go).
  let audio, purrBuf;
  function purr() {
    audio ||= new AudioContext();
    if (!purrBuf) {
      purrBuf = audio.createBuffer(1, 20400, 24000);
      const d = purrBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) {
        const t = i / 24000, w = 2 * Math.PI * t;
        d[i] = Math.sin(Math.PI * i / d.length) ** .65 * (.55 + .45 * Math.sin(25 * w)) * (.62 * Math.sin(52 * w) + .28 * Math.sin(104 * w) + .12 * Math.sin(156 * w)) * .3;
      }
    }
    const s = audio.createBufferSource(); s.buffer = purrBuf; s.connect(audio.destination); s.start();
  }

  // ---------- Where the cat wants to be ----------
  const inside = (p, b, m = 0) => p.x > b.l - m && p.x < b.r + m && p.y > b.t - m && p.y < b.b + m;
  const corner = s => ({ x: s.r - 62, y: s.b - (s.w < 700 ? 190 : 34) });

  function target(s, dt, t) {
    const cat = cats[0];
    if (mode === 'focus' || mode === 'call') return corner(s);
    if (treat) {
      if (!treat.eat) {
        const dx = treat.x - treat.lx, dy = treat.y - treat.ly, d = Math.hypot(dx, dy), step = Math.min(d, 260 * dt);
        if (d > 1) { treat.lx += dx / d * step; treat.ly += dy / d * step; }
        if (Math.hypot(cat.x - treat.x, feet(cat) - treat.y) < cat.size * .3 || t - treat.t > 9) { treat.eat = t; cat.cmd = 5; }
      } else {
        const p = (t - treat.eat) / 1.55, k = p < .33 ? .86 : p < .66 ? .66 : .45;
        fish.style.opacity = p > .66 ? clamp(1 - (p - .66) / .34, 0, 1) : 1;
        fish.style.scale = k; fish.style.translate = `0 ${Math.sin(p * 24) * 1.6}px`;
        if (p >= 1) { treat = null; show(fish, false); toy = null; paint(); say('All gone. Mofu is purring.'); }
      }
      if (treat) return { x: treat.lx, y: treat.ly, gap: 20 };
    }
    if (toy === 'yarn' && ball) return { x: ball.x, y: ball.y };
    if (toy === 'laser' && dot) return dot;
    if (mode === 'perch') { const w = box(activeWin); return { x: w.r - 96, y: w.t + 4 }; }
    return pointer;
  }

  function toys(s, dt) {
    if (toy === 'yarn' && ball) {
      if (!ball.grab) {
        const c = cats[0], d = Math.hypot(ball.x - c.x, ball.y - feet(c));
        if (d < c.size * .5 && performance.now() - ball.at > 900) {
          ball.at = performance.now();
          const a = Math.atan2(ball.y - feet(c), ball.x - c.x) + (Math.random() - .5) * 1.2, v = 260 + Math.random() * 240;
          ball.vx = Math.cos(a) * v; ball.vy = Math.sin(a) * v * .7;
        }
        ball.x += ball.vx * dt; ball.y += ball.vy * dt;
        const f = Math.exp(-1.5 * dt); ball.vx *= f; ball.vy *= f;
        const l = s.l + 40, r = s.r - 40, u = s.t + 70, b = s.b - (s.w < 700 ? 190 : 110);
        if (ball.x < l || ball.x > r) { ball.vx *= -.8; ball.x = clamp(ball.x, l, r); }
        if (ball.y < u || ball.y > b) { ball.vy *= -.8; ball.y = clamp(ball.y, u, b); }
      }
      ball.a += (ball.vx * dt) / 18;
      yarn.style.transform = `translate(${ball.x - s.l - 20}px,${ball.y - s.t - 20}px) rotate(${ball.a}rad)`;
    }
    if (toy === 'laser') {
      dot ||= { x: pointer.x, y: pointer.y, pace: 2.7 };
      const k = Math.min(1, dt * 11), gx = clamp(pointer.x, s.l + 20, s.r - 20), gy = clamp(pointer.y, s.t + 40, s.b - 20);
      dot.x += (gx - dot.x) * k; dot.y += (gy - dot.y) * k;
      laser.style.transform = `translate(${dot.x - s.l - 9}px,${dot.y - s.t - 9}px)`;
    }
  }

  // Until someone takes the pointer, Mofu strolls around the desktop alone.
  let strollAt = 0, strollI = 0;
  const STROLL = [[.52, .34], [.42, .7], [.2, .74], [.55, .6], [.62, .3]];
  function stroll(s, t) {
    if (pointer.touched || reduced || t < strollAt) return;
    strollAt = t + 4.2;
    const [a, b] = STROLL[strollI++ % STROLL.length];
    pointer.goal = { x: s.l + s.w * a, y: s.t + s.h * b };
  }

  // ---------- Loop: 30 Hz at rest, 10 Hz asleep, like the app ----------
  let last = 0, drawn = 0, idleAt = 0, lastT = { x: 0, y: 0 }, frames = 0, hzAt = 0, wasHeld = false;
  const trail = [];
  function loop(ms) {
    requestAnimationFrame(loop);
    const t = ms / 1000;
    if (document.hidden) { last = t; return; }
    const s = box(stage);
    const dt = clamp(t - last, .001, .06); last = t;
    if (client) { pointer.x = client.x + scrollX; pointer.y = client.y + scrollY; }
    stroll(s, t);
    if (pointer.goal) { const k = 1 - Math.exp(-dt * 1.7); pointer.x += (pointer.goal.x - pointer.x) * k; pointer.y += (pointer.goal.y - pointer.y) * k; }
    toys(s, dt);
    const g = target(s, dt, t), cat = cats[0];
    const free = g === pointer;
    const size = inside(g, s, 40) ? (s.w < 700 ? 108 : 156) : 96;
    if (Math.hypot(g.x - lastT.x, g.y - lastT.y) > .4 || held || press || cat.cmd || Math.abs(size - cat.size) > .5) idleAt = t;
    lastT = { x: g.x, y: g.y };
    const tick = cat.asleep && t - idleAt > 4 ? .1 : t - idleAt > 1.8 ? 1 / 30 : 0;
    if (t - drawn < tick - .004) return;
    drawn = t; frames++;
    if (t - hzAt > 1) { if (hzAt) rate.textContent = (cat.asleep ? 'asleep, ' : '') + Math.round(frames / (t - hzAt)) + ' Hz'; frames = 0; hzAt = t; }
    cat.size += (size - cat.size) * Math.min(1, dt * 9);

    // Scrolled far away? Come in from the edge of the screen rather than from another chapter.
    if (free && client && pointer.y > scrollY && pointer.y < scrollY + innerHeight) {
      const lo = scrollY - 110, hi = scrollY + innerHeight + 110;
      const m = cat.y < lo ? lo - cat.y : cat.y > hi ? hi - cat.y : 0;
      if (Math.abs(m) > 1) { cat.dy += m; }
    }
    const drag = free && held && wasHeld && Math.hypot(pointer.x - held.x, pointer.y - held.y) > 5;
    cat.step(t, g, { press: free && press, drag });
    wasHeld = !!held; press = false;

    trail.push({ x: g.x, y: g.y, t });
    while (trail.length > 2 && t - trail[1].t > .5) trail.shift();
    if (cats[1]) {
      const p = trail[0], away = mode === 'follow' ? 1 : 1.5;
      cats[1].size = cat.size * .86;
      cats[1].step(t, { x: p.x - 124 * away, y: p.y + (mode === 'perch' ? 0 : 34) }, {});
    }
    if (mode === 'focus') {
      const left = Math.max(0, Math.ceil(focusEnd - t)), txt = `Focus ${String(left / 60 | 0).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
      if (pill.textContent !== txt) pill.textContent = txt;
      pill.style.transform = `translate(${clamp(cat.x - s.l - 55, 8, s.w - 118)}px,${cat.y - s.t - (cat.asleep ? 44 : 96)}px)`;
    }
  }

  // ---------- Actions ----------
  function setMode(m) {
    const was = mode;
    mode = mode === m ? 'follow' : m;
    if (mode !== 'follow') { setToy(null); }
    call.hidden = mode !== 'call';
    pill.hidden = mode !== 'focus';
    if (mode === 'focus') { focusEnd = performance.now() / 1000 + 1500; say('Focus: 25 minutes on, 5 off. Mofu waits in the corner and stays quiet.'); }
    if (mode === 'call') say('Full-screen call. Mofu moves to the corner on its own.');
    if (mode === 'perch') say('Perched on the front window. Drag the window and Mofu comes along.');
    if (mode === 'follow') { if (was === 'focus') cats[0].cmd = 15; say(was === 'focus' ? 'Break time. A stretch first.' : 'Following your cursor.'); }
    paint();
  }
  function setToy(k) {
    toy = toy === k ? null : k;
    if (toy && mode !== 'follow') { mode = 'follow'; call.hidden = pill.hidden = true; }
    treat = null; show(fish, toy === 'fish'); show(yarn, toy === 'yarn'); show(laser, toy === 'laser');
    stage.classList.toggle('lasering', toy === 'laser'); dot = null;
    const s = box(stage), c = cats[0];
    if (toy === 'fish') {
      const right = c.x < (s.l + s.r) / 2, far = Math.min(230, s.w * .5);
      treat = { x: clamp(c.x + (right ? far : -far), s.l + 60, s.r - 60), y: clamp(feet(c) + (feet(c) > s.t + s.h * .6 ? -50 : 60), s.t + 110, s.b - (s.w < 700 ? 200 : 130)), lx: c.x, ly: c.y, t: performance.now() / 1000 };
      fish.style.cssText = `left:${treat.x - s.l - 26}px;top:${treat.y - s.t - 18}px`;
      say('A golden fish biscuit. Three bites, usually.');
    }
    if (toy === 'yarn') { ball = { x: s.l + s.w * .5, y: s.t + s.h * .45, vx: 180, vy: 90, a: 0, at: 0 }; say('Yarn ball. Throw it if you like.'); }
    if (toy === 'laser') say('Laser pointer. Move the dot around the desktop.');
    if (!toy && k) say('Following your cursor.');
    paint();
  }
  function setDuo(on) {
    duo = on;
    if (duo && !cats[1]) { const p = look.coat === 1 ? PRESETS.Nori : PRESETS.Mochi; cats[1] = makeCat(() => p, { x: cats[0].x - 90, y: cats[0].y + 20 }); }
    if (!duo && cats[1]) { cats[1].free(); cats.length = 1; }
    say(duo ? 'Duo Mode: a second cat, same desktop.' : 'Just the one cat again.');
    paint();
  }
  const ACT = {
    fish: () => setToy('fish'), yarn: () => setToy('yarn'), laser: () => setToy('laser'),
    perch: () => setMode('perch'), focus: () => setMode('focus'), call: () => setMode('call'),
    duo: () => setDuo(!duo),
    sound: () => { sound = !sound; if (sound) purr(); say(sound ? 'Purring on. Stroke Mofu slowly with the cursor.' : 'Purring off.'); paint(); },
    surprise() {
      const r = (n, o) => Math.floor(Math.random() * n) - o;
      look = { coat: r(7, 0), eyes: r(4, 0), acc: r(7, 0), style: [r(41, 15), r(35, 10), r(41, 15), 0, r(31, 15), r(31, 15), r(61, 30), 0, 0, r(4, 0), 48 + r(38, 0), 0] };
      say('A new cat. Copy its code to keep it.'); paint();
    },
    async code(b) {
      const p = { Name: 'Mofu', Style: look.style, Coat: look.coat, Eyes: look.eyes, Size: 1, Pace: 0, Gap: 0, Mode: 0, Nap: 0, Accessory: look.acc, Fixed: false, Once: false };
      const code = 'MOFU-' + btoa(JSON.stringify(p)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      try { await navigator.clipboard.writeText(code); say('Code copied. Paste it in the app’s Studio, under Profiles.'); b.textContent = 'Copied'; }
      catch { say(code); b.textContent = 'Shown below'; }
      setTimeout(() => { b.textContent = 'Copy code'; }, 1800);
    },
  };

  function paint() {
    const on = { fish: toy === 'fish', yarn: toy === 'yarn', laser: toy === 'laser', perch: mode === 'perch', focus: mode === 'focus', call: mode === 'call', duo, sound };
    $$('[data-act]').forEach(b => { if (b.dataset.act in on) b.setAttribute('aria-pressed', on[b.dataset.act]); });
    $$('[data-coat]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.coat === look.coat));
    $$('[data-eyes]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.eyes === look.eyes));
    $$('[data-pattern]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.pattern === look.style[9]));
    $$('[data-wear]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.wear === look.acc));
    $$('[data-preset]').forEach(b => { const p = PRESETS[b.dataset.preset]; b.setAttribute('aria-pressed', p.coat === look.coat && p.acc === look.acc && String(p.style) === String(look.style)); });
  }

  // ---------- Controls ----------
  const hex = c => '#' + c.toString(16).padStart(6, '0');
  $('#coats').innerHTML = COATS.map((c, i) => `<button class="dot" data-coat="${i}" style="--c:${hex(c)}" aria-label="${COAT_NAMES[i]}" title="${COAT_NAMES[i]}"></button>`).join('');
  $('#eyes').innerHTML = EYES.map((c, i) => `<button class="dot eye" data-eyes="${i}" style="--c:${hex(c)}" aria-label="${EYE_NAMES[i]}" title="${EYE_NAMES[i]}"></button>`).join('');
  $('#patterns').innerHTML = PATTERNS.map((p, i) => `<button data-pattern="${i}">${p}</button>`).join('');
  $('#wear').innerHTML = WEAR.map((p, i) => `<button data-wear="${i}">${p}</button>`).join('');

  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || !cats.length) return;
    const d = b.dataset;
    if (d.demo !== undefined) {
      stage.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
      const k = d.demo, active = mode === k || toy === k || (k === 'duo' && duo);
      setTimeout(() => { if (!active) ACT[k](b); }, reduced ? 0 : 550);
    } else if (d.act) ACT[d.act](b);
    else if (d.coat) { look.coat = +d.coat; paint(); }
    else if (d.eyes) { look.eyes = +d.eyes; paint(); }
    else if (d.pattern) { look.style[9] = +d.pattern; paint(); }
    else if (d.wear) { look.acc = +d.wear; paint(); }
    else if (d.preset) { look = copyLook(PRESETS[d.preset]); paint(); }
    else if (d.note) openNote(d.note);
  });

  // ---------- Pointer ----------
  addEventListener('pointermove', e => {
    pointer.goal = null; pointer.touched = true;
    if (e.pointerType === 'mouse') client = { x: e.clientX, y: e.clientY };
  }, { passive: true });
  addEventListener('pointerdown', e => {
    pointer.touched = true;
    if (e.pointerType !== 'mouse') {
      client = null; pointer.goal = null;
      if (!e.target.closest('button,a,.bar')) { pointer.x = e.pageX; pointer.y = e.pageY; }
    }
    if (e.button || e.target.closest('button,a,.win,.dock,p,h1,h2,h3,li,img,#yarn')) return;
    held = { x: e.pageX, y: e.pageY }; press = true;
    if (e.target.closest('#stage')) e.preventDefault();
  });
  for (const k of ['pointerup', 'pointercancel', 'blur']) addEventListener(k, () => { held = false; });

  yarn.addEventListener('pointerdown', e => {
    yarn.setPointerCapture(e.pointerId); e.preventDefault(); ball.grab = true;
    let lx = e.pageX, ly = e.pageY, lt = e.timeStamp;
    yarn.onpointermove = m => {
      const d = Math.max(.008, (m.timeStamp - lt) / 1000);
      ball.vx = .5 * ball.vx + .5 * (m.pageX - lx) / d; ball.vy = .5 * ball.vy + .5 * (m.pageY - ly) / d;
      ball.x = lx = m.pageX; ball.y = ly = m.pageY; lt = m.timeStamp;
    };
    yarn.onpointerup = yarn.onpointercancel = () => { ball.grab = false; ball.at = performance.now(); ball.vx = clamp(ball.vx, -1100, 1100); ball.vy = clamp(ball.vy, -1100, 1100); yarn.onpointermove = null; };
  });

  // ---------- Windows ----------
  function front(w) { activeWin = w; $$('.win', stage).forEach(x => x.classList.toggle('front', x === w)); $('#app-name').textContent = w.dataset.app; }
  $$('.win', stage).forEach(w => {
    w.addEventListener('pointerdown', () => front(w));
    $('.bar', w).addEventListener('pointerdown', e => {
      if (e.button) return;
      const s = stage.getBoundingClientRect(), r = w.getBoundingClientRect(), ox = e.clientX - r.left, oy = e.clientY - r.top, bar = e.currentTarget;
      bar.setPointerCapture(e.pointerId); e.preventDefault();
      bar.onpointermove = m => {
        w.style.left = clamp(m.clientX - s.left - ox, 60 - r.width, s.width - 60) + 'px';
        w.style.top = clamp(m.clientY - s.top - oy, 34, s.height - 110) + 'px';
        w.style.right = 'auto';
      };
      bar.onpointerup = bar.onpointercancel = () => { bar.onpointermove = null; };
    });
  });

  const NOTES = {
    today: '<h3>Today</h3><ul class="todo"><li class="done">Reply to Hana about the print proofs</li><li>Finish the second chapter</li><li>Water the plants</li><li>Leave the desk before seven</li></ul><p>Type anything here. Mofu reacts to your cursor and never sees your keystrokes.</p>',
    kyoto: '<h3>Kyoto, in March</h3><p>Two nights near Demachiyanagi. Walk up the river in the morning, before the bikes.</p><p>Bring the small camera. Ask about the paper shop behind the shrine.</p>',
    soup: '<h3>Miso soup</h3><ul><li>Dashi, 600 ml</li><li>Two spoons of white miso</li><li>Silken tofu, cut small</li><li>Wakame, spring onion</li></ul><p>Miso goes in last, off the heat.</p>',
  };
  function openNote(k) { $('#note').innerHTML = NOTES[k]; $$('[data-note]').forEach(b => b.setAttribute('aria-pressed', b.dataset.note === k)); }
  $('#note').addEventListener('click', e => { const li = e.target.closest('.todo li'); if (li && e.offsetX < 24) li.classList.toggle('done'); });

  const clock = () => { $('#clock').textContent = new Date().toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).replace(/,/g, ''); };
  clock(); setInterval(clock, 10000);
  openNote('today'); front($('#studio-win')); paint();

  const s = box(stage);
  pointer.x = s.l + s.w * .5; pointer.y = s.t + s.h * (s.w < 700 ? .7 : .5);
  boot().then(() => { still.remove(); requestAnimationFrame(loop); }).catch(err => { console.error('Mofu engine:', err); });
})();
