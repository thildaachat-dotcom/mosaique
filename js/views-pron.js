// Labo de prononciation : coupes de la bouche, enregistrement + comparaison, courbe des tons (mandarin).
import { store } from './store.js';
import { META } from './content.js';
import { speak, recognitionAvailable, listen } from './speech.js';
import { esc, shuffle, similarity, normCJK, normArabic } from './textutil.js';
import { $, $$, cur, go, toast, header, sheet, pct } from './ui.js';
import { startSession } from './app.js';
import { mouthSVG, mouthText, MOUTH_LEGEND } from './mouth.js';
import { micAvailable, startRecording, pitchTrack, contourSVG, sandhi, CHAO, TONE_NAME } from './pitch.js';
import PRON from '../data/pron.js';

const main = () => $('#main');
const sounds = lang => PRON[lang] || [];

// ---------- Liste ----------
export function viewPron() {
  const lang = cur(), L = store.lang(lang);
  main().innerHTML = `${header('Prononciation', '#/explore')}
    <div class="page" data-lang="${lang}">
      <p class="muted">Les sons du ${esc(META[lang].name.toLowerCase())} qui posent problème aux francophones : où placer la langue et les lèvres, puis écoute, répète et compare-toi au modèle.</p>
      ${lang === 'zh' ? '<a class="card exam-teaser" href="#/tones"><div><b>📈 Courbe des tons</b><p class="small muted">Enregistre-toi et vois si ta voix monte, descend ou reste plate au bon moment.</p></div><span class="chev">›</span></a>' : ''}
      <a class="card exam-teaser" href="#/studio"><div><b>🎙 Studio : n\u2019importe quelle phrase</b><p class="small muted">Écoute le modèle, enregistre-toi, réécoute les deux à la suite.</p></div><span class="chev">›</span></a>
      <div class="lessons mt">${sounds(lang).map(s => { const st = L.pron[s.id]; return `<a class="lesson ${st ? 'done' : ''}" href="#/pron/${s.id}"><span class="ln" lang="${lang}">${st ? '✓' : '♪'}</span><span class="lt"><b lang="${lang}">${esc(s.title)}</b><small>${esc(s.sub)}${st ? ` · oreille ${pct(st.best)}` : ''}</small></span><span class="chev">›</span></a>`; }).join('')}</div>
      <div class="card mt"><h3>Ce que l\u2019app peut et ne peut pas noter</h3>
        <p class="small">Tout se passe sur ton téléphone, sans envoyer ta voix nulle part : les coupes, l\u2019enregistrement, la réécoute, la courbe de hauteur de ta voix (donc les tons du mandarin) et la vérification par la reconnaissance vocale de l\u2019appareil quand elle existe.</p>
        <p class="small muted">Une note son par son (« ton ㄲ ressemble à ㄱ ») demande un service payant d\u2019évaluation de prononciation, par exemple Azure Speech de Microsoft (facturé à la durée d\u2019audio analysée, avec une offre gratuite limitée) ou Speechace. Ce n\u2019est pas intégré : il faudrait un serveur pour protéger la clé.</p></div>
    </div>`;
}

