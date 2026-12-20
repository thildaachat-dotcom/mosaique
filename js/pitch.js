// Enregistrement au micro et analyse de la hauteur de la voix, entièrement dans le navigateur.
// Aucun son ne quitte l'appareil. Détection de la fréquence fondamentale : méthode NSDF (McLeod).

// ---------- Enregistrement ----------
export const micAvailable = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext));

export async function startRecording({ maxSec = 8, onLevel } = {}) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  const AC = window.AudioContext || window.webkitAudioContext;
  const ctx = new AC();
  if (ctx.state === 'suspended') await ctx.resume();
  const src = ctx.createMediaStreamSource(stream);
  const proc = ctx.createScriptProcessor(4096, 1, 1);
  const chunks = [];
  let total = 0, done = null;
  const finish = () => {
    if (done) return done;
    proc.disconnect(); src.disconnect();
    stream.getTracks().forEach(t => t.stop());
    const rate = ctx.sampleRate;
    ctx.close && ctx.close();
    const samples = new Float32Array(total);
    let o = 0; for (const c of chunks) { samples.set(c, o); o += c.length; }
    const trimmed = trimSilence(samples, rate);
    done = Promise.resolve({ samples: trimmed, rate, url: URL.createObjectURL(wavBlob(trimmed, rate)), dur: trimmed.length / rate });
    return done;
  };
  proc.onaudioprocess = e => {
    const d = e.inputBuffer.getChannelData(0);
    chunks.push(new Float32Array(d)); total += d.length;
    if (onLevel) { let s = 0; for (let i = 0; i < d.length; i += 4) s += d[i] * d[i]; onLevel(Math.min(1, Math.sqrt(s / (d.length / 4)) * 6)); }
    if (total / ctx.sampleRate > maxSec) finish();
  };
  src.connect(proc); proc.connect(ctx.destination);
  return { stop: finish };
}

function trimSilence(x, rate) {
  const win = Math.round(rate * 0.02);
  let peak = 0; const e = [];
  for (let i = 0; i < x.length; i += win) { let s = 0; for (let j = i; j < Math.min(x.length, i + win); j++) s += x[j] * x[j]; const r = Math.sqrt(s / win); e.push(r); if (r > peak) peak = r; }
  const th = peak * 0.08;
  let a = e.findIndex(r => r > th), b = e.length - 1 - [...e].reverse().findIndex(r => r > th);
  if (a < 0) return x;
  a = Math.max(0, a - 5); b = Math.min(e.length, b + 8);
  return x.slice(a * win, b * win);
}

export function wavBlob(x, rate) {
  const buf = new ArrayBuffer(44 + x.length * 2), v = new DataView(buf);
  const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true);
  v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 0x7fff, true);
  return new Blob([buf], { type: 'audio/wav' });
}

// ---------- Hauteur ----------
function downsample(x, rate, target = 16000) {
  const f = Math.max(1, Math.floor(rate / target));
  if (f === 1) return { y: x, r: rate };
  const y = new Float32Array(Math.floor(x.length / f));
  for (let i = 0; i < y.length; i++) { let s = 0; for (let j = 0; j < f; j++) s += x[i * f + j]; y[i] = s / f; }
  return { y, r: rate / f };
}

