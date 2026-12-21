// Grand dictionnaire hors ligne (vendor/dict/<langue>.json), téléchargé une fois puis gardé en cache.
// Entrée : [mot, lecture, nature, sens français, sens anglais, extra]
//   ja : lecture en kana, extra = autres graphies (a|b) · zh : pinyin, extra = traditionnel|classificateurs
//   ko : extra = hanja · ar : lecture vocalisée, extra = racine
import { store } from './store.js';
import { kanaToRomaji, kataToHira, hangulRoman, normRoman, normArabic } from './textutil.js';
import { translitAr } from './content.js';

export const DICT_INFO = {
  ja: { size: '≈ 3 Mo', n: '70 000 mots', fr: 'traductions françaises pour ~15 000 mots, définitions anglaises (JMdict) pour tous' },
  zh: { size: '≈ 3,5 Mo', n: '70 000 mots', fr: 'traductions françaises (Wiktionnaire) pour ~22 000 mots, anglais (CC-CEDICT) pour tous' },
  ko: { size: '≈ 1 Mo', n: '33 000 mots', fr: 'traductions françaises pour ~10 000 mots, anglais (Wiktionary) pour tous' },
  ar: { size: '≈ 1 Mo', n: '28 000 mots', fr: 'traductions françaises pour ~7 000 mots, anglais (Wiktionary) pour tous' }
};

const cache = {};
const N_AR = s => normArabic(s || '').replace(/ى/g, 'ي');

function build(lang, data) {
  const E = data.e, idx = new Map();
  const add = (k, i) => { if (!k) return; const a = idx.get(k); if (!a) idx.set(k, [i]); else if (a.length < 6 && !a.includes(i)) a.push(i); };
  E.forEach((e, i) => {
    if (lang === 'ar') { add(N_AR(e[0]), i); return; }
    add(e[0], i);
    if (lang === 'ja') { if (e[5]) e[5].split('|').forEach(s => add(s, i)); if (e[1]) add(e[1], i); }
    if (lang === 'zh' && e[5]) add(e[5].split('|')[0], i);
  });
  return { lang, E, idx, src: data.src };
}

export function dictWanted(lang) { return !!(store.state.settings.dicts || {})[lang]; }
export function dictLoaded(lang) { return !!(cache[lang] && cache[lang].done); }
// Version des fichiers : à augmenter à chaque reconstruction (le cache hors ligne garde sinon l'ancienne).
export const DICT_V = 2;
let F2E = null, f2eP = null;
function loadF2E() {
  if (!f2eP) f2eP = fetch(`vendor/dict/fr-en.json?v=${DICT_V}`).then(r => r.ok ? r.json() : {}).then(d => { F2E = d; }).catch(() => { f2eP = null; });
  return f2eP;
}
// Retire du cache hors ligne les anciennes versions d'un fichier de dictionnaire.
function purgeOld(name) {
  if (!('caches' in window)) return;
  caches.open('mosaique-dict-v1').then(c => c.keys().then(ks => ks.forEach(k => { const u = new URL(k.url); if (u.pathname.endsWith('/vendor/dict/' + name) && u.searchParams.get('v') !== String(DICT_V)) c.delete(k); }))).catch(() => {});
}
export function loadDict(lang) {
  if (cache[lang]) return cache[lang].p;
  const c = cache[lang] = {};
  loadF2E();
  c.p = fetch(`vendor/dict/${lang}.json?v=${DICT_V}`).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(d => {
    c.d = build(lang, d); c.done = true;
    purgeOld(lang + '.json'); purgeOld('fr-en.json');
    const S = store.state.settings; S.dicts = S.dicts || {}; if (!S.dicts[lang]) { S.dicts[lang] = true; store.save(); }
    return c.d;
  }).catch(e => { delete cache[lang]; throw new Error('Dictionnaire indisponible : connexion nécessaire pour le premier téléchargement.'); });
  return c.p;
}
// Charge en arrière-plan les dictionnaires déjà téléchargés une fois (ils sont dans le cache hors ligne).
export function warmDicts(lang) { if (dictWanted(lang)) loadDict(lang).catch(() => {}); }

export function entryObj(lang, e) {
  if (!e) return null;
  const o = { w: e[0], r: e[1], pos: e[2], fr: e[3], en: e[4], x: e[5] };
  if (lang === 'ja') o.rom = kanaToRomaji(o.r || o.w);
  else if (lang === 'zh') o.rom = o.r;
  else if (lang === 'ko') o.rom = hangulRoman(o.w);
  else if (lang === 'ar') { o.disp = o.r || o.w; o.rom = o.r ? translitAr(o.r) : ''; }
  return o;
}

