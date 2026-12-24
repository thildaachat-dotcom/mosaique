// Analyse hors ligne des paroles collées par l'utilisatrice.
// Japonais : kuromoji (dictionnaire IPADIC, chargé à la demande puis gardé en cache) → mots, furigana, rōmaji.
// Mandarin : pinyin-pro (pinyin selon le contexte) + découpage sur le dictionnaire de l'app.
// Coréen : découpage mot + particule et romanisation révisée (règles de liaison, nasalisation…).
// Arabe : découpage par mots, translittération des mots connus ou vocalisés.
import { segment, findByForm, translitAr, vocab } from './content.js';
import { kataToHira, kanaToRomaji, hangulRoman } from './textutil.js';

export const ANA_VERSION = 2;
const KANJI = /[\u3400-\u9fff々〆ヵヶ]/;
const PUNCT = /^[\s.,!?;:…~〜・「」『』（）()“”"'、。，！？；：《》【】\-—–♪☆★]+$/;

let kuroP = null;
export function kuromojiReady() { return !!(kuroP && kuroP.done); }
export function loadKuromoji() {
  if (kuroP) return kuroP;
  kuroP = new Promise((resolve, reject) => {
    const go = () => window.kuromoji.builder({ dicPath: 'vendor/kuromoji/dict/' }).build((err, t) => {
      if (err) { kuroP = null; reject(new Error('Dictionnaire japonais indisponible (connexion nécessaire la première fois).')); }
      else { kuroP.done = true; resolve(t); }
    });
    if (window.kuromoji) return go();
    const s = document.createElement('script');
    s.src = 'vendor/kuromoji/kuromoji.js';
    s.onload = go;
    s.onerror = () => { kuroP = null; reject(new Error('Impossible de charger l’analyseur japonais.')); };
    document.head.appendChild(s);
  });
  return kuroP;
}
let pyP = null;
const loadPinyin = () => pyP || (pyP = import('../vendor/pinyin-pro.mjs'));
// Liste de mots chinois tirée de CC-CEDICT (CC BY-SA 4.0), pour découper les phrases en mots.
let zwP = null;
const loadZhWords = () => zwP || (zwP = fetch('vendor/zh-words.txt').then(r => { if (!r.ok) throw 0; return r.text(); }).then(t => new Set(t.split('\n'))).catch(() => { zwP = null; return new Set(); }));

// Furigana : on ne met la lecture que sur la partie en kanji (les okurigana restent nus).
export function rubyParts(surf, hira) {
  if (!KANJI.test(surf) || !hira) return [{ s: surf }];
  const sh = kataToHira(surf);
  let a = 0;
  while (a < surf.length && a < hira.length && !KANJI.test(surf[a]) && sh[a] === hira[a]) a++;
  let b = 0;
  while (b < surf.length - a && b < hira.length - a && !KANJI.test(surf[surf.length - 1 - b]) && sh[sh.length - 1 - b] === hira[hira.length - 1 - b]) b++;
  const mid = surf.slice(a, surf.length - b), midR = hira.slice(a, hira.length - b);
  return [a && { s: surf.slice(0, a) }, { s: mid, r: midR || undefined }, b && { s: surf.slice(surf.length - b) }].filter(Boolean);
}

function glue(prev, t) {
  if (!prev) return false;
  const p = t.pos, d = t.pos_detail_1, last = prev.parts[prev.parts.length - 1];
  if (p === '助動詞' && last.pos !== '助詞' && last.pos !== '記号') return true;
  if (d === '非自立' && (p === '動詞' || p === '形容詞') && (last.pos === '動詞' || last.pos === '助動詞' || last.pos === '形容詞' || last.pos === '助詞')) return true;
  if (d === '接尾') return true;
  if (p === '助詞' && d === '接続助詞' && ['て', 'で', 'ちゃ', 'じゃ'].includes(t.surface_form) && (last.pos === '動詞' || last.pos === '形容詞' || last.pos === '助動詞')) return true;
  if (p === '動詞' && d === '非自立') return true;
  return false;
}

function analyzeJa(tokenizer, line) {
  const groups = [];
  for (const t of tokenizer.tokenize(line)) {
    const surf = t.surface_form;
    if (!surf.trim()) continue;
    const reading = t.reading && t.reading !== '*' ? kataToHira(t.reading) : (/^[\u3040-\u30ff]+$/.test(surf) ? kataToHira(surf) : '');
    const part = { s: surf, h: reading, pos: t.pos, base: t.basic_form && t.basic_form !== '*' ? t.basic_form : surf };
    if (t.pos === '記号' || PUNCT.test(surf)) { groups.push({ parts: [part], punct: true }); continue; }
    const prev = groups[groups.length - 1];
    if (prev && !prev.punct && glue(prev, t)) prev.parts.push(part); else groups.push({ parts: [part] });
  }
  return groups.map(g => {
    const s = g.parts.map(p => p.s).join('');
    if (g.punct) return { s, punct: true };
    const h = g.parts.map(p => p.h || p.s).join('');
    const ruby = g.parts.flatMap(p => rubyParts(p.s, p.h));
    const first = g.parts[0];
    let rom;
    if (g.parts.length === 1 && first.pos === '助詞' && ({ は: 'wa', へ: 'e', を: 'o' })[s]) rom = ({ は: 'wa', へ: 'e', を: 'o' })[s];
    else rom = /^[\u3040-\u30ffー]+$/.test(h) ? kanaToRomaji(h) : s;
    const tok = { s, h: h !== s ? h : undefined, ruby: ruby.some(x => x.r) ? ruby : undefined, rom, pos: first.pos };
    if (first.base !== s) tok.base = first.base;
    return tok;
  });
}

function analyzeZh(py, words, line) {
  const out = [];
  // plus long mot connu d'abord (dictionnaire de l'app, puis liste CC-CEDICT), sinon caractère isolé
  for (const run of line.replace(/\s+/g, ' ').match(/[\u3400-\u9fff]+|[^\u3400-\u9fff]+/g) || []) {
    if (!/[\u3400-\u9fff]/.test(run)) { for (const m of run.split(/(\s+|[,.!?，。！？、；：…“”"'《》（）()]+)/).filter(x => x && x.trim())) out.push(PUNCT.test(m) ? { s: m, punct: true } : { s: m }); continue; }
    let i = 0;
    while (i < run.length) {
      let L = Math.min(6, run.length - i);
      for (; L > 1; L--) { const sub = run.substr(i, L); if (words.has(sub) || findByForm('zh', sub)) break; }
      out.push({ s: run.substr(i, L) }); i += L;
    }
  }
  const chars = py.pinyin(out.map(t => t.s).join(''), { type: 'all' });
  let k = 0;
  for (const t of out) {
    const n = [...t.s].length, seg = chars.slice(k, k + n); k += n;
    if (!t.punct) { const r = seg.filter(c => c.isZh).map(c => c.pinyin).join(''); if (r) t.rom = r; }
  }
  return out;
}

function analyzeKo(line) {
  return segment('ko', line).map(p => p.punct ? { s: p.s, punct: true, j: true } : { s: p.s, j: p.j || undefined, rom: hangulRoman(p.s) });
}

function analyzeAr(line) {
  return line.split(/\s+/).filter(Boolean).map(w => {
    if (PUNCT.test(w)) return { s: w, punct: true };
    const clean = w.replace(/[؟،؛.!?,]/g, ''), id = findByForm('ar', clean);
    const v = id && vocab('ar', id);
    let rom = /[\u064B-\u0652]/.test(clean) ? translitAr(clean) : (v && v.r) || '';
    return { s: w, rom: rom || undefined };
  });
}

function analyzeEn(line) {
  return line.split(/\s+/).filter(Boolean).map(w => PUNCT.test(w) ? { s: w, punct: true } : { s: w, base: w.replace(/[^A-Za-z’'-]/g, '') });
}

export function lineRoman(lang, line, toks) {
  if (lang === 'en') return '';
  if (lang === 'ko') return hangulRoman(line);
  const words = toks.filter(t => !t.punct);
  if (lang === 'ar') return words.map(t => t.rom || '…').join(' ');
  const out = [];
  for (const t of toks) {
    if (t.punct) { if (out.length && /[,.!?、。，！？…]/.test(t.s)) out[out.length - 1] += ({ '、': ',', '。': '.', '，': ',', '！': '!', '？': '?' })[t.s] || t.s; continue; }
    out.push(t.rom || t.s);
  }
  return out.join(' ');
}

export function textKey(lines) { let h = 0; for (const c of lines.map(l => l.t).join('\n')) h = (h * 31 + c.charCodeAt(0)) | 0; return h + ':' + ANA_VERSION; }

// Analyse toutes les lignes ; le résultat est stocké avec les paroles (plus besoin du dictionnaire ensuite).
export async function analyzeLyrics(lang, lines) {
  let fn;
  if (lang === 'ja') { const tk = await loadKuromoji(); fn = l => analyzeJa(tk, l); }
  else if (lang === 'zh') { const [py, words] = await Promise.all([loadPinyin(), loadZhWords()]); fn = l => analyzeZh(py, words, l); }
  else if (lang === 'ko') fn = analyzeKo;
  else if (lang === 'en') fn = analyzeEn;
  else fn = analyzeAr;
  return lines.map(x => { const toks = fn(x.t); return { toks, rom: lineRoman(lang, x.t, toks) }; });
}

// Identifiant dictionnaire (résolu à l'affichage, pour tenir compte des mots ajoutés ensuite).
export function tokId(lang, t) {
  if (t.punct) return null;
  return findByForm(lang, t.s) || (t.base && findByForm(lang, t.base)) || null;
}

export function lookupLinks(lang, w) {
  const q = encodeURIComponent(w);
  const L = [['Wiktionnaire', `https://fr.wiktionary.org/wiki/${q}`]];
  if (lang === 'ja') L.unshift(['Jisho (EN)', `https://jisho.org/search/${q}`]);
  if (lang === 'ko') L.unshift(['Naver coréen-français', `https://korean.dict.naver.com/kofrdict/#/search?query=${q}`]);
  if (lang === 'zh') L.unshift(['MDBG (EN)', `https://www.mdbg.net/chinese/dictionary?page=worddict&wdqb=${q}`]);
  if (lang === 'ar') L.unshift(['Almaany (FR)', `https://www.almaany.com/fr/dict/ar-fr/${q}/`]);
  return L;
}
