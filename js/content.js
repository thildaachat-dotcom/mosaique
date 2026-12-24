// Accès aux contenus : vocabulaire, découpage des phrases, prononciations.
import ja from '../data/ja.js';
import zh from '../data/zh.js';
import ar from '../data/ar.js';
import ko from '../data/ko.js';
import en from '../data/en.js';
import { store } from './store.js';
import { more as CULT_MORE, extend as CULT_EXT } from '../data/culture-plus.js';
import { moreScenes } from '../data/scenes-plus.js';
import { quotes as QUOTES } from '../data/quotes.js';
import { kanaToRomaji, normArabic, esc, hangulRoman } from './textutil.js';

export const DATA = { ja, zh, ar, ko, en };
// Fiches culture supplémentaires (data/culture-plus.js) : ajoutées à la suite, paragraphes complémentaires.
for (const [l, list] of Object.entries(CULT_MORE)) { const ids = new Set(DATA[l].culture.map(c => c.id)); DATA[l].culture.push(...list.filter(c => !ids.has(c.id))); }
for (const [l, list] of Object.entries(moreScenes)) { const ids = new Set(DATA[l].scenes.map(x => x.id)); DATA[l].scenes.push(...list.filter(x => !ids.has(x.id))); }
export { QUOTES };
for (const [id, paras] of Object.entries(CULT_EXT)) { const c = DATA[id.slice(0, 2)].culture.find(x => x.id === id); if (c) c.body.push(...paras); }
export const META = {
  ja: { name: 'Japonais', native: '日本語', flag: '日', readingLabel: 'Kana / rōmaji' },
  zh: { name: 'Mandarin', native: '中文', flag: '中', readingLabel: 'Pinyin' },
  ar: { name: 'Arabe', native: 'العربية', flag: 'ع', readingLabel: 'Translittération' },
  ko: { name: 'Coréen', native: '한국어', flag: '한', readingLabel: 'Romanisation' },
  en: { name: 'Anglais', native: 'English', flag: 'EN', readingLabel: 'Prononciation' }
};
export const PRON_KIND = { ja: 'romaji', zh: 'pinyin', ar: 'translit', ko: 'roman' };
export const nativeKind = l => l === 'ar' ? 'arabic' : l === 'en' ? 'fr' : 'native';
export const spaced = l => l === 'ar' || l === 'ko' || l === 'en';
export const PRON_HINT = { ja: 'kana, kanji ou rōmaji', zh: 'caractères ou pinyin (tons facultatifs)', ar: 'arabe ou translittération', ko: 'hangeul ou romanisation', en: 'en anglais' };

const index = {}, exact = {};
function buildIndex(lang) {
  const byForm = new Map(), ex = new Map();
  exact[lang] = ex;
  const add = (form, id) => { const k = keyOf(lang, form); if (k && !byForm.has(k)) byForm.set(k, id); };
  for (const [id, v] of Object.entries(DATA[lang].vocab)) { add(v.w, id); (v.forms || []).forEach(f => add(f, id)); [v.w, ...(v.forms || [])].forEach(f => { if (!ex.has(f)) ex.set(f, id); }); }
  index[lang] = byForm;
}
const PMAP = new Map();
for (const id of (ko.particleIds || [])) { const v = ko.vocab[id]; [v.w, ...(v.forms || [])].forEach(f => { if (!PMAP.has(f)) PMAP.set(f, id); }); }
export const koParticle = s => PMAP.get(s) || null;
const keyOf = (lang, s) => lang === 'ar' ? normArabic(s) : lang === 'en' ? String(s).toLowerCase().replace(/[’‘]/g, "'") : s;
Object.keys(DATA).forEach(l => { for (const [id, v] of Object.entries(DATA[l].vocab)) { v.id = id; if (l === 'ko' && !v.r) v.r = hangulRoman(v.w); } buildIndex(l); });

export function vocab(lang, id) {
  const L = store.lang(lang);
  return DATA[lang].vocab[id] || L.user.vocab[id] || L.exam.vocab[id] || null;
}
export function allVocab(lang) {
  const L = store.lang(lang);
  return { ...DATA[lang].vocab, ...L.exam.vocab, ...L.user.vocab };
}
export function findByForm(lang, form) {
  const id = exact[lang].get(form) || index[lang].get(keyOf(lang, form));
  if (id) return id;
  for (const [uid, v] of Object.entries(store.lang(lang).user.vocab)) if (keyOf(lang, v.w) === keyOf(lang, form)) return uid;
  return null;
}

