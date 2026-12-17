// Répétition espacée (variante de SM-2) avec deux directions par mot :
//  rec  = reconnaissance (je vois le mot → je comprends)
//  prod = production (je pars du français ou de l'audio → je retrouve le mot)
import { store } from './store.js';
import { today } from './textutil.js';

const DAY = 86400000;
const newDir = () => ({ ease: 2.5, ivl: 0, due: 0, reps: 0, lapses: 0, streak: 0, last: 0 });

export function getCard(lang, id, create = false) {
  const L = store.lang(lang);
  let c = L.srs[id];
  if (!c && create) {
    c = L.srs[id] = { rec: newDir(), prod: newDir(), added: Date.now(), conf: {}, wrong: 0, right: 0, lastWrong: 0 };
  }
  return c;
}

// grade : 0 = raté, 1 = difficile, 2 = bien, 3 = facile
export function review(lang, id, dir, grade, confusedWith) {
  const c = getCard(lang, id, true);
  const d = c[dir] || (c[dir] = newDir());
  const now = Date.now();
  if (grade === 0) {
    if (d.reps > 0) d.lapses++;
    d.streak = 0;
    d.ivl = 0;
    d.ease = Math.max(1.3, d.ease - 0.2);
    d.due = now + 10 * 60000; // revient dans 10 minutes
    c.wrong++; c.lastWrong = now;
    if (confusedWith && confusedWith !== id) c.conf[confusedWith] = (c.conf[confusedWith] || 0) + 1;
  } else {
    d.streak++;
    if (d.ivl === 0) d.ivl = grade === 3 ? 3 : grade === 2 ? 1 : 0.5;
    else if (d.ivl < 1) d.ivl = grade === 1 ? 1 : 2;
    else d.ivl = Math.round(d.ivl * (grade === 1 ? 1.2 : grade === 3 ? d.ease * 1.3 : d.ease) * 10) / 10;
    d.ease = Math.max(1.3, d.ease + (grade === 3 ? 0.15 : grade === 1 ? -0.15 : 0));
    d.ivl = Math.min(d.ivl, 365);
    d.due = now + d.ivl * DAY;
    c.right++;
  }
  d.reps++; d.last = now;
  store.save();
  return c;
}

// Catégories demandées : maîtrisé / reconnu mais pas produit / oublié souvent / confondu / en cours / pas appris
export function category(c) {
  if (!c) return 'new';
  const confTotal = Object.values(c.conf || {}).reduce((a, b) => a + b, 0);
  const lapses = (c.rec?.lapses || 0) + (c.prod?.lapses || 0);
  if (confTotal >= 2 && Date.now() - c.lastWrong < 30 * DAY) return 'confused';
  if (lapses >= 3) return 'forgotten';
  if (c.rec.ivl >= 7 && c.prod.ivl >= 7) return 'mastered';
  if (c.rec.reps >= 2 && c.rec.streak >= 2 && (c.prod.reps === 0 || c.prod.ivl < 3)) return 'recognized';
  return 'learning';
}
export const CAT_LABEL = {
  mastered: 'Maîtrisés', recognized: 'Reconnus, pas encore produits', forgotten: 'Oubliés régulièrement',
  confused: 'Confondus', learning: 'En cours d\u2019apprentissage', new: 'Pas encore appris'
};
export const CAT_COLOR = { mastered: 'var(--ok)', recognized: 'var(--info)', forgotten: 'var(--bad)', confused: 'var(--warn)', learning: 'var(--accent)', new: 'var(--muted)' };

export function dueItems(lang, now = Date.now()) {
  const L = store.lang(lang), out = [];
  for (const [id, c] of Object.entries(L.srs)) {
    for (const dir of ['rec', 'prod']) {
      const d = c[dir];
      if (!d) continue;
      if (dir === 'prod' && d.reps === 0 && c.rec.reps < 2) continue; // production après 2 reconnaissances
      if (d.reps === 0 && dir === 'rec') { out.push({ id, dir, overdue: 1 }); continue; }
      if (d.reps === 0 && dir === 'prod') { out.push({ id, dir, overdue: 0.5 }); continue; }
      if (d.due <= now) out.push({ id, dir, overdue: (now - d.due) / DAY + 1 });
    }
  }
  return out;
}

export function counts(lang) {
  const L = store.lang(lang);
  const r = { mastered: 0, recognized: 0, forgotten: 0, confused: 0, learning: 0 };
  for (const c of Object.values(L.srs)) r[category(c)]++;
  return r;
}

// Statistiques de compétences (réception écrite, orale, production…)
export function logSkill(lang, skill, ok) {
  const L = store.lang(lang);
  if (!L.skills[skill]) L.skills[skill] = [];
  L.skills[skill].push({ t: Date.now(), ok: ok ? 1 : 0 });
  if (L.skills[skill].length > 400) L.skills[skill].splice(0, L.skills[skill].length - 400);
  const k = today();
  L.days[k] = (L.days[k] || 0) + 1;
  store.save();
}
export function skillScore(lang, skill) {
  const arr = store.lang(lang).skills[skill] || [];
  const recent = arr.slice(-60);
  if (!recent.length) return { acc: 0, n: 0, total: arr.length };
  const acc = recent.reduce((a, b) => a + b.ok, 0) / recent.length;
  return { acc, n: recent.length, total: arr.length };
}
export function streakDays(lang) {
  const days = lang ? store.lang(lang).days : mergeDays();
  let n = 0; const d = new Date();
  if (!days[today(d)]) d.setDate(d.getDate() - 1);
  while (days[today(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function mergeDays() {
  const r = {};
  for (const L of Object.values(store.state.langs)) for (const [k, v] of Object.entries(L.days)) r[k] = (r[k] || 0) + v;
  return r;
}
export function logHistory(lang, entry) {
  const L = store.lang(lang);
  L.history.push({ at: Date.now(), ...entry });
  if (L.history.length > 500) L.history.splice(0, L.history.length - 500);
  store.save();
}
