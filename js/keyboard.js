// Mini-claviers intégrés : hangeul (avec assemblage des syllabes), kana, arabe, pinyin (tons + caractères).
// Ils s'activent sur les champs marqués data-kb="<langue>". Quand le clavier intégré est ouvert,
// le clavier du téléphone est masqué (inputmode="none") ; un bouton ⌨︎ permet de passer de l'un à l'autre.
import { store } from './store.js';
import { DATA } from './content.js';
import { dictLoaded, dictEntries } from './dict.js';
import { esc } from './textutil.js';

// ---------- Hangeul ----------
const L_ = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const V_ = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const T_ = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
const VV = { 'ㅗㅏ': 'ㅘ', 'ㅗㅐ': 'ㅙ', 'ㅗㅣ': 'ㅚ', 'ㅜㅓ': 'ㅝ', 'ㅜㅔ': 'ㅞ', 'ㅜㅣ': 'ㅟ', 'ㅡㅣ': 'ㅢ' };
const TT = { 'ㄱㅅ': 'ㄳ', 'ㄴㅈ': 'ㄵ', 'ㄴㅎ': 'ㄶ', 'ㄹㄱ': 'ㄺ', 'ㄹㅁ': 'ㄻ', 'ㄹㅂ': 'ㄼ', 'ㄹㅅ': 'ㄽ', 'ㄹㅌ': 'ㄾ', 'ㄹㅍ': 'ㄿ', 'ㄹㅎ': 'ㅀ', 'ㅂㅅ': 'ㅄ' };
const split2 = (m, x) => { for (const [k, v] of Object.entries(m)) if (v === x) return [k[0], k[1]]; return null; };
const isCons = j => L_.includes(j);
const isVow = j => V_.includes(j);
const dec = ch => { const c = ch ? ch.charCodeAt(0) - 0xac00 : -1; return c < 0 || c > 11171 ? null : { l: L_[Math.floor(c / 588)], v: V_[Math.floor((c % 588) / 28)], t: T_[c % 28] }; };
const enc = (l, v, t = '') => String.fromCharCode(0xac00 + L_.indexOf(l) * 588 + V_.indexOf(v) * 28 + T_.indexOf(t));

// Ajoute un jamo à la fin de `before` (texte avant le curseur) ; renvoie le nouveau texte.
export function hangulType(before, j) {
  const last = before.slice(-1), head = before.slice(0, -1), s = dec(last);
  if (isCons(j)) {
    if (s && !s.t && T_.includes(j)) return head + enc(s.l, s.v, j);
    if (s && s.t && TT[s.t + j]) return head + enc(s.l, s.v, TT[s.t + j]);
    return before + j;
  }
  if (isVow(j)) {
    if (isCons(last)) return head + enc(last, j);
    if (s && !s.t && VV[s.v + j]) return head + enc(s.l, VV[s.v + j]);
    if (s && s.t) {
      const sp = split2(TT, s.t);
      if (sp) return head + enc(s.l, s.v, sp[0]) + enc(sp[1], j);
      if (isCons(s.t)) return head + enc(s.l, s.v) + enc(s.t, j);
    }
    if (VV[last + j]) return head + VV[last + j];
    return before + j;
  }
  return before + j;
}
export function hangulBack(before) {
  const last = before.slice(-1), head = before.slice(0, -1), s = dec(last);
  if (!s) return head;
  if (s.t) { const sp = split2(TT, s.t); return head + enc(s.l, s.v, sp ? sp[0] : ''); }
  const vs = split2(VV, s.v);
  if (vs) return head + enc(s.l, vs[0]);
  return head + s.l;
}

