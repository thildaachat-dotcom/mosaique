// Générateurs d'exercices + moteur d'exécution (reprise possible à tout moment).
import { vocab, allVocab, tokens, surface, reading, pron, sentenceHTML, readingOf, romajiOf, PRON_KIND, nativeKind, spaced, PRON_HINT } from './content.js';
import { review, logSkill, getCard } from './srs.js';
import { onAnswer as rewardAnswer } from './rewards.js';
import { speak, listen, recognitionAvailable } from './speech.js';
import { checkAnswer, esc, shuffle, pick, normCJK, normArabic, normFrench, similarity, kataToHira } from './textutil.js';

// ---------- Aides ----------
const sayOf = (lang, v) => v.say || v.w;
export function pronOfVocab(lang, v) {
  if (!v) return '';
  if (lang === 'ja') { const r = v.r || v.w; return r === v.w ? romajiOf(v) : `${r} · ${romajiOf(v)}`; }
  return v.r || '';
}
function acceptFor(lang, v) {
  const a = [{ v: v.w, kind: nativeKind(lang) }];
  if (lang === 'ja') { a.push({ v: v.r || v.w, kind: 'native' }); a.push({ v: romajiOf(v), kind: 'romaji' }); }
  else if (v.r) a.push({ v: v.r, kind: PRON_KIND[lang] });
  (v.forms || []).forEach(f => a.push({ v: f, kind: nativeKind(lang) }));
  return a;
}
function acceptSentence(lang, s) {
  const a = [{ v: surface(lang, s), kind: nativeKind(lang) }];
  if (lang === 'ja') { a.push({ v: reading('ja', s), kind: 'native' }); a.push({ v: pron('ja', s), kind: 'romaji' }); }
  else a.push({ v: reading(lang, s), kind: PRON_KIND[lang] });
  return a;
}
function distractors(lang, id, pool, n, field = 'fr') {
  const v = vocab(lang, id);
  const all = allVocab(lang);
  let cands = pool.filter(x => x !== id && all[x] && all[x][field] !== v[field]);
  const samePos = cands.filter(x => all[x].pos === v.pos);
  if (samePos.length >= n) cands = samePos;
  if (cands.length < n) {
    const extra = Object.keys(all).filter(x => x !== id && !cands.includes(x) && all[x].pos === v.pos && all[x][field] !== v[field]);
    cands = cands.concat(pick(extra, n - cands.length));
  }
  if (cands.length < n) {
    const extra = Object.keys(all).filter(x => x !== id && !cands.includes(x) && all[x][field] !== v[field]);
    cands = cands.concat(pick(extra, n - cands.length));
  }
  // éviter deux fois la même traduction
  const seen = new Set([v[field]]); const out = [];
  for (const c of shuffle(cands)) { if (!seen.has(all[c][field])) { seen.add(all[c][field]); out.push(c); } if (out.length >= n) break; }
  return out;
}
const isScript = v => ['hiragana', 'katakana', 'lettre', 'pinyin', 'kanji-base', 'voyelle'].includes(v.pos);