// ---------- Un son ----------
export function viewPronItem(id) {
  const lang = id.slice(0, 2);
  const s = sounds(lang).find(x => x.id === id);
  if (!s) return go('#/pron');
  if (lang !== cur()) { store.state.settings.lang = lang; store.save(); }
  const st = store.lang(lang).pron[id];
  const withDiagram = s.items.filter(it => it.a);
  main().innerHTML = `${header(s.title, '#/pron')}
    <div class="page" data-lang="${lang}">
      <p class="muted">${esc(s.sub)}${st ? ` · meilleur score à l\u2019oreille ${pct(st.best)}` : ''}</p>
      <div class="card"><p>${esc(s.intro)}</p>
        ${withDiagram.length ? `<p class="small muted">👄 Chaque son ci-dessous a son schéma : ${MOUTH_LEGEND.replace(/<\/?p[^>]*>/g, '')}</p>` : ''}
      </div>
      ${s.items.map((it, k) => `<div class="card"><h3 lang="${lang}">${esc(it.label)}</h3>
        ${it.a ? `<div class="mouth-big">${mouthSVG(it.a, { title: it.label })}<p class="mouth-txt">👄 ${mouthText(it.a)}</p></div>` : ''}<p>${esc(it.desc)}</p>
        ${(it.ex || []).map(([w, fr]) => `<div class="pex"><span class="pex-w" lang="${lang}">${esc(w)}</span><span class="muted small">${esc(fr)}</span><span class="pex-b"><button class="play mini" data-say="${esc(w)}">▶︎</button><button class="play mini" data-say-slow="${esc(w)}">🐢</button><button class="play mini" data-rec="${esc(w)}" aria-label="M\u2019enregistrer">🎙</button></span></div>`).join('')}
      </div>`).join('')}
      ${s.tip ? `<div class="card hint"><b>Astuce</b><p>${esc(s.tip)}</p></div>` : ''}
      ${s.pairs ? `<div class="card"><h3>Entraîne ton oreille</h3><p class="small muted">${s.pairs.map(p => `<span lang="${lang}">${p.map(esc).join(' / ')}</span>`).join(' · ')}</p><button class="btn primary" id="ear">👂 Quiz : lequel entends-tu ? (12 questions)</button></div>` : ''}
    </div>`;
  $$('[data-rec]').forEach(b => b.onclick = () => recordSheet(lang, b.dataset.rec));
  const ear = $('#ear');
  if (ear) ear.onclick = () => {
    const exs = [];
    for (let i = 0; i < 12; i++) {
      const group = s.pairs[i % s.pairs.length], target = group[Math.floor(Math.random() * group.length)];
      exs.push({ k: 'mcq', lang, skill: 'listening', prompt: { label: 'Écoute et choisis ce que tu entends', audio: target, canSlow: true }, opts: shuffle(group).map(w => ({ t: w, v: w, native: true })), ans: target });
    }
    startSession({ kind: 'pron', lang, refId: id, title: 'Oreille : ' + s.title, exercises: shuffle(exs), back: '#/pron/' + id });
  };
}