// Renvoie une suite de trames { t (s), f (Hz ou null), e (énergie relative) } toutes les 10 ms.
export function pitchTrack(samples, rate, { fmin = 70, fmax = 500 } = {}) {
  const { y, r } = downsample(samples, rate);
  const N = Math.round(r * 0.04), hop = Math.round(r * 0.01);
  const tmin = Math.floor(r / fmax), tmax = Math.min(N - 1, Math.ceil(r / fmin));
  const out = []; let peakE = 0;
  for (let s = 0; s + N + tmax < y.length || (s === 0 && y.length > N); s += hop) {
    let e = 0; for (let i = 0; i < N; i++) e += y[s + i] * y[s + i];
    e = Math.sqrt(e / N); if (e > peakE) peakE = e;
    const n = new Float32Array(tmax + 1);
    for (let t = tmin; t <= tmax; t++) {
      let ac = 0, m = 0;
      for (let i = 0; i < N; i++) { const a = y[s + i], b = y[s + i + t] || 0; ac += a * b; m += a * a + b * b; }
      n[t] = m ? 2 * ac / m : 0;
    }
    // pics positifs après le premier passage par zéro
    const peaks = []; let t = tmin;
    while (t <= tmax && n[t] > 0) t++;
    for (; t < tmax; t++) if (n[t] > 0 && n[t] >= n[t - 1] && n[t] >= n[t + 1]) peaks.push(t);
    let f = null;
    if (peaks.length) {
      const best = Math.max(...peaks.map(p => n[p]));
      if (best > 0.6) {
        const p = peaks.find(q => n[q] >= 0.88 * best);
        const a = n[p - 1], b = n[p], c = n[p + 1];
        const d = (a - c) / (2 * (a - 2 * b + c) || 1);
        f = r / (p + (isFinite(d) ? Math.max(-1, Math.min(1, d)) : 0));
      }
    }
    out.push({ t: s / r, f, e });
  }
  out.forEach(o => { o.e = peakE ? o.e / peakE : 0; if (o.e < 0.12) o.f = null; });
  // médiane glissante + correction des sauts d'octave
  const fs = out.map(o => o.f);
  out.forEach((o, i) => {
    if (o.f == null) return;
    const w = fs.slice(Math.max(0, i - 2), i + 3).filter(Boolean).sort((a, b) => a - b);
    const med = w[Math.floor(w.length / 2)];
    let f = o.f;
    if (f / med > 1.8) f /= 2; else if (med / f > 1.8) f *= 2;
    o.f = f;
  });
  // trames isolées = bruit
  out.forEach((o, i) => { if (o.f != null && out[i - 1]?.f == null && out[i + 1]?.f == null) o.f = null; });
  return out;
}

export const semitones = (f, ref) => 12 * Math.log2(f / ref);

// Portions voisées continues (syllabes probables), en indices de trames.
export function voicedRuns(track, minLen = 6, gap = 3) {
  const runs = []; let a = -1, last = -1;
  track.forEach((o, i) => {
    if (o.f != null) { if (a < 0) a = i; else if (i - last > gap) { runs.push([a, last]); a = i; } last = i; }
  });
  if (a >= 0) runs.push([a, last]);
  return runs.filter(([x, y]) => y - x + 1 >= minLen);
}

// ---------- Tons du mandarin ----------
// Contours de référence (échelle de Chao, 1 = grave, 5 = aigu).
export const CHAO = { 1: [5, 5], 2: [3, 5], 3: [2, 1, 1, 4], 4: [5, 1], 0: [3, 2] };
export const TONE_NAME = { 1: '1er ton (haut, plat)', 2: '2e ton (montant)', 3: '3e ton (bas, creusé)', 4: '4e ton (descendant)', 0: 'ton neutre (court, léger)' };

// Tons réellement prononcés : sandhi du 3e ton, de 不 et de 一.
export function sandhi(syl, tones) {
  const t = [...tones];
  for (let i = t.length - 2; i >= 0; i--) if (t[i] === 3 && t[i + 1] === 3) t[i] = 2;
  syl.forEach((s, i) => {
    const next = t[i + 1];
    if (next == null) return;
    if (s === '不' && tones[i] === 4 && next === 4) t[i] = 2;
    if (s === '一' && tones[i] === 1 && syl.length > 1) t[i] = next === 4 ? 2 : next ? 4 : 1;
  });
  // 3e ton non final : demi-3e ton (descend sans remonter)
  return t.map((x, i) => ({ tone: x, half: x === 3 && i < t.length - 1 }));
}