// Une entrée de vocabulaire a toujours : w (mot), r (lecture), fr, pos
export function readingOf(lang, v) {
  if (!v) return '';
  if (lang === 'ja') return v.r || v.w;
  return v.r || '';
}
export function romajiOf(v) { return kanaToRomaji((v.r || v.w).replace(/\s/g, '')); }

// Lecture d'une forme conjuguée (待って, どうした, 見ました…) à partir de l'entrée de base.
const KANA = /^[\u3040-\u30ffー]+$/;
export function jaFormReading(s, v) {
  const r = v.r || v.w;
  if (s === v.w) return r;
  if (KANA.test(s)) return s;
  let i = 0; while (i < s.length && i < v.w.length && s[i] === v.w[i]) i++;
  if (v.w === '来る' && s[0] === '来') return ('まてた'.includes(s[1]) ? 'き' : 'こ') + s.slice(1);
  const wTail = v.w.slice(i);
  if (i > 0 && r.endsWith(wTail)) return r.slice(0, r.length - wTail.length) + s.slice(i);
  return r;
}

// Translittération d'un mot arabe vocalisé (pour les formes qui diffèrent de l'entrée du dictionnaire).
const HARAKAT = /[\u064B-\u0652\u0670]/;
const AR_C = { 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'ḥ', 'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ', 'ع': 'ʿ', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ء': 'ʾ', 'أ': 'ʾ', 'إ': 'ʾ', 'ؤ': 'ʾ', 'ئ': 'ʾ' };
const SUN = 'تثدذرزسشصضطظلن';
const AR_V = { '\u064E': 'a', '\u0650': 'i', '\u064F': 'u', '\u064B': 'an', '\u064D': 'in', '\u064C': 'un', '\u0652': '' };
export function translitAr(word) {
  let w = word.replace(/\u0640/g, '').replace(/([\u064B-\u0650\u0652])\u0651/g, '\u0651$1'), out = '', i = 0, last = '';
  const isMark = c => /[\u064B-\u0652\u0670]/.test(c);
  // article
  const m = w.match(/^([وفبل][\u064E\u0650]?)?ا[\u064E]?ل\u0652?/);
  if (m) {
    const pre = m[1] ? ({ 'و': 'wa-', 'ف': 'fa-', 'ب': 'bi-', 'ل': 'li-' })[m[1][0]] : '';
    const next = w[m[0].length];
    if (next && SUN.includes(next) && next !== 'ل' && w[m[0].length + 1] === '\u0651') { out = pre + (pre ? '' : 'a') + AR_C[next] + '-' + AR_C[next]; i = m[0].length + 2; last = AR_C[next]; }
    else { out = pre + (pre ? 'l-' : 'al-'); i = m[0].length; }
  }
  for (; i < w.length; i++) {
    const c = w[i], nx = w[i + 1] || '';
    if (c in AR_V) { out += AR_V[c]; continue; }
    if (c === '\u0651') { out += last; continue; }
    if (c === '\u0670') { out = out.endsWith('a') ? out.slice(0, -1) + 'ā' : out + 'ā'; continue; }
    if (c === 'ا' || c === 'ى') {
      if (i === 0) { if (c === 'ا' && !isMark(nx)) out += 'i'; continue; }
      if (w[i - 1] === '\u064B' || nx === '\u064B') continue;
      out = out.endsWith('a') ? out.slice(0, -1) + 'ā' : out + 'ā'; continue;
    }
    if (c === 'آ') { out += (i === 0 ? '' : 'ʾ') + 'ā'; continue; }
    if (c === 'ة') { if (isMark(nx)) { out += 't'; last = 't'; } continue; }
    if ((c === 'و' || c === 'ي') && !isMark(nx) && i > 0) {
      const v = c === 'و' ? 'u' : 'i';
      if (out.endsWith(v)) { out = out.slice(0, -1) + (v === 'u' ? 'ū' : 'ī'); continue; }
    }
    if ((c === 'أ' || c === 'إ') && i === 0) { if (c === 'إ' && !isMark(nx)) out += 'i'; continue; }
    if (AR_C[c]) { out += AR_C[c]; last = AR_C[c]; continue; }
    out += c;
  }
  return out;
}

// Format des phrases : jetons séparés par des espaces.
//   mot                 → recherché dans le dictionnaire
//   mot:lecture         → lecture forcée (ex. forme conjuguée)
//   mot:lecture:id      → lecture forcée + renvoi vers une entrée
const PUNCT = /^[。、！？!?,.，：:「」『』…"“”()（）—\-؟،؛.]+$/;
export function tokens(lang, sentence) {
  let raws = sentence.trim().split(/[ \t\n]+/);
  if (lang === 'ko') raws = raws.flatMap(w => w.split('+').map((x, i) => i ? '\u0001' + x : x));
  return raws.map(raw0 => {
    const j = raw0[0] === '\u0001', raw = j ? raw0.slice(1) : raw0;
    if (PUNCT.test(raw)) return { s: raw, punct: true };
    if (lang === 'ko') { const [s, r, id] = raw.split(':'); const vid = id || (j && PMAP.get(s)) || findByForm(lang, s); return { s, r: r || hangulRoman(s), id: vid, j }; }
    const [s, r, id] = raw.split(':');
    const vid = id || findByForm(lang, s);
    const v = vid ? vocab(lang, vid) : null;
    let reading = r || (v ? (lang === 'ja' ? jaFormReading(s, v) : lang === 'ar' && s !== v.w && HARAKAT.test(s) ? translitAr(s) : readingOf(lang, v)) : (lang === 'ja' ? s : lang === 'ar' && HARAKAT.test(s) ? translitAr(s) : ''));
    return { s, r: reading, id: vid };
  });
}
export function surface(lang, sentence) {
  const t = tokens(lang, sentence);
  if (lang === 'ar') return t.map(x => x.s).join(' ').replace(/ ([؟،؛.!:])/g, '$1');
  if (lang === 'ko') return t.map((x, i) => (i && !x.j && !x.punct ? ' ' : '') + x.s).join('');
  if (lang === 'en') return t.map(x => x.s).join(' ').replace(/ ([.,!?;:…])/g, '$1');
  return t.map(x => x.s).join('');
}
export function reading(lang, sentence) {
  if (lang === 'en') return '';
  const t = tokens(lang, sentence);
  if (lang === 'ja') return t.map(x => x.punct ? x.s : x.r).join(' ').replace(/ ([。、！？])/g, '$1');
  if (lang === 'ko') return hangulRoman(surface('ko', sentence));
  if (lang === 'zh') return t.map(x => x.punct ? x.s.replace('，', ',').replace('。', '.').replace('？', '?').replace('！', '!') : x.r).join(' ').replace(/ ([,.?!])/g, '$1');
  return t.map(x => x.punct ? x.s : (x.r || '')).join(' ').replace(/ ([؟،.!?,])/g, '$1').replace('؟', '?').replace('،', ',');
}
export function romaji(sentence) {
  return kanaToRomaji(reading('ja', sentence).replace(/[。]/g, '.').replace(/[、]/g, ',').replace(/[！]/g, '!').replace(/[？]/g, '?'))
    .replace(/ ([.,!?])/g, '$1');
}
export function pron(lang, sentence) {
  return lang === 'ja' ? romaji(sentence) : reading(lang, sentence);
}

// Rendu HTML interactif d'une phrase : chaque mot est cliquable.
export function sentenceHTML(lang, sentence, { ruby = false } = {}) {
  const t = tokens(lang, sentence);
  const sep = lang === 'ar' ? ' ' : '';
  return `<span class="sent ${lang === 'ar' ? 'rtl' : ''}" lang="${lang}">` + t.map((x, i) => {
    if (x.punct) return `${lang === 'en' && /^[(“"]/.test(x.s) && i ? ' ' : ''}<span class="punct">${esc(x.s)}</span>`;
    const pre = (lang === 'ko' && i && !x.j) || (lang === 'en' && i) ? ' ' : '';
    const inner = ruby && x.r && x.r !== x.s && lang !== 'ar' ? `<ruby>${esc(x.s)}<rt>${esc(lang === 'ja' ? x.r : x.r)}</rt></ruby>` : esc(x.s);
    return `${pre}<span class="tok ${x.id ? 'has' : ''}" data-tok="${esc(x.s)}" data-id="${esc(x.id || '')}" data-r="${esc(x.r || '')}">${inner}</span>`;
  }).join(sep) + '</span>';
}

export function lessonsFlat(lang) {
  const out = [];
  DATA[lang].units.forEach(u => u.lessons.forEach(l => out.push({ ...l, unit: u })));
  return out;
}
export function findLesson(lang, id) { return lessonsFlat(lang).find(l => l.id === id); }

// Découpage d'un texte libre (paroles, expression) par correspondance la plus longue dans le dictionnaire.
const KO_SUFFIX = ['에서는', '에서도', '한테서', '에게서', '으로는', '이에요', '이었어요', '였어요', '예요', '입니다', '에서', '에게', '한테', '으로', '까지', '부터', '처럼', '보다', '하고', '이랑', '은요', '는요', '이야', '은', '는', '이', '가', '을', '를', '에', '도', '의', '로', '와', '과', '랑', '야', '만', '요'];
export function segment(lang, text) {
  const out = [];
  if (lang === 'ko') {
    for (const w of text.split(/\s+/).filter(Boolean)) {
      const m = w.match(/^(.*?)([.,!?…~"'”“]*)$/), clean = m[1], tail = m[2];
      let id = clean && findByForm(lang, clean);
      if (id || !clean) { out.push({ s: clean || w, id }); }
      else {
        let done = false;
        for (const suf of KO_SUFFIX) {
          if (clean.length > suf.length && clean.endsWith(suf)) {
            const stem = clean.slice(0, -suf.length), sid = findByForm(lang, stem);
            if (sid) { out.push({ s: stem, id: sid }); out.push({ s: suf, id: PMAP.get(suf) || findByForm(lang, suf), j: true }); done = true; break; }
          }
        }
        if (!done) out.push({ s: clean, id: null });
      }
      if (tail && clean) out.push({ s: tail, j: true, punct: true });
    }
    return out;
  }
  if (lang === 'ar' || lang === 'en' || /\s/.test(text.trim()) && lang !== 'ja' && lang !== 'zh') {
    for (const w of text.split(/\s+/).filter(Boolean)) {
      const clean = w.replace(/[؟،؛.!?,;:"“”()…]/g, '');
      let id = findByForm(lang, clean);
      if (!id && lang === 'ar') {
        for (const pre of ['وال', 'بال', 'فال', 'لل', 'ال', 'و', 'ب', 'ف', 'ل']) {
          const n = normArabic(clean);
          if (n.startsWith(pre) && n.length > pre.length + 1) { id = findByForm(lang, n.slice(pre.length)); if (id) break; }
        }
      }
      out.push({ s: w, id });
    }
    return out;
  }
  const all = allVocab(lang);
  const forms = new Map();
  for (const [id, v] of Object.entries(all)) { [v.w, ...(v.forms || [])].forEach(f => { if (f && !forms.has(f)) forms.set(f, id); }); }
  const maxLen = 8;
  let i = 0; let buf = '';
  const s = text.replace(/\s+/g, '');
  while (i < s.length) {
    let found = null;
    for (let L = Math.min(maxLen, s.length - i); L >= 1; L--) {
      const sub = s.substr(i, L);
      if (forms.has(sub) && (L > 1 || /[\u4e00-\u9fff]/.test(sub) || ['は','が','を','に','で','と','の','も','へ','か','よ','ね','的','了','吗','呢','吧','是','不','我','你','他','她'].includes(sub))) { found = { s: sub, id: forms.get(sub) }; break; }
    }
    if (found) { if (buf) { out.push({ s: buf }); buf = ''; } out.push(found); i += found.s.length; }
    else { buf += s[i]; i++; }
  }
  if (buf) out.push({ s: buf });
  return out;
}

// Rendu cliquable d'un découpage libre (segment).
export function segHTML(lang, seg) {
  return `<span class="sent ${lang === 'ar' ? 'rtl' : ''}" lang="${lang}">${seg.map((p, i) => {
    const pre = spaced(lang) && i && !p.j ? ' ' : '';
    if (p.punct) return pre + `<span class="punct">${esc(p.s)}</span>`;
    const inner = p.r && p.r !== p.s ? `<ruby>${esc(p.s)}<rt>${esc(p.r)}</rt></ruby>` : esc(p.s);
    return `${pre}<span class="tok ${p.id ? 'has' : ''}" data-tok="${esc(p.s)}" data-id="${esc(p.id || '')}">${inner}</span>`;
  }).join('')}</span>`;
}