// ---------- Enregistreur réutilisable ----------
// Monte un enregistreur dans `root` pour le texte `text`. Pour le mandarin, la courbe est comparée aux tons attendus.
export function mountRecorder(root, lang, text, { tones = null } = {}) {
  if (!micAvailable()) { root.innerHTML = '<p class="small muted">Le micro n\u2019est pas accessible dans ce navigateur. Sur iPhone, ouvre l\u2019app depuis Safari ou l\u2019écran d\u2019accueil et autorise le micro.</p>'; return; }
  let rec = null, last = null;
  root.innerHTML = `<div class="recbox">
      <div class="row gap wrap center"><button class="btn" data-a="model">▶︎ Modèle</button><button class="btn primary" data-a="rec">🎙 Enregistrer</button></div>
      <div class="meter"><span></span></div>
      <div class="rec-out"></div>
    </div>`;
  const meter = root.querySelector('.meter span'), out = root.querySelector('.rec-out'), btn = root.querySelector('[data-a=rec]');
  root.querySelector('[data-a=model]').onclick = () => speak(text, lang);
  const play = url => new Promise(res => { const a = new Audio(url); a.onended = res; a.onerror = res; a.play().catch(res); });
  const stop = async () => {
    if (!rec) return;
    btn.disabled = true;
    const r = await rec.stop(); rec = null; last = r;
    btn.disabled = false; btn.textContent = '🎙 Recommencer'; btn.classList.remove('recording'); meter.style.width = '0';
    if (r.dur < 0.25) { out.innerHTML = '<p class="small muted">Je n\u2019ai rien entendu. Parle plus près du micro.</p>'; return; }
    import('./rewards.js').then(m => m.onEvent('rec'));
    const track = pitchTrack(r.samples, r.rate);
    const { svg, res } = contourSVG(track, tones);
    out.innerHTML = `<div class="row gap wrap center mt"><button class="btn" data-a="me">▶︎ Moi</button><button class="btn" data-a="both">▶︎ Modèle puis moi</button>${recognitionAvailable() ? '<button class="btn ghost" data-a="sr">✓ Vérifier par reconnaissance</button>' : ''}</div>
      <p class="small muted mt">${tones ? 'Courbe de ta voix (trait plein) et tons attendus (pointillés).' : 'Courbe de la hauteur de ta voix : utile pour comparer ton intonation d\u2019un essai à l\u2019autre.'}</p>
      ${svg}
      ${tones && res.length ? `<ul class="tone-res">${res.map((j, k) => `<li class="${j.ok === true ? 'ok' : j.ok === false ? 'bad' : ''}"><b>${k + 1}.</b> ${esc(TONE_NAME[tones[k].half ? 3 : tones[k].tone])}${tones[k].half ? ' (demi-ton bas)' : ''} — ${esc(j.msg)}</li>`).join('')}</ul><p class="small muted">Analyse approximative : parle distinctement, syllabe par syllabe. La voix de synthèse du modèle ne peut pas être analysée, seule la tienne l\u2019est.</p>` : ''}
      <div class="sr-out"></div>`;
    out.querySelector('[data-a=me]').onclick = () => play(r.url);
    out.querySelector('[data-a=both]').onclick = () => speak(text, lang, { onend: () => setTimeout(() => play(r.url), 300) });
    const sr = out.querySelector('[data-a=sr]');
    if (sr) sr.onclick = async () => {
      const o = out.querySelector('.sr-out');
      o.innerHTML = '<p class="small">Parle maintenant…</p>';
      try {
        const alts = await listen(lang);
        const norm = lang === 'ar' ? normArabic : lang === 'en' ? (x => String(x).toLowerCase().replace(/[^a-z0-9]/g, '')) : normCJK;
        const best = Math.max(...alts.map(a => similarity(norm(a), norm(text))));
        o.innerHTML = `<p class="small">Compris : <b lang="${lang}">${esc(alts[0] || '—')}</b> · ${best >= 0.8 ? '✅ reconnu' : best >= 0.5 ? '🟡 presque' : '❌ pas reconnu'}</p><p class="small muted">La reconnaissance de l\u2019appareil devine des mots, elle ne note pas l\u2019accent : un bon résultat veut dire « compréhensible ».</p>`;
      } catch (err) { o.innerHTML = `<p class="small muted">${esc(err.message)}</p>`; }
    };
  };
  let starting = false;
  btn.onclick = async () => {
    if (starting) return;
    if (rec) return stop();
    starting = true;
    try {
      const mine = await startRecording({ maxSec: 6, onLevel: v => { meter.style.width = Math.round(v * 100) + '%'; } });
      rec = mine;
      btn.textContent = '■ Stop'; btn.classList.add('recording');
      setTimeout(() => { if (rec === mine) stop(); }, 6000);
    } catch (err) { rec = null; toast(err.name === 'NotAllowedError' ? 'Micro refusé : autorise-le dans Réglages › Safari › Micro' : 'Micro indisponible : ' + err.message, 3500); }
    finally { starting = false; }
  };
}

export function recordSheet(lang, text) {
  sheet(`<div class="word-head"><div class="word-big" lang="${lang}">${esc(text)}</div></div><div id="rec-here"></div>`, {
    onMount: async s => {
      const tones = lang === 'zh' ? await tonesOf(text).catch(() => null) : null;
      mountRecorder(s.querySelector('#rec-here'), lang, text, { tones });
    }
  });
}

// ---------- Studio ----------
export function viewStudio() {
  const lang = cur();
  const q = new URLSearchParams(location.hash.split('?')[1] || '').get('t') || '';
  main().innerHTML = `${header('Studio', '#/pron')}
    <div class="page" data-lang="${lang}">
      <form id="st-f" class="row gap"><input name="t" lang="${lang}" data-kb="${lang}" value="${esc(q)}" placeholder="Une phrase en ${esc(META[lang].name.toLowerCase())}" style="flex:1" required><button class="btn primary">OK</button></form>
      <p class="small muted">Astuce : touche 🎙 sur les fiches de mots et de sons pour t\u2019enregistrer directement.</p>
      <div id="st-rec" class="card"${q ? '' : ' hidden'}></div>
    </div>`;
  const draw = async t => {
    const box = $('#st-rec'); box.hidden = false;
    box.innerHTML = `<div class="word-big" lang="${lang}">${esc(t)}</div><div id="st-r"></div>`;
    const tones = lang === 'zh' ? await tonesOf(t).catch(() => null) : null;
    if (tones && tones.length > 8) toast('Phrase longue : l\u2019analyse des tons est plus fiable sur 1 à 4 syllabes');
    mountRecorder($('#st-r'), lang, t, { tones });
  };
  $('#st-f').onsubmit = e => { e.preventDefault(); const t = e.target.t.value.trim(); if (t) draw(t); };
  if (q) draw(q);
}