// Formes de base possibles d'un mot coréen conjugué ou suivi d'une particule.
const KO_PART = ['에서는', '에서도', '한테서', '에게서', '으로는', '이라도', '이에요', '예요', '입니다', '이야', '에서', '에게', '한테', '으로', '까지', '부터', '처럼', '보다', '하고', '이랑', '마다', '조차', '밖에', '은', '는', '이', '가', '을', '를', '에', '도', '의', '로', '와', '과', '랑', '야', '만', '요'];
const KO_END = ['었었어요', '았었어요', '겠습니다', '었습니다', '았습니다', '였습니다', '습니다', '었어요', '았어요', '였어요', '겠어요', '는데요', '으세요', '으면서', '으니까', '었는데', '았는데', '거든요', '잖아요', '는데', '어요', '아요', '여요', '세요', '셨어요', '면서', '니까', '지만', '거든', '잖아', '네요', '군요', '어서', '아서', '으면', '었어', '았어', '였어', '겠어', '었다', '았다', '었던', '았던', '을게', '을래', '을까', '는', '고', '지', '죠', '게', '면', '서', '도', '요', '어', '아', '다', '자', '기', '며', '네', '나', '니', '든', '던'];
const H0 = 0xac00;
const dec = ch => { const c = ch.charCodeAt(0) - H0; return c < 0 || c > 11171 ? null : { l: Math.floor(c / 588), v: Math.floor((c % 588) / 28), t: c % 28 }; };
const enc = ({ l, v, t }) => String.fromCharCode(H0 + l * 588 + v * 28 + t);
export function koCandidates(word) {
  const out = [word], add = x => { if (x && !out.includes(x)) out.push(x); };
  const stems = [word];
  for (const p of KO_PART) if (word.length > p.length && word.endsWith(p)) { add(word.slice(0, -p.length)); stems.push(word.slice(0, -p.length)); }
  for (const s0 of [...stems]) for (const e of KO_END) if (s0.length > e.length && s0.endsWith(e)) stems.push(s0.slice(0, -e.length));
  const S = [...new Set(stems)].filter(Boolean);
  S.forEach(s => add(s + '다'));
  // formes irrégulières et contractions, essayées ensuite
  for (const s of S) {
    const d = dec(s[s.length - 1]), pre = s.slice(0, -1);
    if (!d) continue;
    if (d.l === 18 && (d.v === 1) && (d.t === 0 || d.t === 20)) add(pre + '하다'); // 해, 했 → 하다
    if (d.t === 4) { add(pre + enc({ ...d, t: 8 }) + '다'); add(pre + enc({ ...d, t: 0 }) + '다'); } // 긴 → 길다, 본 → 보다
    if ([8, 16, 17].includes(d.t)) add(pre + enc({ ...d, t: 0 }) + '다'); // 갈, 감, 갑(니다) → 가다
    if (d.t === 17) add(pre + enc({ ...d, t: 8 }) + '다'); // 압니다 → 알다
    if (d.t === 20 || d.t === 0) {
      const V = { 9: 8, 14: 13, 10: 11, 6: 20, 4: 18 }; // 봐→보, 줘→주, 돼→되, 려→리, 써→쓰
      if (d.t === 20) add(pre + enc({ ...d, t: 0 }) + '다');
      if (V[d.v] != null) add(pre + enc({ ...d, v: V[d.v], t: 0 }) + '다');
    }
    if (d.t === 0 && d.v === 14 && d.l === 11 && pre && dec(pre[pre.length - 1])) add(pre.slice(0, -1) + enc({ ...dec(pre[pre.length - 1]), t: 17 }) + '다'); // 추워 → 춥다
    if (d.t === 0 && (d.v === 0 || d.v === 4) && d.l === 5 && pre) { const p = dec(pre[pre.length - 1]); if (p && p.t === 8) add(pre.slice(0, -1) + enc({ ...p, t: 0 }) + '르다'); } // 몰라 → 모르다
    if (d.t === 8) add(pre + enc({ ...d, t: 7 }) + '다'); // 들어 → 듣다
  }
  return out;
}
function arCandidates(word) {
  const w = N_AR(word.replace(/[؟،؛.!?,]/g, ''));
  const out = new Set([w]);
  const pres = ['وال', 'بال', 'فال', 'كال', 'لل', 'ال', 'و', 'ف', 'ب', 'ل', 'ك', 'س'];
  const sufs = ['هما', 'كما', 'تما', 'ها', 'هم', 'هن', 'كم', 'نا', 'ات', 'ون', 'ين', 'ان', 'ة', 'ه', 'ك', 'ي', 'ت', 'وا'];
  for (const p of ['', ...pres]) {
    if (p && !(w.startsWith(p) && w.length > p.length + 1)) continue;
    const a = w.slice(p.length); out.add(a);
    for (const s of sufs) if (a.length > s.length + 1 && a.endsWith(s)) { out.add(a.slice(0, -s.length)); if (s === 'ات' || s === 'ة') out.add(a.slice(0, -s.length) + 'ة'); }
  }
  return [...out];
}

