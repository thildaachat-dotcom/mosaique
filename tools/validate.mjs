import { DATA, tokens, vocab, reading, pron, surface } from '../js/content.js';
import { themes, songs } from '../data/music.js';
let problems = 0;
const rep = (...a) => { problems++; console.log(...a); };
const checkSent = (lang, s, where) => {
  for (const t of tokens(lang, s)) {
    if (t.punct) continue;
    const hasOverride = s.split(/[ \t\n]+/).some(r => r.startsWith(t.s + ':'));
    if (lang === 'ja' && !t.id && !hasOverride && /[\u4e00-\u9fff]/.test(t.s)) rep(`[ja] kanji sans lecture «${t.s}» in ${where}: ${s}`);
    if (lang === 'zh' && !t.id && !hasOverride) rep(`[zh] sans pinyin «${t.s}» in ${where}: ${s}`);
    if (lang === 'ar' && !t.id && !hasOverride && !/[\u064B-\u0652]/.test(t.s)) rep(`[ar] sans translit «${t.s}» in ${where}: ${s}`);
  }
};
for (const [lang, d] of Object.entries(DATA)) {
  for (const [id, v] of Object.entries(d.vocab)) { if (v.ex) checkSent(lang, v.ex, 'vocab ' + id); if (!v.fr) rep('no fr', lang, id); }
  for (const u of d.units) for (const l of u.lessons) {
    (l.vocab || []).forEach(id => { if (!d.vocab[id]) rep(`missing vocab ${lang}:${id} in ${l.id}`); });
    (l.sentences || []).forEach(s => checkSent(lang, s.t, l.id));
    (l.cards || []).forEach(c => (c.examples || []).forEach(s => checkSent(lang, s.t, l.id + ' card')));
    (l.cards || []).forEach(c => (c.ids || []).forEach(id => { if (!d.vocab[id]) rep('missing letter', id); }));
  }
  for (const s of d.scenes) { s.lines.forEach(x => { checkSent(lang, x.t, s.id); if (!s.cast.find(c => c.id === x.who)) rep('bad who', s.id, x.who); }); s.questions.forEach(q => { if (q.a >= q.opts.length) rep('bad q', s.id); }); }
  for (const t of d.travel) t.nodes.forEach(n => { checkSent(lang, n.npc.t, t.id); n.opts.forEach(o => checkSent(lang, o.t, t.id)); if (!n.opts.some(o => o.ok)) rep('no ok option', t.id); });
  for (const c of d.culture) { c.reading.forEach(s => checkSent(lang, s.t, c.id)); c.vocab.forEach(id => { if (!d.vocab[id]) rep('culture vocab missing', lang, id); }); }
  for (const p of d.placement) (p.mark || []).forEach(id => { if (!d.vocab[id]) rep('placement mark missing', lang, id); });
}
for (const t of themes) { t.ja.forEach(s => checkSent('ja', s.t, 'theme ' + t.id)); t.zh.forEach(s => checkSent('zh', s.t, 'theme ' + t.id)); }
for (const s of songs) { if (s.title_t) checkSent('ja', s.title_t, 'song ' + s.id); s.themes.forEach(t => { if (!themes.find(x => x.id === t)) rep('bad theme', s.id, t); }); }
// échantillons de rendu
console.log(pron('ja', '私 は 学生 です 。'), '|', pron('ja', 'これ は 何 です か 。'), '|', pron('zh', '你 好 吗 ？'), '|', pron('ar', 'أَنَا مِنْ فَرَنْسَا .'), '|', surface('ar', 'كَيْفَ حَالُكَ ؟'));
console.log(Object.fromEntries(Object.entries(DATA).map(([l, d]) => [l, { vocab: Object.keys(d.vocab).length, lessons: d.units.flatMap(u => u.lessons).length, scenes: d.scenes.length, travel: d.travel.length, culture: d.culture.length }])));
console.log(problems ? problems + ' problème(s)' : 'OK');
