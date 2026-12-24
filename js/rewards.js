// Récompenses : XP, niveaux, série quotidienne avec jokers, quêtes du jour, badges, couleurs à débloquer.
// Tout est stocké dans la progression (store.state.rewards) et sauvegardé comme le reste.
import { store, LANGS } from './store.js';
import { counts } from './srs.js';
import { today, esc } from './textutil.js';

export function R() {
  const s = store.state;
  if (!s.rewards) s.rewards = {};
  const r = s.rewards;
  r.xp ??= 0; r.days ??= {}; r.goal ??= 50; r.jokers ??= 0; r.jokerDays ??= []; r.jokerAt ??= 0;
  r.badges ??= {}; r.c ??= { lessons: 0, games: 0, perfect: 0, rec: 0, boss: 0, bestCombo: 0, answers: 0 };
  r.best ??= {}; r.accent ??= 'default'; r.t ??= {};
  if (!r.seeded) {
    r.seeded = true;
    for (const l of LANGS) for (const [d, n] of Object.entries(store.lang(l).days || {})) r.days[d] = (r.days[d] || 0) + n * 10;
    r.xp = Math.max(r.xp, Object.values(r.days).reduce((a, b) => a + b, 0));
  }
  if (r.t.date !== today()) r.t = { date: today(), xp: 0, lessons: 0, reviews: 0, games: 0, perfect: 0, combo: 0, rec: 0, ear: 0, listen: 0, quests: {}, chest: false };
  return r;
}

// ---------- Niveaux ----------
// Niveau n atteint à 50·n·(n+1) XP : 100, 300, 600, 1 000, 1 500…
export const xpFor = n => 50 * n * (n + 1);
export function levelInfo(xp = R().xp) {
  let n = 0; while (xpFor(n + 1) <= xp) n++;
  const a = xpFor(n), b = xpFor(n + 1);
  return { level: n + 1, into: xp - a, need: b - a, pct: (xp - a) / (b - a) };
}
export const TITLES = ['Curieux', 'Apprenti', 'Explorateur', 'Voyageur', 'Lettré', 'Érudit', 'Polyglotte', 'Maître', 'Sage', 'Légende'];
export const titleOf = lvl => TITLES[Math.min(TITLES.length - 1, Math.floor((lvl - 1) / 3))];

// ---------- Série ----------
const dayStr = off => { const d = new Date(); d.setDate(d.getDate() - off); return today(d); };
const met = (r, d) => (r.days[d] || 0) >= r.goal || r.jokerDays.includes(d);
export function streak() {
  const r = R();
  let off = met(r, dayStr(0)) ? 0 : 1, n = 0;
  while (met(r, dayStr(off))) { n++; off++; }
  return n;
}
// À l'ouverture : utilise automatiquement les jokers pour protéger la série (2 jours manqués au plus).
export function checkStreak() {
  const r = R();
  const missed = [];
  for (let off = 1; off <= 3; off++) {
    const d = dayStr(off);
    if (met(r, d)) break;
    missed.push(d);
  }
  const before = dayStr(missed.length + 1);
  if (missed.length && missed.length <= r.jokers && met(r, before)) {
    r.jokerDays.push(...missed); r.jokers -= missed.length;
    store.save();
    return `❄️ ${missed.length > 1 ? missed.length + ' jokers ont' : 'Un joker a'} protégé ta série`;
  }
  return null;
}