// Cherche un mot tel qu'il apparaît dans un texte (forme conjuguée possible).
export function lookupWord(lang, word, base) {
  const c = cache[lang]; if (!c || !c.done) return null;
  const { E, idx } = c.d;
  const cands = lang === 'ko' ? koCandidates(word) : lang === 'ar' ? arCandidates(word) : [word, base, lang === 'ja' ? kataToHira(word) : null].filter(Boolean);
  for (const k of cands) { const a = idx.get(k); if (a) return entryObj(lang, E[a[0]]); }
  return null;
}

// ---------- recherche ----------
const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const normFr = s => strip((s || '').toLowerCase()).replace(/œ/g, 'oe').replace(/æ/g, 'ae');
const loose = s => strip(s.toLowerCase()).replace(/[^a-z]/g, '').replace(/ou/g, 'o').replace(/([aeiou])\1+/g, '$1');
let romCache = {};
function romKey(lang, e) {
  if (lang === 'ja') return loose(kanaToRomaji(e[1] || e[0]));
  if (lang === 'zh') return strip(e[1] || '').toLowerCase().replace(/[^a-z]/g, '');
  if (lang === 'ko') return normRoman(hangulRoman(e[0]));
  return '';
}
export function searchDict(lang, q, limit = 60) {
  const c = cache[lang]; if (!c || !c.done) return [];
  const { E, idx } = c.d;
  q = q.trim().replace(/[’‘`´]/g, "'"); if (!q) return [];
  const res = [], seen = new Set();
  const push = (i, score) => { if (!seen.has(i)) { seen.add(i); res.push([score, i]); } };
  const latin = /^[a-zA-Z\u00C0-\u024F' \-0-9]+$/.test(q);
  if (!latin) {
    const key = lang === 'ar' ? N_AR(q) : lang === 'ja' ? q : q;
    (idx.get(key) || []).forEach(i => push(i, 0));
    if (lang === 'ko') for (const k of koCandidates(q)) (idx.get(k) || []).forEach(i => push(i, 1));
    if (lang === 'ar') for (const k of arCandidates(q)) (idx.get(k) || []).forEach(i => push(i, 1));
    const hq = lang === 'ja' ? kataToHira(q) : key;
    for (let i = 0; i < E.length && res.length < limit * 3; i++) {
      const w = lang === 'ar' ? N_AR(E[i][0]) : E[i][0];
      if (w.startsWith(key) || (lang === 'ja' && E[i][1] && E[i][1].startsWith(hq))) push(i, 2);
    }
    for (let i = 0; i < E.length && res.length < limit * 3; i++) { const w = lang === 'ar' ? N_AR(E[i][0]) : E[i][0]; if (w.includes(key)) push(i, 3); }
  } else {
    // français d'abord (mot entier), puis romanisation, puis anglais
    const nf = normFr(q);
    const re = new RegExp('(^|[^a-z])' + nf.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z])');
    const rq = lang === 'ja' ? loose(q) : lang === 'zh' ? strip(q).toLowerCase().replace(/[^a-z]/g, '') : normRoman(q);
    if (rq && lang !== 'ar') {
      const R = romCache[lang] || (romCache[lang] = E.map(e => romKey(lang, e)));
      for (let i = 0; i < E.length; i++) { if (R[i] === rq) push(i, 0); }
      if (rq.length >= 3) for (let i = 0; i < E.length && res.length < limit * 2; i++) if (R[i].startsWith(rq)) push(i, 3);
    }
    for (let i = 0; i < E.length; i++) {
      const fr = E[i][3]; if (!fr) continue;
      const f = normFr(fr);
      if (f === nf || f.startsWith(nf + ',') || f.startsWith(nf + ' ;')) push(i, 0.5);
      else if (re.test(f)) push(i, 1.5);
    }
    // mot français absent des sens : on passe par sa traduction anglaise (table tirée du dictionnaire)
    if (res.length < 8 && F2E) {
      const ens = (F2E[nf] || F2E[nf.replace(/^(se |s'|le |la |les |l'|un |une )/, '')] || []).filter(e => e !== 'etc' && e.split(' ').length <= 2);
      for (const en of ens) {
        const reX = new RegExp('(^|[^a-z])(to )?' + en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z])');
        for (let i = 0; i < E.length && res.length < limit; i++) { const x = E[i][4]; if (x && reX.test(x.toLowerCase().split(' ; ')[0])) push(i, 2.5); }
      }
    }
    if (res.length < limit) {
      const ne = q.toLowerCase(), reE = new RegExp('(^|[^a-z])' + ne.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z])');
      for (let i = 0; i < E.length && res.length < limit * 2; i++) if (E[i][4] && reE.test(E[i][4].toLowerCase())) push(i, 4);
    }
  }
  return res.sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, limit).map(([, i]) => entryObj(lang, E[i]));
}
export function dictEntries(lang) { return cache[lang]?.d?.E || []; }
export function dictSource(lang) { return cache[lang]?.d?.src || ''; }