// ---------- Générateurs ----------
export function exRecognize(lang, id, pool) {
  const v = vocab(lang, id);
  const ds = distractors(lang, id, pool, 3);
  const opts = shuffle([id, ...ds]).map(x => ({ t: vocab(lang, x).fr, v: x }));
  return { k: 'mcq', lang, skill: 'reading', item: { id, dir: 'rec' }, prompt: { label: isScript(v) ? 'Quelle est la prononciation ?' : 'Que signifie ce mot ?', big: v.w, say: sayOf(lang, v), sub: isScript(v) ? '' : pronOfVocab(lang, v) }, opts, ans: id };
}
export function exProduce(lang, id, pool) {
  const v = vocab(lang, id);
  const ds = distractors(lang, id, pool, 3);
  const opts = shuffle([id, ...ds]).map(x => { const w = vocab(lang, x); return { t: w.w, sub: isScript(w) ? '' : pronOfVocab(lang, w), v: x, native: true }; });
  return { k: 'mcq', lang, skill: 'writing', item: { id, dir: 'prod' }, prompt: { label: isScript(v) ? 'Quel caractère correspond à ce son ?' : 'Comment dit-on…', big: v.fr, fr: true }, opts, ans: id };
}
export function exListen(lang, id, pool) {
  const v = vocab(lang, id);
  const ds = distractors(lang, id, pool, 3, 'w');
  const opts = shuffle([id, ...ds]).map(x => { const w = vocab(lang, x); return { t: w.w, sub: isScript(w) ? '' : w.fr, v: x, native: true }; });
  return { k: 'mcq', lang, skill: 'listening', item: { id, dir: 'rec' }, prompt: { label: 'Écoute et choisis ce que tu entends', audio: sayOf(lang, v) }, opts, ans: id };
}
export function exType(lang, id) {
  const v = vocab(lang, id);
  const hint = PRON_HINT[lang];
  if (isScript(v)) {
    return { k: 'type', lang, skill: 'reading', item: { id, dir: 'rec' }, prompt: { label: 'Écris la prononciation en lettres latines', big: v.w, say: sayOf(lang, v) }, accept: [{ v: v.fr.split(/[ —(]/)[0], kind: 'fr' }, ...(v.alt || []).map(a => ({ v: a, kind: 'fr' }))], show: v.fr, placeholder: 'ex. ka' };
  }
  return { k: 'type', lang, skill: 'writing', item: { id, dir: 'prod' }, prompt: { label: 'Traduis dans la langue étudiée', big: v.fr, fr: true }, accept: acceptFor(lang, v), show: `${v.w} — ${pronOfVocab(lang, v)}`, placeholder: hint };
}
export function exTranslateFr(lang, id) {
  const v = vocab(lang, id);
  if (/^\(anglais\)/.test(v.fr)) return exRecognize(lang, id, Object.keys(allVocab(lang)));
  return { k: 'type', lang, skill: 'reading', item: { id, dir: 'rec' }, prompt: { label: 'Traduis en français', big: v.w, say: sayOf(lang, v), sub: pronOfVocab(lang, v) }, accept: [v.fr, ...(v.alt || [])].flatMap(x => x.split(/[\/;,]| ou /)).map(x => ({ v: x.replace(/\(.*?\)/g, '').trim(), kind: 'fr' })).filter(x => x.v), show: v.fr, placeholder: 'en français' };
}
export function exSpeakWord(lang, id) {
  const v = vocab(lang, id);
  return { k: 'speak', lang, skill: 'speaking', item: { id, dir: 'prod' }, text: v.w, say: sayOf(lang, v), show: pronOfVocab(lang, v), fr: v.fr };
}
export function exMatch(lang, ids) {
  return { k: 'match', lang, skill: 'reading', pairs: ids.slice(0, 5).map(id => { const v = vocab(lang, id); return { id, a: v.w, b: isScript(v) ? v.fr.split(/[ —(]/)[0] : v.fr }; }) };
}
export function exFlash(lang, id, dir = 'rec') { return { k: 'flash', lang, item: { id, dir } }; }

// Tons (mandarin) : on entend une syllabe et on identifie le ton.
const TONE_LABELS = ['Ton neutre (léger)', '1er ton — haut et plat ¯', '2e ton — montant ˊ', '3e ton — descend puis remonte ˇ', '4e ton — descendant ˋ'];
export function toneOf(py) {
  const n = py.normalize('NFD');
  if (/\u0304/.test(n)) return 1; if (/\u0301/.test(n)) return 2; if (/\u030C/.test(n)) return 3; if (/\u0300/.test(n)) return 4; return 0;
}
export function exTone(lang, id) {
  const v = vocab(lang, id);
  if (!v || !v.r || /\s/.test(v.r) || [...v.w].length !== 1) return null;
  const t = toneOf(v.r);
  return { k: 'mcq', lang, skill: 'listening', item: { id, dir: 'rec' }, prompt: { label: 'Quel ton entends-tu ?', audio: v.w, canSlow: true }, opts: [1, 2, 3, 4, 0].map(n => ({ t: TONE_LABELS[n], v: n })), ans: t, after: v.ex || null, explain: `${v.w} = ${v.r} : ${v.fr}` };
}

// Phrases : { t, fr }
export function exOrder(lang, s) {
  let t = tokens(lang, s.t).filter(x => !x.punct);
  if (lang === 'ko') t = t.reduce((a, x) => { if (x.j && a.length) a[a.length - 1] += x.s; else a.push(x.s); return a; }, []);
  else t = t.map(x => x.s);
  if (t.length < 2 || t.length > 9) return null;
  return { k: 'order', lang, skill: 'writing', prompt: { label: 'Reconstitue la phrase', big: s.fr, fr: true }, tiles: shuffle(t.map((x, i) => x + '\u2063' + i)), ans: t, joiner: spaced(lang) ? ' ' : '', show: surface(lang, s.t), say: surface(lang, s.t) };
}
export function exComprehend(lang, s, others) {
  const opts = shuffle([s.fr, ...pick(others.filter(o => o.fr !== s.fr).map(o => o.fr), 3)]).map(x => ({ t: x, v: x }));
  return { k: 'mcq', lang, skill: 'reading', prompt: { label: 'Que signifie cette phrase ?', sent: s.t, say: surface(lang, s.t) }, opts, ans: s.fr };
}
export function exListenSentence(lang, s, others) {
  const opts = shuffle([s.fr, ...pick(others.filter(o => o.fr !== s.fr).map(o => o.fr), 3)]).map(x => ({ t: x, v: x }));
  return { k: 'mcq', lang, skill: 'listening', prompt: { label: 'Écoute : que dit-on ?', audio: surface(lang, s.t) }, opts, ans: s.fr, after: s.t };
}
export function exDictation(lang, s) {
  const hint = PRON_HINT[lang];
  return { k: 'type', lang, skill: 'listening', prompt: { label: 'Dictée : écris ce que tu entends', audio: surface(lang, s.t), canSlow: true }, accept: acceptSentence(lang, s.t), show: `${surface(lang, s.t)}<br><small>${esc(pron(lang, s.t))}</small><br><small>${esc(s.fr)}</small>`, placeholder: hint, long: true };
}
export function exTranslateSentence(lang, s) {
  return { k: 'type', lang, skill: 'writing', prompt: { label: 'Traduis cette phrase', big: s.fr, fr: true }, accept: acceptSentence(lang, s.t), show: `${surface(lang, s.t)}<br><small>${esc(pron(lang, s.t))}</small>`, placeholder: 'dans la langue étudiée', long: true };
}
export function exSpeakSentence(lang, s) {
  return { k: 'speak', lang, skill: 'speaking', text: surface(lang, s.t), say: surface(lang, s.t), show: pron(lang, s.t), fr: s.fr };
}
export function exCloze(lang, s) {
  const t = tokens(lang, s.t);
  const cands = t.map((x, i) => ({ x, i })).filter(o => o.x.id && !o.x.punct);
  if (!cands.length) return null;
  const { x, i } = pick(cands, 1)[0];
  const pool = Object.keys(allVocab(lang)).filter(id => id !== x.id && vocab(lang, id).pos === vocab(lang, x.id)?.pos);
  const ds = pick(pool, 3).map(id => vocab(lang, id).w).filter(w => w !== x.s);
  const sentence = lang === 'ko' ? t.map((y, j) => (j && !y.j && !y.punct ? ' ' : '') + (j === i ? '＿＿' : y.s)).join('') : t.map((y, j) => j === i ? '＿＿' : y.s).join(lang === 'ar' || lang === 'en' ? ' ' : '');
  return { k: 'mcq', lang, skill: 'reading', item: { id: x.id, dir: 'prod' }, prompt: { label: 'Complète la phrase', bigNative: sentence, sub: s.fr }, opts: shuffle([x.s, ...ds]).map(w => ({ t: w, v: w, native: true })), ans: x.s, after: s.t };
}

// Paquet d'exercices pour une leçon : progression reconnaissance → écoute → production → phrases.
export function lessonExercises(lang, lesson, { intensive = false } = {}) {
  const ids = lesson.vocab || [];
  const pool = ids.length >= 4 ? ids : Object.keys(allVocab(lang));
  const sents = lesson.sentences || [];
  const ex = [];
  const script = ids.length && isScript(vocab(lang, ids[0]));
  ids.forEach(id => ex.push(exRecognize(lang, id, pool)));
  if (ids.length >= 4) ex.push(exMatch(lang, pick(ids, 5)));
  pick(ids, Math.min(ids.length, script ? 5 : 4)).forEach(id => ex.push(exListen(lang, id, pool)));
  pick(ids, Math.min(ids.length, script ? 4 : 4)).forEach(id => ex.push(exProduce(lang, id, pool)));
  if (script) pick(ids, Math.min(ids.length, intensive ? 5 : 3)).forEach(id => ex.push(exType(lang, id)));
  else pick(ids, Math.min(ids.length, intensive ? 4 : 2)).forEach(id => ex.push(exType(lang, id)));
  sents.forEach((s, i) => {
    const kinds = [() => exOrder(lang, s), () => exComprehend(lang, s, sents), () => exListenSentence(lang, s, sents), () => exCloze(lang, s)];
    const e = kinds[i % kinds.length]() || exComprehend(lang, s, sents);
    if (e) ex.push(e);
  });
  if (lesson.toneDrill) ids.forEach(id => { const t = exTone(lang, id); if (t) ex.splice(Math.min(ex.length, 2 + Math.floor(Math.random() * ex.length)), 0, t); });
  if (sents.length) {
    ex.push(exDictation(lang, pick(sents, 1)[0]));
    if (intensive) { const s = pick(sents, 1)[0]; ex.push(exTranslateSentence(lang, s)); }
    if (recognitionAvailable()) ex.push(exSpeakSentence(lang, pick(sents, 1)[0]));
  }
  return ex.filter(Boolean);
}

// Exercices de révision à partir des fiches dues.
export function reviewExercises(lang, items, mode) {
  const all = Object.keys(allVocab(lang));
  const ex = [];
  for (const it of items) {
    const v = vocab(lang, it.id);
    if (!v) continue;
    const c = getCard(lang, it.id);
    const confused = c ? Object.entries(c.conf || {}).sort((a, b) => b[1] - a[1]).map(x => x[0]).filter(x => vocab(lang, x)) : [];
    const pool = confused.length ? [...confused, ...pick(all, 6)] : all;
    if (mode === 'light') {
      ex.push(Math.random() < 0.5 ? exFlash(lang, it.id, it.dir) : (it.dir === 'rec' ? exRecognize(lang, it.id, pool) : exProduce(lang, it.id, pool)));
    } else if (mode === 'intense') {
      const r = Math.random();
      if (it.dir === 'rec') ex.push(r < 0.4 ? exListen(lang, it.id, pool) : r < 0.7 ? exTranslateFr(lang, it.id) : exRecognize(lang, it.id, pool));
      else ex.push(r < 0.6 ? exType(lang, it.id) : r < 0.8 && recognitionAvailable() && !isScript(v) ? exSpeakWord(lang, it.id) : exProduce(lang, it.id, pool));
      if (v.ex && Math.random() < 0.35) { const s = { t: v.ex, fr: v.exfr }; const e = Math.random() < 0.5 ? exDictation(lang, s) : exOrder(lang, s); if (e) ex.push(e); }
    } else {
      if (it.dir === 'rec') ex.push(Math.random() < 0.35 ? exListen(lang, it.id, pool) : exRecognize(lang, it.id, pool));
      else ex.push(Math.random() < 0.4 ? exType(lang, it.id) : exProduce(lang, it.id, pool));
    }
  }
  return ex;
}

// ---------- Moteur ----------
export class Runner {
  constructor(root, state, hooks) {
    this.root = root; this.s = state; this.h = hooks;
    this.s.i = this.s.i || 0; this.s.results = this.s.results || []; this.s.retried = this.s.retried || [];
    this.render();
  }
  get ex() { return this.s.exercises[this.s.i]; }
  progress() { return this.s.i / this.s.exercises.length; }
  render() {
    const e = this.ex;
    if (!e) return this.finish();
    this.t0 = Date.now();
    this.answered = false;
    const pct = Math.round(this.progress() * 100);
    this.root.innerHTML = `
      <div class="runner">
        <div class="run-top">
          <button class="icon-btn" data-act="quit" aria-label="Quitter">✕</button>
          <div class="bar"><span style="width:${pct}%"></span></div>
          <span class="run-count">${this.s.i + 1}/${this.s.exercises.length}</span>
        </div>
        <div class="run-body"></div>
        <div class="run-foot"></div>
      </div>`;
    this.root.querySelector('[data-act=quit]').onclick = () => this.h.onQuit && this.h.onQuit();
    const body = this.root.querySelector('.run-body');
    ({ mcq: this.rMcq, type: this.rType, order: this.rOrder, match: this.rMatch, flash: this.rFlash, speak: this.rSpeak })[e.k].call(this, body, e);
    this.h.onProgress && this.h.onProgress(this.s);
  }
  promptHTML(e) {
    const p = e.prompt || {};
    const lang = e.lang;
    let h = `<p class="run-label">${esc(p.label || '')}</p>`;
    if (p.audio) h += `<div class="audio-row"><button class="play big" data-say="${esc(p.audio)}">▶︎</button>${p.canSlow ? `<button class="play slow" data-say-slow="${esc(p.audio)}">🐢</button>` : ''}</div>`;
    if (p.big) h += `<div class="run-big ${p.fr ? 'fr' : 'native'}" ${p.fr ? '' : `lang="${lang}"`}>${esc(p.big)}${p.say ? ` <button class="play mini" data-say="${esc(p.say)}">▶︎</button>` : ''}</div>`;
    if (p.bigNative) h += `<div class="run-big native cloze" lang="${lang}">${esc(p.bigNative)}</div>`;
    if (p.sent) h += `<div class="run-sent">${sentenceHTML(lang, p.sent)} ${p.say ? `<button class="play mini" data-say="${esc(p.say)}">▶︎</button>` : ''}</div>`;
    if (p.sub) h += `<p class="run-sub">${esc(p.sub)}</p>`;
    if (p.passage) h = `<div class="run-passage" lang="${lang}">${esc(p.passage).replace(/\n/g, '<br>')}</div>` + h;
    return h;
  }
  autoplay(e) { const a = e.prompt?.audio; if (a) setTimeout(() => speak(a, e.lang), 250); }
  rMcq(body, e) {
    body.innerHTML = this.promptHTML(e) + `<div class="opts">${e.opts.map((o, i) => `<button class="opt ${o.native ? 'native' : ''}" data-i="${i}" ${o.native ? `lang="${e.lang}"` : ''}><span>${esc(o.t)}</span>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</button>`).join('')}</div>`;
    body.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (this.answered) return;
      const o = e.opts[+b.dataset.i];
      const ok = o.v === e.ans;
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) body.querySelectorAll('.opt').forEach((x, i) => { if (e.opts[i].v === e.ans) x.classList.add('right'); });
      const confused = !ok && e.item && typeof o.v === 'string' && vocab(e.lang, o.v) ? o.v : null;
      const correct = e.opts.find(o => o.v === e.ans);
      this.done(ok, { confused, answer: correct ? correct.t + (correct.sub ? ' — ' + correct.sub : '') : '' });
    });
    this.autoplay(e);
  }
  rType(body, e) {
    const kb = (e.accept || []).some(a => a.kind !== 'fr') ? ` data-kb="${e.lang}"` : '';
    body.innerHTML = this.promptHTML(e) + `
      <form class="type-form" autocomplete="off">
        ${e.long ? `<textarea class="type-in"${kb} rows="2" placeholder="${esc(e.placeholder || '')}" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>` : `<input class="type-in"${kb} placeholder="${esc(e.placeholder || '')}" autocapitalize="off" autocorrect="off" spellcheck="false">`}
        <div class="row gap"><button type="button" class="btn ghost" data-act="idk">Je ne sais pas</button><button class="btn primary" type="submit">Vérifier</button></div>
      </form>`;
    const f = body.querySelector('form'), inp = body.querySelector('.type-in');
    const submit = (giveUp) => {
      if (this.answered) return;
      const r = giveUp ? { ok: false, score: 0 } : checkAnswer(inp.value, e.accept);
      inp.disabled = true;
      this.done(r.ok, { answer: e.show, typo: r.ok && !r.exact, html: true, hard: r.ok && !r.exact });
    };
    f.onsubmit = ev => { ev.preventDefault(); submit(false); };
    inp.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.shiftKey && e.long) { ev.preventDefault(); submit(false); } });
    body.querySelector('[data-act=idk]').onclick = () => submit(true);
    setTimeout(() => inp.focus(), 50);
    this.autoplay(e);
  }
  rOrder(body, e) {
    const picked = [];
    const disp = t => t.split('\u2063')[0];
    const draw = () => {
      body.innerHTML = this.promptHTML(e) + `
        <div class="order-ans ${e.lang === 'ar' ? 'rtl' : ''}" lang="${e.lang}">${picked.map((t, i) => `<button class="tile in" data-p="${i}">${esc(disp(t))}</button>`).join('') || '<span class="muted">Touche les mots dans l\u2019ordre</span>'}</div>
        <div class="order-pool ${e.lang === 'ar' ? 'rtl' : ''}" lang="${e.lang}">${e.tiles.map((t, i) => `<button class="tile ${picked.includes(t) ? 'used' : ''}" data-t="${i}">${esc(disp(t))}</button>`).join('')}</div>
        <div class="row end"><button class="btn primary" data-act="check" ${picked.length ? '' : 'disabled'}>Vérifier</button></div>`;
      body.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { if (this.answered) return; const t = e.tiles[+b.dataset.t]; if (!picked.includes(t)) { picked.push(t); draw(); } });
      body.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { if (this.answered) return; picked.splice(+b.dataset.p, 1); draw(); });
      const c = body.querySelector('[data-act=check]');
      if (c) c.onclick = () => {
        const got = picked.map(disp);
        const ok = got.length === e.ans.length && got.every((x, i) => x === e.ans[i]);
        body.querySelector('.order-ans').classList.add(ok ? 'right' : 'wrong');
        this.done(ok, { answer: e.show });
        if (e.say) speak(e.say, e.lang);
      };
    };
    draw();
  }
  rMatch(body, e) {
    const left = shuffle(e.pairs.map((p, i) => ({ i, t: p.a }))), right = shuffle(e.pairs.map((p, i) => ({ i, t: p.b })));
    let sel = null, found = 0, errors = 0;
    body.innerHTML = `<p class="run-label">Associe les paires</p><div class="match"><div class="col">${left.map(x => `<button class="tile m native" lang="${e.lang}" data-side="a" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div><div class="col">${right.map(x => `<button class="tile m" data-side="b" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div></div>`;
    body.querySelectorAll('.tile.m').forEach(b => b.onclick = () => {
      if (b.classList.contains('done')) return;
      if (b.dataset.side === 'a') speak(e.pairs[+b.dataset.i].a, e.lang);
      if (!sel || sel.dataset.side === b.dataset.side) { body.querySelectorAll('.tile.m.sel').forEach(x => x.classList.remove('sel')); sel = b; b.classList.add('sel'); return; }
      if (sel.dataset.i === b.dataset.i) {
        [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); });
        found++; sel = null;
        if (found === e.pairs.length) this.done(errors <= 1, { answer: errors ? `${errors} erreur(s)` : 'Parfait !' });
      } else {
        errors++; const a = sel; [a, b].forEach(x => x.classList.add('shake')); setTimeout(() => [a, b].forEach(x => x.classList.remove('shake', 'sel')), 400); sel = null;
        const pa = e.pairs[+(a.dataset.side === 'a' ? a : b).dataset.i];
        const pb = e.pairs[+(a.dataset.side === 'b' ? a : b).dataset.i];
        review(e.lang, pa.id, 'rec', 0, pb.id);
      }
    });
  }
  rFlash(body, e) {
    const v = vocab(e.lang, e.item.id);
    const front = e.item.dir === 'rec'
      ? `<div class="run-big native" lang="${e.lang}">${esc(v.w)}</div>`
      : `<div class="run-big fr">${esc(v.fr)}</div>`;
    body.innerHTML = `<p class="run-label">${e.item.dir === 'rec' ? 'Te souviens-tu du sens ?' : 'Te souviens-tu du mot ?'}</p><div class="flash">${front}<div class="flash-back hidden">
      <div class="run-big native small" lang="${e.lang}">${esc(v.w)} <button class="play mini" data-say="${esc(sayOf(e.lang, v))}">▶︎</button></div>
      <p class="run-sub">${esc(pronOfVocab(e.lang, v))}</p><p class="fr-big">${esc(v.fr)}</p>
      ${v.ex ? `<div class="run-sent small">${sentenceHTML(e.lang, v.ex)}</div><p class="muted">${esc(v.exfr || '')}</p>` : ''}</div></div>
      <div class="row center"><button class="btn primary" data-act="flip">Afficher la réponse</button></div>
      <div class="grades hidden"><button class="btn bad" data-g="0">Oublié</button><button class="btn warn" data-g="1">Difficile</button><button class="btn ok" data-g="2">Bien</button><button class="btn info" data-g="3">Facile</button></div>`;
    if (e.item.dir === 'rec') speak(sayOf(e.lang, v), e.lang);
    body.querySelector('[data-act=flip]').onclick = ev => {
      body.querySelector('.flash-back').classList.remove('hidden'); ev.target.classList.add('hidden');
      body.querySelector('.grades').classList.remove('hidden');
      if (e.item.dir === 'prod') speak(sayOf(e.lang, v), e.lang);
    };
    body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { this.done(+b.dataset.g > 0, { grade: +b.dataset.g, silent: true }); this.next(); });
  }
  rSpeak(body, e) {
    body.innerHTML = `<p class="run-label">Prononce à voix haute</p>
      <div class="run-big native" lang="${e.lang}">${esc(e.text)}</div><p class="run-sub">${esc(e.show)}</p><p class="muted center">${esc(e.fr)}</p>
      <div class="audio-row"><button class="play" data-say="${esc(e.say)}">▶︎ Modèle</button><button class="play slow" data-say-slow="${esc(e.say)}">🐢 Lent</button></div>
      <div class="row center"><button class="btn primary mic" data-act="rec">🎙 Parler</button></div><p class="speak-res center muted"></p>
      <div class="row center"><button class="btn ghost" data-act="skip">Je ne peux pas parler maintenant</button></div>`;
    const res = body.querySelector('.speak-res');
    body.querySelector('[data-act=rec]').onclick = async (ev) => {
      ev.target.disabled = true; res.textContent = 'J\u2019écoute…';
      try {
        const alts = await listen(e.lang);
        const N = e.lang === 'ar' ? normArabic : e.lang === 'en' ? normFrench : (s => normCJK(kataToHira(s)));
        const target = N(e.text);
        let best = 0, heard = alts[0];
        for (const a of alts) { const s = similarity(N(a), target); if (s > best) { best = s; heard = a; } }
        const ok = best >= 0.7;
        res.innerHTML = `Entendu : <b lang="${e.lang}">${esc(heard)}</b> — ${Math.round(best * 100)} % de correspondance`;
        this.done(ok, { answer: ok ? 'Bonne prononciation (évaluation approximative par l\u2019appareil)' : `Réessaie en écoutant le modèle. Attendu : ${e.text}` });
      } catch (err) { res.textContent = err.message; ev.target.disabled = false; }
    };
    body.querySelector('[data-act=skip]').onclick = () => { this.s.exercises.splice(this.s.i, 1); this.render(); };
  }
  done(ok, info = {}) {
    if (this.answered) return;
    this.answered = true;
    const e = this.ex, dt = (Date.now() - this.t0) / 1000;
    let grade = info.grade ?? (ok ? (info.hard || dt > 15 ? 1 : 2) : 0);
    if (e.item && !this.s.noSrs) review(e.lang, e.item.id, e.item.dir, grade, info.confused);
    if (e.skill) logSkill(e.lang, e.skill, ok);
    this.s.results.push({ ok, k: e.k, skill: e.skill, item: e.item || null });
    // une erreur → l'exercice revient en fin de séance (une fois)
    if (!ok && !e.noRetry && !this.s.noSrs && !this.s.retried.includes(this.s.i) && e.k !== 'match' && e.k !== 'speak') { this.s.retried.push(this.s.exercises.length); this.s.exercises.push(e); }
    this.h.onAnswer && this.h.onAnswer(ok, e);
    const rw = rewardAnswer(ok, e, this.s);
    if (info.silent) return;
    const foot = this.root.querySelector('.run-foot');
    foot.innerHTML = `<div class="feedback ${ok ? 'ok' : 'bad'}"><div><b>${ok ? (info.typo ? 'Accepté (petite faute de frappe)' : 'Correct !') : 'Pas tout à fait'}</b>${ok ? ` <span class="xp-pop">+${rw.xp} XP${rw.combo >= 3 ? ` · 🔥 ${rw.combo} d\u2019affilée` : ''}</span>` : ''}
      ${info.answer ? `<div class="fb-ans" ${info.html ? '' : ''}>${info.html ? info.answer : esc(info.answer)}</div>` : ''}
      ${e.after ? `<div class="fb-sent">${sentenceHTML(e.lang, e.after)}<button class="play mini" data-say="${esc(surface(e.lang, e.after))}">▶︎</button><small>${esc(pron(e.lang, e.after))}</small></div>` : ''}
      ${e.explain ? `<p class="fb-exp">${esc(e.explain)}</p>` : ''}${e.explainHTML ? `<p class="fb-exp">${e.explainHTML}</p>` : ''}</div>
      <button class="btn primary" data-act="next">Continuer</button></div>`;
    foot.querySelector('[data-act=next]').onclick = () => this.next();
    foot.querySelector('[data-act=next]').focus();
  }
  next() { this.s.i++; this.render(); }
  finish() {
    const n = this.s.results.length, ok = this.s.results.filter(r => r.ok).length;
    this.h.onDone && this.h.onDone({ n, ok, acc: n ? ok / n : 0, results: this.s.results });
  }
}
