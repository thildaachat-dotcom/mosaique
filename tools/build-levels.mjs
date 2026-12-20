// Construit vendor/levels/{ja,zh,ko}.json : le vocabulaire des examens officiels,
// rangé par niveau et relié au grand dictionnaire (vendor/dict/*.json).
//
// Usage : node tools/build-levels.mjs <dossier des sources>
//   <src>/lv/n5.csv … n1.csv   JLPT — open-anki-jlpt-decks (MIT), d'après les listes de Jonathan Waller (tanos.co.uk, CC BY)
//   <src>/xhsk30/package/data/words-2025.json   HSK 3.0, syllabus officiel 2025 — paquet hsk30 (MIT)
//   <src>/lv/results.tsv       TOPIK (liste publique 2015) + NIKL (2003) — combined_korean_word_list (MIT)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.argv[2];
if (!SRC) { console.error('usage: node tools/build-levels.mjs <src>'); process.exit(1); }
const OUT = path.join(ROOT, 'vendor/levels');
fs.mkdirSync(OUT, { recursive: true });

const cut = (s, n) => { s = (s || '').trim(); return s.length > n ? s.slice(0, n - 1).replace(/[ ,;]+[^ ,;]*$/, '') + '…' : s; };
const kataToHira = s => s.replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));

function loadDict(lang) {
  const j = JSON.parse(fs.readFileSync(path.join(ROOT, `vendor/dict/${lang}.json`), 'utf8'));
  const m = new Map();
  j.e.forEach((e, i) => { if (!m.has(e[0])) m.set(e[0], []); m.get(e[0]).push([i, e]); });
  return m;
}
function csv(text) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}
function write(lang, data) {
  const file = path.join(OUT, `${lang}.json`);
  fs.writeFileSync(file, JSON.stringify(data));
  const n = data.levels.reduce((a, l) => a + l.w.length, 0);
  console.log(lang, n, 'mots', data.levels.map(l => `${l.id}:${l.w.length}`).join(' '), (fs.statSync(file).size / 1e6).toFixed(2), 'Mo');
}
// Entrée de sortie : [mot, lecture, français, anglais, nature]
const pack = (w, r, fr, en, pos) => [w, r || '', cut(fr, 70), cut(en, 80), pos || ''];

// ---------- JLPT ----------
{
  const D = loadDict('ja');
  const seen = new Set(), levels = [];
  for (const n of [5, 4, 3, 2, 1]) {
    const rows = csv(fs.readFileSync(path.join(SRC, `lv/n${n}.csv`), 'utf8')).slice(1);
    const words = [];
    for (const [expr, reading, meaning] of rows) {
      if (!expr) continue;
      const w = expr.split(/[;；、,]/)[0].trim(), r = kataToHira((reading || '').split(/[;；、,]/)[0].trim());
      const key = w + '|' + r;
      if (seen.has(key)) continue;
      seen.add(key);
      const cands = (D.get(w) || []).concat(w !== r ? [] : []);
      let hit = cands.find(([, e]) => kataToHira(e[1] || e[0]) === r) || cands[0];
      if (!hit && r) hit = (D.get(r) || [])[0];
      const e = hit ? hit[1] : null;
      words.push({ rk: hit ? hit[0] : 1e6, x: pack(w, r === w ? '' : r, e ? e[3] : '', meaning || (e && e[4]), e ? e[2] : '') });
    }
    words.sort((a, b) => a.rk - b.rk);
    levels.push({ id: 'N' + n, w: words.map(x => x.x).filter(x => x[2] || x[3]) });
  }
  write('ja', {
    v: 1, exam: 'JLPT', levels,
    src: 'Listes de Jonathan Waller (tanos.co.uk, CC BY) via open-anki-jlpt-decks (MIT) ; sens : JMdict (CC BY-SA 4.0), Wiktionnaire (CC BY-SA 4.0)',
    note: 'Le JLPT ne publie plus de liste officielle de vocabulaire depuis 2010 : ces listes sont la reconstruction de référence (Jonathan Waller).'
  });
}

// ---------- HSK 3.0 ----------
{
  const D = loadDict('zh');
  const { pinyin } = await import(path.join(ROOT, 'vendor/pinyin-pro.mjs'));
  const ent = JSON.parse(fs.readFileSync(path.join(SRC, 'xhsk30/package/data/words-2025.json'), 'utf8')).entries;
  const by = {};
  for (const [w0, lv] of Object.entries(ent)) {
    const w = w0.replace(/[（(].*?[)）]/g, '').replace(/\d+$/, '').split(/[|｜]/)[0].trim();
    if (!w) continue;
    const hit = (D.get(w) || [])[0];
    const e = hit ? hit[1] : null;
    const r = e && e[1] ? e[1] : pinyin(w);
    (by[lv] = by[lv] || []).push({ rk: hit ? hit[0] : 1e6, x: pack(w, r, e ? e[3] : '', e ? e[4] : '', e ? e[2] : '') });
  }
  const seen = new Set();
  const levels = Object.keys(by).sort().map(lv => {
    const words = by[lv].sort((a, b) => a.rk - b.rk).map(x => x.x).filter(x => (x[2] || x[3]) && !seen.has(x[0]) && seen.add(x[0]));
    return { id: lv === '7' ? 'HSK 7–9' : 'HSK ' + lv, w: words };
  });
  write('zh', {
    v: 1, exam: 'HSK', levels,
    src: 'Syllabus officiel HSK 3.0 (2025) via le paquet hsk30 (MIT) ; sens : CC-CEDICT (CC BY-SA 4.0), Wiktionnaire (CC BY-SA 4.0)',
    note: 'Liste officielle du nouveau HSK (3.0) : 9 niveaux, les niveaux 7 à 9 forment un seul examen.'
  });
}