// ---------- Kana ----------
const KANA_ROWS = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や ゆ よ', 'らりるれろ', 'わ を ん'];
const DAKU = { か: 'が', き: 'ぎ', く: 'ぐ', け: 'げ', こ: 'ご', さ: 'ざ', し: 'じ', す: 'ず', せ: 'ぜ', そ: 'ぞ', た: 'だ', ち: 'ぢ', つ: 'づ', て: 'で', と: 'ど', は: 'ば', ひ: 'び', ふ: 'ぶ', へ: 'べ', ほ: 'ぼ', う: 'ゔ' };
const HANDA = { は: 'ぱ', ひ: 'ぴ', ふ: 'ぷ', へ: 'ぺ', ほ: 'ぽ' };
const SMALL = { あ: 'ぁ', い: 'ぃ', う: 'ぅ', え: 'ぇ', お: 'ぉ', つ: 'っ', や: 'ゃ', ゆ: 'ゅ', よ: 'ょ', わ: 'ゎ' };
const toKata = s => s.replace(/[\u3041-\u3096]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
const toHira = s => s.replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
// ゛ : か→が→か ; は→ば→ぱ→は
export function kanaCycle(ch) {
  const kata = ch !== toHira(ch), h = toHira(ch);
  const inv = m => Object.fromEntries(Object.entries(m).map(([a, b]) => [b, a]));
  let r = DAKU[h] || (inv(DAKU)[h] && HANDA[inv(DAKU)[h]]) || inv(HANDA)[h] || inv(DAKU)[h] || null;
  if (!r) return null;
  return kata ? toKata(r) : r;
}
export function kanaSmall(ch) {
  const kata = ch !== toHira(ch), h = toHira(ch);
  const inv = Object.fromEntries(Object.entries(SMALL).map(([a, b]) => [b, a]));
  const r = SMALL[h] || inv[h];
  return r ? (kata ? toKata(r) : r) : null;
}

// ---------- Arabe ----------
const AR_ROWS = ['ضصثقفغعهخحج', 'شسيبلاتنمكط', 'ئءؤرىةوزظدذ'];
const AR_MARKS = [['\u064E', 'a'], ['\u0650', 'i'], ['\u064F', 'u'], ['\u0651', 'ّ'], ['\u0652', 'sukūn'], ['\u064B', 'an']];

// ---------- Pinyin ----------
const TONES = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
const BARE = {}; for (const [v, t] of Object.entries(TONES)) [...t].forEach(c => { BARE[c] = v; });
const stripTone = s => [...s].map(c => BARE[c] || c).join('');
// Place la marque du ton sur la dernière syllabe du texte (règle a/e > o dans ou > dernière voyelle).
export function pinyinTone(before, tone) {
  const m = /([a-zü\u0101-\u01dc]+)$/i.exec(before);
  if (!m) return before;
  let syl = stripTone(m[1]);
  if (tone >= 1 && tone <= 4) {
    const low = syl.toLowerCase();
    // dernière syllabe tapée = dernier groupe de voyelles (xiexie → ie, nihao → ao)
    const g = /[aeiouü]+(?=[^aeiouü]*$)/.exec(low);
    if (g) {
      const c = g[0];
      let k = c.search(/[ae]/);
      if (k < 0) k = c.indexOf('ou');
      if (k < 0) k = c.length - 1;
      const idx = g.index + k, v = low[idx];
      syl = syl.slice(0, idx) + TONES[v][tone - 1] + syl.slice(idx + 1);
    }
  }
  return before.slice(0, m.index) + syl;
}
let PYIDX = null, PYFROM = 0;
function pinyinIndex() {
  const have = dictLoaded('zh') ? 2 : 1;
  if (PYIDX && PYFROM === have) return PYIDX;
  const m = new Map(), add = (py, w) => { const k = stripTone(py).toLowerCase().replace(/[^a-zü]/g, '').replace(/v/g, 'ü'); if (!k) return; if (!m.has(k)) m.set(k, []); const a = m.get(k); if (!a.includes(w) && a.length < 12) a.push(w); };
  for (const v of Object.values(DATA.zh.vocab)) if (v.r && /[\u4e00-\u9fff]/.test(v.w)) add(v.r, v.w);
  if (have === 2) for (const e of dictEntries('zh')) if (e[1]) add(e[1], e[0]);
  PYIDX = m; PYFROM = have;
  return m;
}
export function pinyinCandidates(run) {
  if (!run) return [];
  const k = stripTone(run).toLowerCase().replace(/v/g, 'ü');
  const m = pinyinIndex();
  const out = [...(m.get(k) || [])];
  if (out.length < 8) for (const [kk, ws] of m) { if (kk.startsWith(k) && kk !== k) { for (const w of ws) if (!out.includes(w)) out.push(w); if (out.length >= 12) break; } }
  return out.slice(0, 12);
}

// ---------- Interface ----------
let el = null, target = null, shift = false, kata = false;
const on = () => !!store.state.settings.kbOn;
const LABEL = { ko: '한글', ja: 'かな', ar: 'عربي', zh: '拼音' };

function insert(fn) {
  const t = target; if (!t) return;
  const a = t.selectionStart ?? t.value.length, b = t.selectionEnd ?? a;
  const before = t.value.slice(0, a), after = t.value.slice(b);
  const nb = fn(before);
  t.value = nb + after;
  t.setSelectionRange && t.setSelectionRange(nb.length, nb.length);
  t.dispatchEvent(new Event('input', { bubbles: true }));
  if (t.dataset.kb === 'zh') drawCands();
}
const key = (label, act, cls = '') => `<button type="button" class="kk ${cls}" data-k="${esc(act)}">${esc(label)}</button>`;

function layout(lang) {
  if (lang === 'ko') {
    const r = shift ? ['ㅃㅉㄸㄲㅆㅛㅕㅑㅒㅖ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅋㅌㅊㅍㅠㅜㅡ'] : ['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅋㅌㅊㅍㅠㅜㅡ'];
    return `<div class="kr">${[...r[0]].map(c => key(c, 'c:' + c)).join('')}</div><div class="kr">${[...r[1]].map(c => key(c, 'c:' + c)).join('')}</div>
      <div class="kr">${key('⇧', 'shift', 'wide' + (shift ? ' on' : ''))}${[...r[2]].map(c => key(c, 'c:' + c)).join('')}${key('⌫', 'back', 'wide')}</div>`;
  }
  if (lang === 'ja') {
    const cv = s => kata ? toKata(s) : s;
    const cols = KANA_ROWS.map(r => [...r]);
    let h = '';
    for (let v = 0; v < 5; v++) h += `<div class="kr">${cols.map(c => c[v] && c[v] !== ' ' ? key(cv(c[v]), 'c:' + cv(c[v])) : '<span class="kk ghost"></span>').join('')}</div>`;
    return h + `<div class="kr">${key(kata ? 'かな' : 'カナ', 'kata', 'wide')}${key('゛゜', 'daku', 'wide')}${key('小', 'small')}${key('ー', 'c:ー')}${key('、', 'c:、')}${key('。', 'c:。')}${key('⌫', 'back', 'wide')}</div>`;
  }
  if (lang === 'ar') {
    return AR_ROWS.map(r => `<div class="kr" dir="rtl">${[...r].map(c => key(c, 'c:' + c)).join('')}</div>`).join('') +
      `<div class="kr">${AR_MARKS.map(([m, n]) => key('ـ' + m, 'c:' + m, 'mark')).join('')}${key('أ', 'c:أ')}${key('إ', 'c:إ')}${key('آ', 'c:آ')}${key('⌫', 'back', 'wide')}</div>`;
  }
  // zh : pinyin
  const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnmü'];
  return `<div class="kcands" id="kcands"></div>
    <div class="kr">${[1, 2, 3, 4].map(t => key(['ˉ 1', 'ˊ 2', 'ˇ 3', 'ˋ 4'][t - 1], 'tone:' + t, 'tone')).join('')}${key('，', 'c:，')}${key('。', 'c:。')}${key('？', 'c:？')}</div>
    ${rows.map((r, i) => `<div class="kr">${[...r].map(c => key(c, 'c:' + c)).join('')}${i === 2 ? key('⌫', 'back', 'wide') : ''}</div>`).join('')}`;
}
function drawCands() {
  const box = el && el.querySelector('#kcands'); if (!box || !target) return;
  const before = target.value.slice(0, target.selectionStart ?? target.value.length);
  const m = /([a-zü\u0101-\u01dc]+)$/i.exec(before);
  const c = m ? pinyinCandidates(m[1]) : [];
  box.innerHTML = c.length ? c.map(w => `<button type="button" class="kc" data-k="cand:${esc(w)}" lang="zh">${esc(w)}</button>`).join('') : `<span class="small muted">${m ? (dictLoaded('zh') ? 'Aucun caractère trouvé' : 'Télécharge le grand dictionnaire pour plus de caractères') : 'Tape du pinyin : les caractères s\u2019affichent ici'}</span>`;
}
function render() {
  if (!el || !target) return;
  const lang = target.dataset.kb;
  el.innerHTML = `<div class="kb-top"><span class="small muted">Clavier ${LABEL[lang]}</span><span>${key('espace', 'space', 'wide')}${key('Clavier du téléphone', 'sys', 'wide ghostbtn')}${key('OK', 'done', 'wide primary')}</span></div>${layout(lang)}`;
  if (lang === 'zh') drawCands();
}
function act(k) {
  const lang = target.dataset.kb;
  if (k.startsWith('c:')) {
    const c = k.slice(2);
    if (lang === 'ko') { insert(b => hangulType(b, c)); if (shift) { shift = false; render(); } }
    else insert(b => b + c);
  } else if (k === 'back') insert(b => lang === 'ko' ? hangulBack(b) : [...b].slice(0, -1).join(''));
  else if (k === 'space') insert(b => b + ' ');
  else if (k === 'shift') { shift = !shift; render(); }
  else if (k === 'kata') { kata = !kata; render(); }
  else if (k === 'daku') insert(b => { const l = b.slice(-1), r = kanaCycle(l); return r ? b.slice(0, -1) + r : b; });
  else if (k === 'small') insert(b => { const l = b.slice(-1), r = kanaSmall(l); return r ? b.slice(0, -1) + r : b; });
  else if (k.startsWith('tone:')) insert(b => pinyinTone(b, +k.slice(5)));
  else if (k.startsWith('cand:')) insert(b => b.replace(/([a-zü\u0101-\u01dc]+)$/i, '') + k.slice(5));
  else if (k === 'sys') { store.state.settings.kbOn = false; store.save(); const t = target; hide(); t.removeAttribute('inputmode'); t.blur(); setTimeout(() => t.focus(), 50); }
  else if (k === 'done') { const t = target; hide(); t.blur(); const f = t.form; if (f && t.tagName === 'INPUT') f.requestSubmit ? f.requestSubmit() : f.submit(); }
}
function show(t) {
  target = t;
  if (!el) {
    el = document.createElement('div'); el.id = 'kb'; el.className = 'kb';
    el.addEventListener('pointerdown', e => { e.preventDefault(); const b = e.target.closest('[data-k]'); if (b) { b.classList.add('pressed'); setTimeout(() => b.classList.remove('pressed'), 120); act(b.dataset.k); } });
    el.addEventListener('mousedown', e => e.preventDefault());
    document.body.appendChild(el);
  }
  t.setAttribute('inputmode', 'none');
  el.hidden = false; render();
  document.body.classList.add('kb-open');
  requestAnimationFrame(() => { document.body.style.setProperty('--kbh', el.offsetHeight + 'px'); t.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
}
function hide() {
  if (el) el.hidden = true;
  document.body.classList.remove('kb-open');
  target = null;
}
function toggleBtn(t) {
  if (t.nextElementSibling && t.nextElementSibling.classList.contains('kb-toggle')) return;
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'kb-toggle'; b.textContent = '⌨︎ ' + LABEL[t.dataset.kb];
  b.title = 'Clavier intégré';
  b.addEventListener('pointerdown', e => e.preventDefault());
  b.onclick = () => {
    const open = target === t && el && !el.hidden;
    store.state.settings.kbOn = !open; store.save();
    if (open) { hide(); t.removeAttribute('inputmode'); t.blur(); setTimeout(() => t.focus(), 50); }
    else { t.blur(); show(t); t.focus(); }
  };
  t.insertAdjacentElement('afterend', b);
}

export function installKeyboards() {
  document.addEventListener('focusin', e => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement) || !LABEL[t.dataset.kb]) return;
    toggleBtn(t);
    if (on()) show(t);
  });
  document.addEventListener('focusout', e => {
    if (e.target !== target) return;
    setTimeout(() => { if (target && document.activeElement !== target) hide(); }, 150);
  });
  window.addEventListener('hashchange', hide);
}
