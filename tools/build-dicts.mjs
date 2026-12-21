// Construit les dictionnaires hors ligne (vendor/dict/{ja,zh,ko,ar}.json) à partir des paquets
// de données @langle (CC BY-SA 4.0 : JMdict, CC-CEDICT, Wiktionnaire, Wiktionary…).
// Usage : node tools/build-dicts.mjs <dossier contenant les paquets décompressés ja/, zh/, ko/, ar/, ja-en/, …>
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

const SRC = process.argv[2];
if (!SRC) { console.error('usage: node tools/build-dicts.mjs <src>'); process.exit(1); }
const OUT = new URL('../vendor/dict/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

// chaque paquet npm décompressé : <src>/<nom>/package/…
const P = p => { const [pkg, ...rest] = p.split('/'); return join(SRC, pkg, 'package', ...rest); };
const J = p => JSON.parse(readFileSync(P(p), 'utf8'));
const shards = d => Object.assign({}, ...readdirSync(P(d)).filter(f => /^dict-\d+\.json$/.test(f)).map(f => J(d + '/' + f)));
const has = p => existsSync(P(p));

const POS_FR = {
  noun: 'nom', verb: 'verbe', adjective: 'adjectif', adverb: 'adverbe', particle: 'particule', pronoun: 'pronom', name: 'nom propre',
  phrase: 'expression', expression: 'expression', idiom: 'expression', proverb: 'proverbe', interjection: 'interjection', counter: 'classificateur',
  classifier: 'classificateur', suffix: 'suffixe', prefix: 'préfixe', conjunction: 'conjonction', numeral: 'nombre', num: 'nombre', character: 'caractère',
  symbol: 'symbole', determiner: 'déterminant', preposition: 'préposition', postposition: 'postposition', abbreviation: 'abréviation', root: 'racine',
  syllable: 'syllabe', article: 'article', copula: 'copule', 'auxiliary verb': 'auxiliaire', intj: 'interjection', adj: 'adjectif', adv: 'adverbe', det: 'déterminant',
  'proper noun': 'nom propre', contraction: 'contraction', letter: 'lettre', affix: 'affixe', infix: 'affixe'
};
const JA_POS = c => ['n', 'n-pref', 'n-suf', 'adj-no', 'unc'].includes(c) ? 'nom'
  : /^v[15]|^v[24]|^vk|^vs|^vz|^vn|^vr|^v1/.test(c) ? 'verbe' : c === 'adj-i' || c === 'adj-ix' ? 'adjectif en -i' : c === 'adj-na' ? 'adjectif en -na'
  : c === 'adv' || c === 'adv-to' ? 'adverbe' : c === 'prt' ? 'particule' : c === 'exp' ? 'expression' : c === 'int' ? 'interjection' : c === 'pn' ? 'pronom'
  : c === 'ctr' ? 'classificateur' : c === 'suf' ? 'suffixe' : c === 'pref' ? 'préfixe' : c === 'conj' ? 'conjonction' : c === 'num' ? 'nombre'
  : c === 'adj-pn' ? 'déterminant' : /^aux/.test(c) || c === 'cop' ? 'auxiliaire' : /^adj/.test(c) ? 'adjectif' : '';
const uniq = a => [...new Set(a.filter(Boolean))];
const posFr = list => uniq((list || []).map(p => POS_FR[p] ?? p)).slice(0, 2).join(', ');

function senseText(senses, max = 3, maxLen = 140) {
  const out = []; let len = 0;
  for (const s of senses || []) {
    let t = (s[1] || '').replace(/\s+/g, ' ').trim();
    if (!t || out.includes(t)) continue;
    if (t.length > 90) t = t.slice(0, 87).replace(/[,;\s]+\S*$/, '') + '…';
    if (len + t.length > maxLen && out.length) break;
    out.push(t); len += t.length;
    if (out.length >= max) break;
  }
  return out.join(' ; ');
}

// Traductions françaises inversées depuis les dictionnaires français → langue.
// Le second champ de chaque entrée est l'indice de la source (index.json) :
// 0 = tables de traduction du Wiktionnaire, 1–2 = Wiktionary japonais/coréen/arabe,
// 3 = sens rédigés par IA pour Langle (souvent des mots familiers : « cinoche », « flic »).
// On n'utilise la source 3 que si aucune autre ne donne de traduction.
function invertFr(pkg, norm, maxPer = 6) {
  if (!has(pkg)) return new Map();
  const d = shards(pkg);
  const m = new Map();
  for (const [fr, [senses, rank]] of Object.entries(d)) {
    if (fr.split(' ').length > 3 || /[.!?]/.test(fr)) continue;
    senses.forEach((s, si) => {
      if (['proverb', 'phrase', 'character'].includes(s[0])) return;
      (s[1] || '').split(/[,、，;；/／]/).forEach((t, ti) => {
        t = t.replace(/[（(][^)）]*[)）]/g, '').replace(/[~〜…]/g, '').trim();
        if (!t || t.length > 12 || /[.!?。]/.test(t)) return;
        // score : mot français courant, sens principal, traduction citée en premier
        const score = (rank ?? 3) * 1000 + si * 2 + Math.min(ti, 3);
        const k = norm(t);
        if (!m.has(k)) m.set(k, new Map());
        const c = m.get(k);
        if (!c.has(fr) || c.get(fr) > score) c.set(fr, score);
        if ((rank ?? 3) < 3) c.solid = true;
      });
    });
  }
  const out = new Map();
  for (const [k, c] of m) out.set(k, [...c].filter(x => !c.solid || x[1] < 3000).sort((a, b) => a[1] - b[1]).slice(0, maxPer).map(x => x[0]));
  return out;
}
// Contrôle des traductions inversées : un mot français n'est gardé en priorité que si
// l'anglais du dictionnaire le confirme. Les paires anglais/français viennent des entrées
// chinoises, qui ont les deux langues (CC-CEDICT + Wiktionnaire) : 直肠 « rectum » / 职场
// « workplace » permettent d'écarter « rectum » pour 직장 quand l'anglais dit « workplace ».
const EN_STOP = /^(to|a|an|the|be|of|one's|sb|sth|someone|something)\s+/i;
const FR_STOP = /^(se|s'|le|la|les|l'|un|une|des|du|de|d'|être)\s*/i;
const normEn = t => t.toLowerCase().replace(/[(（][^)）]*[)）]/g, '').replace(/[.…]/g, '').trim().replace(EN_STOP, '').replace(EN_STOP, '').trim();
const normFr = t => t.toLowerCase().replace(/[(（][^)）]*[)）]/g, '').replace(/[.…]/g, '').trim().replace(FR_STOP, '').trim();
const terms = (text, norm) => [...new Set(String(text || '').split(/[;,；/]/).map(norm).filter(x => x && x.length < 30))];
let EF = null;
function buildEF() {
  EF = new Set();
  if (!has('zh-fr') || !has('zh-en')) return;
  const en = shards('zh-en'), fr = shards('zh-fr');
  const flat = v => JSON.stringify(v).replace(/[\[\]"]/g, ';');
  for (const [w, f] of Object.entries(fr)) {
    if (!en[w]) continue;
    const E = terms(flat(en[w]), normEn), F = terms(flat(f), normFr);
    if (E.length > 12 || F.length > 12) continue;
    for (const e of E) for (const x of F) EF.add(e + '|' + x);
  }
}
function pickFr(cands, enRaw, max = 3) {
  if (!cands || !cands.length) return cands;
  if (!EF) buildEF();
  const E = terms(JSON.stringify(enRaw || '').replace(/[\[\]"]/g, ';'), normEn);
  if (!E.length) return cands.slice(0, max);
  const ok = cands.filter(f => { const n = normFr(f); return E.some(e => e === n || EF.has(e + '|' + n)); });
  return (ok.length ? ok : cands).slice(0, max);
}
// Table anglais → français (mot à mot) tirée des entrées chinoises qui ont les deux langues.
// Sert à donner un sens français aux entrées qui n'ont qu'un sens anglais (affiché avec « ≈ »).
let E2F = null;
function buildE2F() {
  E2F = new Map();
  if (!has('zh-fr') || !has('zh-en')) return;
  const en = shards('zh-en'), fr = shards('zh-fr'), cnt = new Map();
  const senses = v => (Array.isArray(v) && Array.isArray(v[0]) && Array.isArray(v[0][0]) ? v[0] : v);
  const flat = v => senses(v).map(x => Array.isArray(x) ? x[1] : '').join(';');
  for (const [w, f] of Object.entries(fr)) {
    if (!en[w]) continue;
    const E = terms(flat(en[w]), normEn).filter(x => /^[a-z' -]+$/.test(x)), F = terms(flat(f), normFr).filter(x => /^[a-zàâäçéèêëîïôöûùüÿœæ' -]+$/.test(x));
    if (!E.length || !F.length || E.length > 4 || F.length > 4) continue;
    for (const e of E) { let m = cnt.get(e); if (!m) cnt.set(e, m = new Map()); for (const x of F) m.set(x, (m.get(x) || 0) + 1 / F.length); }
  }
  // sens inverse (français → anglais) pour la recherche : fichier séparé, petit
  const f2e = new Map();
  for (const [e, m] of cnt) for (const [x, sc] of m) { if (sc < 1) continue; let l = f2e.get(x); if (!l) f2e.set(x, l = []); l.push([sc, e]); }
  const F2E = {};
  for (const [x, l] of f2e) F2E[x] = l.sort((a, b) => b[0] - a[0]).slice(0, 3).map(y => y[1]);
  writeFileSync(join(OUT, 'fr-en.json'), JSON.stringify(F2E));
  console.log('fr-en', Object.keys(F2E).length, 'mots français');
  for (const [e, m] of cnt) {
    const tot = [...m.values()].reduce((a, b) => a + b, 0);
    const [best, sc] = [...m.entries()].sort((a, b) => b[1] - a[1])[0];
    if (sc >= 2 && sc / tot >= 0.5 && best.split(' ').length <= 3) E2F.set(e, best);
  }
}
function frFromEn(enText) {
  if (!E2F) buildE2F();
  const out = [];
  // seulement le premier sens anglais, et ses deux premiers termes : c'est là que la correspondance est fiable
  const first = String(enText || '').split(' ; ')[0];
  for (const e of terms(first, normEn).slice(0, 2)) { const f = E2F.get(e); if (f && !out.includes(f)) out.push(f); }
  return out.length ? '≈ ' + out.join(', ') : '';
}
function rankMap(list) { const m = new Map(); list.forEach((w, i) => { if (!m.has(w)) m.set(w, i); }); return m; }
function write(lang, entries, meta) {
  let filled = 0;
  for (const e of entries) if (!e[3] && e[4]) { const f = frFromEn(e[4]); if (f) { e[3] = f; filled++; } }
  console.log(lang, 'sens français déduits de l\'anglais :', filled);
  const out = { v: 1, lang, n: entries.length, src: meta, e: entries };
  const s = JSON.stringify(out);
  writeFileSync(join(OUT, lang + '.json'), s);
  console.log(lang, entries.length, 'entrées', (s.length / 1e6).toFixed(1), 'Mo (caractères)');
}

// ---------- Japonais ----------
{
  const base = shards('ja/entries'), en = shards('ja-en'), rank = rankMap(J('ja/freq.json'));
  const frInv = invertFr('fr-ja', t => t);
  const byReading = new Map();
  for (const [w, v] of Object.entries(base)) for (const r of v[2] || []) { if (!byReading.has(r)) byReading.set(r, []); byReading.get(r).push(w); }
  const rows = [];
  for (const [w, v] of Object.entries(base)) {
    const [sp, , readings, pos] = v;
    const r = (readings || [])[0] || '';
    const rk = Math.min(rank.get(w) ?? 1e9, ...(sp || []).map(x => rank.get(x) ?? 1e9), (readings || []).length === 1 && w === r ? (rank.get(r) ?? 1e9) : 1e9);
    let fr = frInv.get(w) || (sp || []).map(x => frInv.get(x)).find(Boolean);
    if (!fr && w === r) fr = frInv.get(r);
    if (!fr && (byReading.get(r) || []).length === 1) fr = frInv.get(r);
    const e = senseText(en[w]);
    if (!e && !fr) continue;
    fr = pickFr(fr, en[w]);
    rows.push({ rk, x: [w, r === w ? '' : r, uniq((pos || []).map(JA_POS)).slice(0, 2).join(', '), (fr || []).join(', '), e, (sp || []).filter(s => s !== w).slice(0, 3).join('|')] });
  }
  rows.sort((a, b) => a.rk - b.rk);
  write('ja', rows.slice(0, 70000).map(r => r.x), 'JMdict (EDRDG, CC BY-SA 4.0), Wiktionary et Wiktionnaire (CC BY-SA 4.0), via les données Langle');
}

// ---------- Mandarin ----------
{
  const base = shards('zh/entries'), en = shards('zh-en'), fr = shards('zh-fr'), rank = rankMap(J('zh/freq.json'));
  const rows = [];
  for (const [w, v] of Object.entries(base)) {
    const [trad, py, pos, mw] = v;
    const f = fr[w] ? senseText(fr[w][0], 4, 120) : '';
    const e = senseText(en[w]);
    if (!e && !f) continue;
    const rk = rank.get(w) ?? (f ? 5e8 : 1e9);
    if (rk === 1e9 && w.length > 4) continue;
    rows.push({ rk, x: [w, (py || [])[0] || '', posFr(pos), f, e, [(trad || []).filter(t => t !== w)[0] || '', (mw || []).flat(2).slice(0, 2).map(m => String(m).replace(/^.*\|/, '')).join(' ')].join('|').replace(/^\|$/, '')] });
  }
  rows.sort((a, b) => a.rk - b.rk);
  write('zh', rows.slice(0, 70000).map(r => r.x), 'CC-CEDICT (CC BY-SA 4.0), Wiktionnaire et Wiktionary (CC BY-SA 4.0), via les données Langle');
}

// ---------- Coréen ----------
{
  const en = shards('ko-en'), vocab = J('ko/vocab.json'), pos = J('ko/pos.json'), hanja = J('ko/hanja.json'), rank = rankMap(J('ko/freq.json'));
  const frInv = invertFr('fr-ko', t => t.replace(/\s+/g, ''));
  const rows = [];
  for (const w of uniq([...vocab, ...Object.keys(en)])) {
    const e = senseText(en[w]); const f = pickFr(frInv.get(w.replace(/\s+/g, '')), en[w]);
    if (!e && !f) continue;
    rows.push({ rk: rank.get(w) ?? 1e9, x: [w, '', posFr(pos[w]), (f || []).join(', '), e, (hanja[w] || '').split(',')[0].trim()] });
  }
  rows.sort((a, b) => a.rk - b.rk);
  write('ko', rows.map(r => r.x), 'Wiktionary et Wiktionnaire (CC BY-SA 4.0), via les données Langle');
}

// ---------- Arabe ----------
{
  const N = s => s.replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي');
  const en = shards('ar-en'), vocab = J('ar/vocab.json'), pos = J('ar/pos.json'), voc = J('ar/vocalized.json'), roots = J('ar/roots.json'), rank = rankMap(J('ar/freq.json').map(N));
  const frInv = invertFr('fr-ar', N);
  const rows = [];
  for (const w of uniq([...vocab, ...Object.keys(en)])) {
    const e = senseText(en[w]); const f = pickFr(frInv.get(N(w)), en[w]);
    if (!e && !f) continue;
    rows.push({ rk: rank.get(N(w)) ?? 1e9, x: [w, (voc[w] || '').split('،')[0].trim(), posFr(pos[w]), (f || []).join(', '), e, roots[w] || ''] });
  }
  rows.sort((a, b) => a.rk - b.rk);
  write('ar', rows.map(r => r.x), 'Wiktionary et Wiktionnaire (CC BY-SA 4.0), via les données Langle');
}