// ---------- TOPIK ----------
{
  const D = loadDict('ko');
  const POS = { '명사': 'nom', '의존 명사': 'nom dépendant', '동사': 'verbe', '형용사': 'adjectif', '부사': 'adverbe', '대명사': 'pronom', '수사': 'numéral', '관형사': 'déterminant', '감탄사': 'interjection', '조사': 'particule', '보조 동사': 'auxiliaire', '보조 형용사': 'auxiliaire', '어미': 'terminaison', '접사': 'affixe', '구': 'locution' };
  const rows = fs.readFileSync(path.join(SRC, 'lv/results.tsv'), 'utf8').replace(/\r/g, '').trim().split('\n').slice(1).map(l => l.split('\t'));
  const lv = { 'TOPIK 1': [], 'TOPIK 2': [], 'TOPIK 3–4': [], 'TOPIK 5–6': [] };
  const seen = new Set();
  for (const [rank, word, pos, hanja, expl, nikl, topik] of rows) {
    const w = word.replace(/\d+$/, '').trim();
    if (!w || seen.has(w)) continue;
    let L;
    if (topik === '초급') L = nikl === 'A' ? 'TOPIK 1' : 'TOPIK 2';
    else if (topik === '중급') L = nikl === 'C' ? 'TOPIK 5–6' : 'TOPIK 3–4';
    else L = nikl === 'A' ? 'TOPIK 2' : nikl === 'B' ? 'TOPIK 3–4' : 'TOPIK 5–6';
    const hit = (D.get(w) || [])[0];
    const e = hit ? hit[1] : null;
    if (!e) continue;
    seen.add(w);
    const x = pack(w, '', e[3], e[4], POS[pos] || e[2] || '');
    if (hanja) x.push(hanja);
    lv[L].push({ rk: rank ? +rank : 1e5 + (hit ? hit[0] : 0), x });
  }
  const levels = Object.entries(lv).map(([id, ws]) => ({ id, w: ws.sort((a, b) => a.rk - b.rk).map(x => x.x).filter(x => x[2] || x[3]) }));
  write('ko', {
    v: 1, exam: 'TOPIK', levels,
    src: 'Liste publique de vocabulaire TOPIK (2015) et liste d\u2019apprentissage du NIKL (2003), combinées par combined_korean_word_list (MIT) ; sens : Wiktionnaire et Wiktionary (CC BY-SA 4.0)',
    note: 'La liste officielle TOPIK ne distingue que « initial » (TOPIK I) et « intermédiaire et plus » (TOPIK II). La séparation 1 / 2 et 3–4 / 5–6 suit les niveaux A / B / C du NIKL.'
  });
}

// ---------- Arabe : vocabulaire essentiel par fréquence (pas d'examen officiel avec liste) ----------
{
  const j = JSON.parse(fs.readFileSync(path.join(ROOT, 'vendor/dict/ar.json'), 'utf8'));
  const BANDS = [['Essentiel 1', 400], ['Essentiel 2', 800], ['Courant', 1300], ['Avancé', 2000]];
  const seen = new Set(), words = [];
  for (const e of j.e) {
    const [w, voc, pos, fr, en] = e;
    if (!fr || w.length < 2 || /nom propre|lettre|caractère/.test(pos) || /^[\u0600-\u06ff]*[a-z]/i.test(w)) continue;
    const k = w.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
    if (seen.has(k)) continue;
    seen.add(k);
    words.push(pack(w, voc || '', fr, en, pos));
    if (words.length >= BANDS.reduce((a, b) => a + b[1], 0)) break;
  }
  let o = 0;
  const levels = BANDS.map(([id, n]) => { const w = words.slice(o, o + n); o += n; return { id, w }; });
  write('ar', {
    v: 1, exam: 'Essentiel', levels,
    src: 'Fréquence et sens : Wiktionary et Wiktionnaire (CC BY-SA 4.0), via les données Langle',
    note: 'L\u2019arabe n\u2019a pas d\u2019examen international avec une liste officielle de vocabulaire : ces leçons suivent la fréquence des mots (arabe standard moderne).'
  });
}