// ---------- Quêtes ----------
const QUESTS = {
  goal: { t: r => `Atteins ton objectif du jour (${r.goal} XP)`, ok: (t, r) => t.xp >= r.goal },
  lesson: { t: () => 'Termine une leçon', ok: t => t.lessons >= 1 },
  review: { t: () => 'Réponds à 15 cartes de révision', ok: t => t.reviews >= 15 },
  game: { t: () => 'Joue à un jeu', ok: t => t.games >= 1 },
  perfect: { t: () => 'Termine une séance sans aucune faute', ok: t => t.perfect >= 1 },
  combo: { t: () => 'Enchaîne 8 bonnes réponses', ok: t => t.combo >= 8 },
  rec: { t: () => 'Enregistre ta voix au labo de prononciation', ok: t => t.rec >= 1 },
  listen: { t: () => 'Réussis 10 exercices d\u2019écoute', ok: t => t.listen >= 10 },
  ear: { t: () => 'Fais un quiz d\u2019oreille (Prononciation)', ok: t => t.ear >= 1 }
};
function hash(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
export function todaysQuests() {
  const r = R(), keys = Object.keys(QUESTS).filter(k => k !== 'goal');
  let h = hash(r.t.date);
  const pick = [];
  while (pick.length < 2) { const k = keys[h % keys.length]; if (!pick.includes(k)) pick.push(k); h = Math.imul(h, 48271) >>> 0; h = (h + 7) >>> 0; }
  return ['goal', ...pick].map(k => ({ id: k, text: QUESTS[k].t(r), done: !!r.t.quests[k] }));
}
const QUEST_XP = 25, CHEST_XP = 50;

// ---------- Badges ----------
export const BADGES = [
  ['first', '🌱', 'Premiers pas', 'Termine ta première leçon', r => r.c.lessons >= 1],
  ['s3', '🔥', 'Ça chauffe', 'Série de 3 jours', () => streak() >= 3],
  ['s7', '🔥', 'Une semaine', 'Série de 7 jours', () => streak() >= 7],
  ['s30', '🏆', 'Un mois entier', 'Série de 30 jours', () => streak() >= 30],
  ['s100', '💎', 'Cent jours', 'Série de 100 jours', () => streak() >= 100],
  ['xp1k', '⚡', 'Mille éclairs', '1 000 XP au total', r => r.xp >= 1000],
  ['exam1', '🎯', 'Rendez-vous tenu', 'Réussis ton premier examen de la roulette', r => (r.c.calPass || 0) >= 1],
  ['exam5', '🗓️', 'Assidu·e', 'Réussis 5 examens de la roulette', r => (r.c.calPass || 0) >= 5],
  ['bday', '🎂', 'Joyeux anniversaire', 'Ouvre l\u2019app le jour de ton anniversaire', r => !!r.c.bday],
  ['xp10k', '🌩️', 'Tempête', '10 000 XP au total', r => r.xp >= 10000],
  ['l5', '⭐', 'Niveau 5', 'Atteins le niveau 5', r => levelInfo(r.xp).level >= 5],
  ['l10', '🌟', 'Niveau 10', 'Atteins le niveau 10', r => levelInfo(r.xp).level >= 10],
  ['perfect', '💯', 'Sans faute', 'Une séance sans aucune erreur', r => r.c.perfect >= 1],
  ['combo20', '🎯', 'Dans le mille', '20 bonnes réponses d\u2019affilée', r => r.c.bestCombo >= 20],
  ['games10', '🎮', 'Joueur', '10 parties de jeux', r => r.c.games >= 10],
  ['boss', '👑', 'Tombeur de boss', 'Bats un boss', r => r.c.boss >= 1],
  ['voice', '🎙', 'Première prise', 'Enregistre ta voix', r => r.c.rec >= 1],
  ['m100', '🧠', 'Cent acquis', '100 éléments maîtrisés dans une langue', () => LANGS.some(l => counts(l).mastered >= 100)],
  ['seen1k', '📚', 'Grand lecteur', '1 000 éléments vus au total', () => LANGS.reduce((a, l) => a + Object.keys(store.lang(l).srs).length, 0) >= 1000],
  ['exam80', '🎓', 'Prêt pour l\u2019examen', '80 % ou plus à un test blanc', () => LANGS.some(l => Object.values(store.lang(l).examTests || {}).some(t => t.best >= 0.8))],
  ['poly', '🌍', 'Polyglotte', 'Une séance dans chacune des 4 langues', () => LANGS.filter(l => l !== 'en').every(l => store.lang(l).history.length > 0)],
  ['owl', '🦉', 'Oiseau de nuit', 'Une séance après 23 h', (r, ctx) => ctx && ctx.hour >= 23],
  ['bird', '🐦', 'Lève-tôt', 'Une séance avant 7 h', (r, ctx) => ctx && ctx.hour < 7]
];
function checkBadges(ctx) {
  const r = R(), got = [];
  for (const [id, ico, name, , test] of BADGES) if (!r.badges[id] && test(r, ctx)) { r.badges[id] = Date.now(); got.push({ id, ico, name }); }
  return got;
}

// ---------- Couleurs ----------
export const ACCENTS = [
  ['default', 'Mosaïque', 1, null],
  ['sakura', 'Sakura', 3, ['#e46a8c', '#b9416a']],
  ['jade', 'Jade', 5, ['#2fa77f', '#1d7360']],
  ['ocean', 'Océan', 8, ['#3b7fd9', '#2554a8']],
  ['lavande', 'Lavande', 11, ['#8a6be0', '#5b3fb0']],
  ['or', 'Or impérial', 14, ['#d4a017', '#9c7410']],
  ['nuit', 'Nuit de Séoul', 18, ['#e0457b', '#4b2a8c']]
];
export function applyAccent() {
  const r = R(), a = ACCENTS.find(x => x[0] === r.accent), st = document.documentElement.style;
  if (!a || !a[3] || levelInfo(r.xp).level < a[2]) { st.removeProperty('--accent'); st.removeProperty('--accent2'); return; }
  st.setProperty('--accent', a[3][0]); st.setProperty('--accent2', a[3][1]);
}

// ---------- Événements ----------
let pending = { xp: 0, quests: [], badges: [], levelUp: null, chest: false };
function gain(n) {
  const r = R();
  const before = levelInfo(r.xp).level;
  r.xp += n; r.t.xp += n;
  r.days[r.t.date] = (r.days[r.t.date] || 0) + n;
  pending.xp += n;
  const after = levelInfo(r.xp).level;
  if (after > before) pending.levelUp = after;
  // un joker gagné tous les 7 jours de série (2 au maximum)
  const s = streak();
  if (s > 0 && s % 7 === 0 && r.jokerAt !== s && r.jokers < 2) { r.jokers++; r.jokerAt = s; toastFn && toastFn('❄️ Joker gagné : il protégera ta série si tu manques un jour'); }
}
function quests() {
  const r = R();
  for (const q of todaysQuests()) {
    if (q.done || !QUESTS[q.id].ok(r.t, r)) continue;
    r.t.quests[q.id] = true; pending.quests.push(q.text);
    gain(QUEST_XP);
  }
  if (!r.t.chest && todaysQuests().every(q => q.done)) { r.t.chest = true; pending.chest = true; gain(CHEST_XP); }
}
let toastFn = null;
export function setToast(f) { toastFn = f; }

// Une réponse dans un exercice. Renvoie { xp, combo } pour l'affichage immédiat.
export function onAnswer(ok, ex, s) {
  const r = R();
  s.combo = ok ? (s.combo || 0) + 1 : 0;
  r.t.combo = Math.max(r.t.combo, s.combo);
  r.c.bestCombo = Math.max(r.c.bestCombo, s.combo);
  r.c.answers++;
  if (ok && ex.skill === 'listening') r.t.listen++;
  if (s.kind === 'review') r.t.reviews++;
  const xp = ok ? 10 + Math.min(10, Math.max(0, s.combo - 3) * 2) : 1;
  gain(xp); quests();
  return { xp, combo: s.combo };
}
// Fin d'une séance d'exercices
export function onSession(s, res) {
  const r = R();
  if (s.kind === 'lesson') { r.c.lessons++; r.t.lessons++; }
  if (s.kind === 'pron') r.t.ear++;
  const perfect = res.n >= 5 && res.ok === res.n;
  if (perfect) { r.c.perfect++; r.t.perfect++; }
  if (res.n >= 5) gain(20 + (perfect ? 25 : 0));
  quests();
  pending.badges.push(...checkBadges({ hour: new Date().getHours() }));
  store.save();
}
export function onGame(name, score, xp, { boss = false } = {}) {
  const r = R();
  r.c.games++; r.t.games++;
  if (boss) r.c.boss++;
  const best = r.best[name] || 0, record = score > best;
  if (record) r.best[name] = score;
  gain(Math.max(5, Math.round(xp)));
  quests();
  pending.badges.push(...checkBadges({ hour: new Date().getHours() }));
  store.save();
  return { record, best: Math.max(best, score) };
}
// Bonus ponctuel (examen de la roulette, anniversaire). silent : pas de carte de fin de séance, un toast à la place.
export function bonus(n, { silent = false } = {}) {
  gain(n); quests();
  const b = checkBadges();
  if (silent) { pending.xp -= n; b.forEach(x => toastFn && toastFn(`${x.ico} Badge débloqué : ${x.name}`)); }
  else pending.badges.push(...b);
  store.save();
}
export function onEvent(kind) {
  const r = R();
  if (kind === 'rec') { r.c.rec++; r.t.rec++; gain(5); }
  quests();
  const b = checkBadges();
  store.save();
  if (toastFn) { const q = pending.quests.splice(0); q.forEach(t => toastFn('✅ Quête accomplie : ' + t)); b.forEach(x => toastFn(`${x.ico} Badge débloqué : ${x.name}`)); }
}
// Résumé à afficher en fin de séance ou de partie, puis remise à zéro.
export function takeSummary() {
  const p = pending; pending = { xp: 0, quests: [], badges: [], levelUp: null, chest: false };
  if (!p.xp && !p.badges.length) return '';
  const li = levelInfo(), s = streak(), r = R();
  return `<div class="card reward-card ${p.levelUp || p.badges.length ? 'celebrate' : ''}">
    <div class="rw-top"><span class="rw-xp">+${p.xp} XP</span><span class="rw-streak">🔥 ${s} jour${s > 1 ? 's' : ''}</span></div>
    <div class="lvlbar"><span style="width:${Math.round(li.pct * 100)}%"></span></div>
    <p class="small muted">Niveau ${li.level} · ${esc(titleOf(li.level))} · ${li.into}/${li.need} XP · aujourd\u2019hui ${r.t.xp}/${r.goal} XP</p>
    ${p.levelUp ? `<p class="rw-big">⭐ Niveau ${p.levelUp} atteint !${ACCENTS.some(a => a[2] === p.levelUp) ? ' Nouvelle couleur débloquée dans Récompenses.' : ''}</p>` : ''}
    ${p.quests.map(t => `<p>✅ Quête accomplie : ${esc(t)} <b>+${QUEST_XP} XP</b></p>`).join('')}
    ${p.chest ? `<p class="rw-big">🎁 Toutes les quêtes du jour : coffre ouvert, +${CHEST_XP} XP</p>` : ''}
    ${p.badges.map(b => `<p class="rw-badge">${b.ico} Nouveau badge : <b>${esc(b.name)}</b></p>`).join('')}
  </div>${p.levelUp || p.badges.length ? confetti() : ''}`;
}
export function confetti() {
  const e = ['🎉', '✨', '⭐', '🎊', '💫'];
  return `<div class="confetti" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<span style="left:${(i * 37) % 100}%;animation-delay:${(i % 6) * 0.12}s">${e[i % e.length]}</span>`).join('')}</div>`;
}

// Bandeau d'accueil
export function homeStrip() {
  const r = R(), li = levelInfo(), s = streak(), q = todaysQuests();
  const p = Math.min(1, r.t.xp / r.goal);
  return `<a class="card rw-home" href="#/rewards">
    <div class="rw-ring" style="--p:${Math.round(p * 100)}"><span>${r.t.xp}<small>/${r.goal}</small></span></div>
    <div class="rw-mid"><b>🔥 ${s} jour${s > 1 ? 's' : ''}${r.jokers ? ` · ${'❄️'.repeat(r.jokers)}` : ''}</b><small>Niveau ${li.level} · ${esc(titleOf(li.level))}</small>
      <div class="lvlbar"><span style="width:${Math.round(li.pct * 100)}%"></span></div>
      <small>${q.filter(x => x.done).length}/3 quêtes du jour${r.t.chest ? ' · 🎁' : ''}</small></div><span class="chev">›</span></a>`;
}
