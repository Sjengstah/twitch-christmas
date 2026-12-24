// Christmas decoration: snow showers, lying snow, settings. Only draws while it is actually snowing.
let F = {}, flakes = [], until = 0, level = 0, raf = 0, last = 0, lastCmd = 0, timer = 0;
const $ = id => document.getElementById(id);
const cv = $('snow'), cx = cv.getContext('2d'), W = cv.width, H = cv.height;   // half size, scaled up: soft + cheap

function flake(anyY) {
  const z = Math.random();                                                     // 0 = far, 1 = near
  return { x: Math.random() * (W + 120) - 60, y: anyY ? Math.random() * H : -8, z, r: .9 + z * z * 3.3,
           v: 34 + z * 62, a: .4 + z * .5, p: Math.random() * 6.28, s: .5 + Math.random() * .9 };
}
function sprite() {                                                             // one soft dot, reused for every flake
  const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d');
  const r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.45, 'rgba(255,255,255,.85)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 32, 32); return c;
}
const DOT = sprite();

function frame(t) {
  raf = requestAnimationFrame(frame);
  if (t - last < 31) return;                                                    // max ~30 pictures per second
  const dt = Math.min(.1, (t - last) / 1000), snowing = Date.now() < until; last = t;
  level += ((snowing ? 1 : 0) - level) * Math.min(1, dt / (snowing ? 7 : 2.5));
  const want = Math.round(level * (Number(F.amount) || 170));
  if (snowing) while (flakes.length < want) flakes.push(flake(false));
  cx.clearRect(0, 0, W, H);
  const wind = 14 * Math.sin(t / 7000);
  for (let i = flakes.length - 1; i >= 0; i--) {
    const f = flakes[i];
    f.y += f.v * dt; f.x += (wind * (.4 + f.z) + Math.sin(t / 900 * f.s + f.p) * 9) * dt;
    if (f.y > H + 8) { if (snowing) flakes[i] = flake(false); else flakes.splice(i, 1); continue; }
    cx.globalAlpha = f.a; const d = f.r * 2.4; cx.drawImage(DOT, f.x - d / 2, f.y - d / 2, d, d);
  }
  if (!snowing && !flakes.length) { cancelAnimationFrame(raf); raf = 0; level = 0; cx.clearRect(0, 0, W, H); $('drift').classList.remove('deep'); }
}
function snow(sec) {
  until = Math.max(until, Date.now() + sec * 1000); $('drift').classList.add('deep');
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
}

function drift() {                                                              // lying snow along the bottom
  const c = $('drift'), g = c.getContext('2d'), w = c.width, h = c.height;
  const full = c.dataset.full === 'yes';                                         // yes = from edge to edge, no tapered ends
  const top = x => { const e = full ? 1 : Math.min(1, x / 60, (w - x) / 130);
    return h - e * (17 + 8 * Math.sin(x / 97) + 6 * Math.sin(x / 41 + 2) + 5 * Math.sin(x / 233 + 1)) - 2 * e; };
  g.clearRect(0, 0, w, h); g.beginPath(); g.moveTo(0, h);
  for (let x = 0; x <= w; x += 4) g.lineTo(x, top(x));
  g.lineTo(w, h); g.closePath();
  const s = g.createLinearGradient(0, h - 38, 0, h); s.addColorStop(0, '#ffffff'); s.addColorStop(.55, '#e9f0f8'); s.addColorStop(1, '#b9c9dc');
  g.fillStyle = s; g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 8; g.fill();
}

window.addEventListener('onWidgetLoad', o => {
  F = o.detail.fieldData || {};
  const on = k => F[k] !== 'no';
  $('tree').classList.toggle('off', !on('showTree')); $('garland').classList.toggle('off', !on('showGarland')); $('drift').classList.toggle('off', !on('showDrift'));
  $('tree').classList.toggle('right', F.treeSide === 'right');
  const st = $('stage').style; if (Number(F.treeSize)) st.setProperty('--treeH', Number(F.treeSize) + 'px'); st.setProperty('--tw', (Number(F.twinkle) || 4.8) + 's');
  // positions in pixels; an empty setting keeps the standard place from the CSS
  const px = (name, v) => { if (v !== undefined && v !== '' && !isNaN(v)) st.setProperty(name, Number(v) + 'px'); };
  px('--garTop', F.garlandTop); px('--treeX', F.treeX); px('--treeBottom', F.treeBottom); px('--driftBottom', F.driftBottom);
  drift();
  const every = Number(F.every), sec = Number(F.seconds) || 60;
  clearInterval(timer);
  if (every > 0) { timer = setInterval(() => snow(sec), every * 60000); setTimeout(() => snow(sec), 3000); }   // first shower right after loading
});
window.addEventListener('onEventReceived', o => {
  const d = o.detail, e = d.event || {};
  if (e.listener === 'widget-button' && e.field === 'testSnow') return snow(20);
  if (d.listener !== 'message' || F.chatSnow === 'no') return;
  const text = String((e.data && e.data.text) || '').trim().toLowerCase();
  if (text.split(/\s+/)[0] === '!snow' && Date.now() - lastCmd > 60000) { lastCmd = Date.now(); snow(Number(F.seconds) || 60); }
});