// Forme de la voix sur une syllabe : comparaison début / milieu / fin (en demi-tons).
export function shapeOf(st) {
  if (st.length < 4) return null;
  const q = k => { const a = st.slice(Math.floor(k * st.length), Math.max(Math.floor(k * st.length) + 1, Math.floor((k + 0.25) * st.length))); return a.reduce((x, y) => x + y, 0) / a.length; };
  const b = q(0), m = Math.min(q(0.35), q(0.5)), e = q(0.75);
  return { b, m, e, rise: e - b, dip: Math.min(b, e) - m };
}
export function judgeTone(shape, tone, half, level) {
  if (!shape) return { ok: null, msg: 'syllabe trop courte pour être analysée' };
  const { rise, dip, b } = shape;
  const hi = b - level; // hauteur de départ par rapport à ta voix moyenne
  if (tone === 1) return Math.abs(rise) < 2.2 ? { ok: true, msg: 'bien plat' } : { ok: false, msg: rise > 0 ? 'ta voix monte : garde-la haute et plate' : 'ta voix descend : garde-la haute et plate' };
  if (tone === 2) return rise > 1.5 ? { ok: true, msg: 'ça monte bien' } : { ok: false, msg: 'il faut monter nettement, comme une question « hein ? »' };
  if (tone === 4) return rise < -2 ? { ok: true, msg: 'ça descend bien' } : { ok: false, msg: 'il faut descendre franchement, du haut vers le bas, comme « non ! »' };
  if (tone === 3) {
    if (half) return rise < 0.5 && hi < 1.5 ? { ok: true, msg: 'bas, c\u2019est bien (demi-3e ton devant une autre syllabe)' } : { ok: false, msg: 'reste dans le grave, sans remonter' };
    return dip > 0.8 || (hi < 0 && rise > 1) ? { ok: true, msg: 'bien creusé' } : { ok: false, msg: 'descends dans le grave puis remonte un peu' };
  }
  return { ok: null, msg: 'ton neutre : court et léger' };
}

// ---------- Dessin ----------
// user : piste de hauteur ; ref : tableau de { tone, half } (mandarin) ou null.
export function contourSVG(track, ref = null, { w = 320, h = 160 } = {}) {
  const fs = track.map(o => o.f).filter(Boolean).sort((a, b) => a - b);
  if (fs.length < 5) return { svg: `<svg viewBox="0 0 ${w} ${h}" class="contour"><text x="${w / 2}" y="${h / 2}" class="ct-msg">Pas assez de voix détectée : rapproche-toi du micro.</text></svg>`, res: [] };
  const lo = fs[Math.floor(fs.length * 0.05)], hi = fs[Math.floor(fs.length * 0.95)];
  const mid = Math.sqrt(lo * hi);
  const span = Math.max(9, semitones(hi, lo) + 2);
  const Y = st => h / 2 - (st / span) * (h - 24);
  const n = track.length, X = i => 8 + (i / Math.max(1, n - 1)) * (w - 16);
  // courbe utilisateur
  let d = '', pen = false;
  track.forEach((o, i) => { if (o.f == null) { pen = false; return; } const s = semitones(o.f, mid); d += `${pen ? 'L' : 'M'}${X(i).toFixed(1)},${Y(s).toFixed(1)}`; pen = true; });
  let refPaths = '', labels = '';
  const res = [];
  if (ref && ref.length) {
    const runs = voicedRuns(track);
    let segs;
    if (runs.length === ref.length) segs = runs;
    else {
      const v = track.map((o, i) => o.f != null ? i : -1).filter(i => i >= 0);
      const a = v[0], b = v[v.length - 1], L = (b - a + 1) / ref.length;
      segs = ref.map((_, k) => [Math.round(a + k * L), Math.round(a + (k + 1) * L) - 1]);
    }
    const level = 0;
    ref.forEach((r, k) => {
      const [a, b] = segs[k];
      const chao = r.half ? [2, 1] : CHAO[r.tone] || CHAO[0];
      const pts = chao.map((c, j) => [X(a + (b - a) * j / (chao.length - 1)), Y(((c - 3) / 4) * span * 0.8)]);
      refPaths += `<path class="ct-ref" d="M${pts.map(p => p.map(z => z.toFixed(1)).join(',')).join(' L')}"/>`;
      const st = track.slice(a, b + 1).filter(o => o.f).map(o => semitones(o.f, mid));
      const j = judgeTone(shapeOf(st), r.tone, r.half, level);
      res.push(j);
      labels += `<text class="ct-lab ${j.ok === true ? 'ok' : j.ok === false ? 'bad' : ''}" x="${((X(a) + X(b)) / 2).toFixed(1)}" y="${h - 4}">${k + 1}${j.ok === true ? ' ✓' : j.ok === false ? ' ✗' : ''}</text>`;
    });
  }
  return {
    svg: `<svg viewBox="0 0 ${w} ${h}" class="contour" role="img" aria-label="Courbe de hauteur de ta voix">
      <line class="ct-mid" x1="0" x2="${w}" y1="${Y(0)}" y2="${Y(0)}"/>
      ${refPaths}<path class="ct-user" d="${d}"/>${labels}
    </svg>`, res
  };
}
