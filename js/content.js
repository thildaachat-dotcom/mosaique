// Accès aux contenus : vocabulaire, découpage des phrases, prononciations.
import ja from '../data/ja.js';
import zh from '../data/zh.js';
import ar from '../data/ar.js';
import { store } from './store.js';
import { kanaToRomaji, normArabic, esc } from './textutil.js';

export const DATA = { ja, zh, ar };
export const META = {
  ja: { name: 'Japonais', native: '日本語', flag: '日', readingLabel: 'Kana / rōmaji' },
  zh: { name: 'Mandarin', native: '中文', flag: '中', readingLabel: 'Pinyin' },
  ar: { name: 'Arabe', native: 'العربية', flag: 'ع', readingLabel: 'Translittération' }
};

const index = {};
function buildIndex(lang) {
  const byForm = new Map();
  const add = (form, id) => { const k = keyOf(lang, form); if (k && !byForm.has(k)) byForm.set(k, id); };
  for (const [id, v] of Object.entries(DATA[lang].vocab)) { add(v.w, id); (v.forms || []).forEach(f => add(f, id)); }
  index[lang] = byForm;
}
const keyOf = (lang, s) => lang === 'ar' ? normArabic(s) : s;
Object.keys(DATA).forEach(l => { for (const [id, v] of Object.entries(DATA[l].vocab)) v.id = id; buildIndex(l); });

export function vocab(lang, id) {
  return DATA[lang].vocab[id] || store.lang(lang).user.vocab[id] || null;
}
export function allVocab(lang) {
  return { ...DATA[lang].vocab, ...store.lang(lang).user.vocab };
}
export function findByForm(lang, form) {
  const id = index[lang].get(keyOf(lang, form));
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

// Format des phrases : jetons séparés par des espaces.
//   mot                 → recherché dans le dictionnaire
//   mot:lecture         → lecture forcée (ex. forme conjuguée)
//   mot:lecture:id      → lecture forcée + renvoi vers une entrée
const PUNCT = /^[。、！？!?,.，：:「」『』…"“”()（）—\-؟،؛.]+$/;
export function tokens(lang, sentence) {
  return sentence.trim().split(/[ \t\n]+/).map(raw => {
    if (PUNCT.test(raw)) return { s: raw, punct: true };
    const [s, r, id] = raw.split(':');
    const vid = id || findByForm(lang, s);
    const v = vid ? vocab(lang, vid) : null;
    let reading = r || (v ? readingOf(lang, v) : (lang === 'ja' ? s : ''));
    return { s, r: reading, id: vid };
  });
}
export function surface(lang, sentence) {
  const t = tokens(lang, sentence);
  if (lang === 'ar') return t.map(x => x.s).join(' ').replace(/ ([؟،؛.!:])/g, '$1');
  return t.map(x => x.s).join('');
}
export function reading(lang, sentence) {
  const t = tokens(lang, sentence);
  if (lang === 'ja') return t.map(x => x.punct ? x.s : x.r).join(' ').replace(/ ([。、！？])/g, '$1');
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
  return `<span class="sent ${lang === 'ar' ? 'rtl' : ''}" lang="${lang}">` + t.map(x => {
    if (x.punct) return `<span class="punct">${esc(x.s)}</span>`;
    const inner = ruby && x.r && x.r !== x.s && lang !== 'ar' ? `<ruby>${esc(x.s)}<rt>${esc(lang === 'ja' ? x.r : x.r)}</rt></ruby>` : esc(x.s);
    return `<span class="tok ${x.id ? 'has' : ''}" data-tok="${esc(x.s)}" data-id="${esc(x.id || '')}" data-r="${esc(x.r || '')}">${inner}</span>`;
  }).join(sep) + '</span>';
}

export function lessonsFlat(lang) {
  const out = [];
  DATA[lang].units.forEach(u => u.lessons.forEach(l => out.push({ ...l, unit: u })));
  return out;
}
export function findLesson(lang, id) { return lessonsFlat(lang).find(l => l.id === id); }

// Découpage d'un texte libre (paroles, expression) par correspondance la plus longue dans le dictionnaire.
export function segment(lang, text) {
  const out = [];
  if (lang === 'ar' || /\s/.test(text.trim()) && lang !== 'ja' && lang !== 'zh') {
    for (const w of text.split(/\s+/).filter(Boolean)) {
      const clean = w.replace(/[؟،؛.!?,]/g, '');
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