// ---------- Courbe des tons (mandarin) ----------
let PY = null;
async function tonesOf(text) {
  const hz = [...text].filter(c => /[\u4e00-\u9fff]/.test(c));
  if (!hz.length) return null;
  if (!PY) PY = (await import('../vendor/pinyin-pro.mjs')).pinyin;
  const arr = PY(hz.join(''), { toneType: 'num', type: 'array', toneSandhi: false });
  const tones = arr.map(p => { const m = /(\d)$/.exec(p); return m ? +m[1] % 5 : 0; });
  return sandhi(hz, tones);
}
const DRILL = [['妈', 'mā'], ['麻', 'má'], ['马', 'mǎ'], ['骂', 'mà'], ['你好', 'nǐ hǎo'], ['谢谢', 'xièxie'], ['中国', 'Zhōngguó'], ['老师', 'lǎoshī'], ['学生', 'xuésheng'], ['朋友', 'péngyou'], ['喜欢', 'xǐhuan'], ['不是', 'bú shì'], ['电话', 'diànhuà'], ['飞机', 'fēijī'], ['咖啡', 'kāfēi'], ['米饭', 'mǐfàn'], ['汉语', 'Hànyǔ'], ['北京', 'Běijīng'], ['可以', 'kěyǐ'], ['再见', 'zàijiàn']];
function idealSVG(tones) {
  const w = 300, h = 110, n = tones.length, seg = (w - 20) / n;
  return `<svg viewBox="0 0 ${w} ${h}" class="contour ideal">${[1, 2, 3, 4, 5].map(c => `<line class="ct-grid" x1="0" x2="${w}" y1="${h - 10 - (c - 1) * 22}" y2="${h - 10 - (c - 1) * 22}"/>`).join('')}
    ${tones.map((t, k) => { const ch = t.half ? [2, 1] : CHAO[t.tone]; return `<path class="ct-ref solid" d="M${ch.map((c, j) => `${(10 + k * seg + 8 + (seg - 16) * j / (ch.length - 1)).toFixed(1)},${h - 10 - (c - 1) * 22}`).join(' L')}"/>`; }).join('')}</svg>`;
}
export function viewTones() {
  if (cur() !== 'zh') { store.state.settings.lang = 'zh'; store.save(); }
  main().innerHTML = `${header('Courbe des tons', '#/pron')}
    <div class="page" data-lang="zh">
      <div class="card"><p>Chaque syllabe du mandarin a une mélodie : <b>1</b> haut et plat, <b>2</b> montant, <b>3</b> bas et creusé, <b>4</b> descendant. Choisis un mot, regarde la mélodie attendue, puis enregistre-toi : ta voix est analysée sur ton téléphone.</p></div>
      <div class="chips-row wrap">${DRILL.map(([w, p], i) => `<button class="chip" data-d="${i}" lang="zh">${w} <small>${p}</small></button>`).join('')}</div>
      <form id="tn-f" class="row gap mt"><input name="t" lang="zh" data-kb="zh" placeholder="ou tape des caractères (1 à 4)" style="flex:1"><button class="btn">OK</button></form>
      <div id="tn" class="card mt" hidden></div>
    </div>`;
  const show = async w => {
    const t = await tonesOf(w);
    if (!t) return toast('Tape des caractères chinois');
    const box = $('#tn'); box.hidden = false;
    box.innerHTML = `<div class="row between"><div class="word-big" lang="zh">${esc(w)}</div><div><button class="play" data-say="${esc(w)}" data-lang="zh">▶︎</button><button class="play slow" data-say-slow="${esc(w)}" data-lang="zh">🐢</button></div></div>
      <p class="small">${t.map((x, k) => `${k + 1}. ${esc(TONE_NAME[x.tone])}${x.half ? ', prononcé bas (devant une autre syllabe)' : ''}`).join('<br>')}</p>
      ${idealSVG(t)}
      <div id="tn-r"></div>`;
    mountRecorder($('#tn-r'), 'zh', w, { tones: t });
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  $$('[data-d]').forEach(b => b.onclick = () => show(DRILL[+b.dataset.d][0]));
  $('#tn-f').onsubmit = e => { e.preventDefault(); const v = e.target.t.value.trim(); if (v) show(v); };
}
