// Jeux : contre-la-montre, pluie de mots, memory, bingo d'écoute, boss. Ils utilisent les mots
// que tu as déjà vus (sinon ceux des premières leçons) et rapportent de l'XP.
import { store } from './store.js';
import { DATA, META, vocab, lessonsFlat } from './content.js';
import { getCard } from './srs.js';
import { pronOfVocab } from './exercises.js';
import { speak } from './speech.js';
import { esc, shuffle, pick } from './textutil.js';
import { $, $$, cur, go, header, addToReview } from './ui.js';
import { onGame, takeSummary, R, levelInfo, titleOf, streak, todaysQuests, BADGES, ACCENTS, applyAccent } from './rewards.js';
import { gameWords, keepGameWords } from './exam.js';

const main = () => $('#main');
let cleanup = null;
window.addEventListener('hashchange', () => { if (cleanup) { cleanup(); cleanup = null; } });

const SCRIPT = ['hiragana', 'katakana', 'lettre', 'pinyin', 'kanji-base', 'voyelle'];
const shortFr = s => { const t = String(s || '').replace(/^\(anglais\) /, '').split(/ ; |, | \/ /)[0]; return t.length > 28 ? t.slice(0, 27) + '…' : t; };
function pool(lang, min = 16) {
  const L = store.lang(lang), ids = [];
  const ok = id => { const v = vocab(lang, id); return v && v.fr && !SCRIPT.includes(v.pos) && !/^\(anglais\)/.test(v.fr); };
  for (const id of Object.keys(L.srs)) if (ok(id)) ids.push(id);
  if (ids.length < min) for (const l of lessonsFlat(lang)) { for (const id of l.vocab || []) if (!ids.includes(id) && ok(id)) ids.push(id); if (ids.length >= Math.max(min, 40)) break; }
  const seenFr = new Set(), out = [];
  for (const id of shuffle(ids)) { const v = vocab(lang, id), f = shortFr(v.fr); if (seenFr.has(f)) continue; seenFr.add(f); out.push({ id, w: v.w, fr: f, say: v.say || v.w, pr: pronOfVocab(lang, v) }); }
  return out;
}
const fromSRS = lang => Object.keys(store.lang(lang).srs).length;
// Niveau de jeu par langue : on passe au suivant dès qu'une partie atteint 50 % de réussite.
export const PASS = 0.5;
const glvl = lang => { const r = R(); r.glvl ??= {}; return r.glvl[lang] || 1; };
let WIN = { label: '', n: 0 }, MISS = new Map();
const missed = q => { if (q && !MISS.has(q.id)) MISS.set(q.id, q); };
async function levelPool(lang) {
  const lvl = glvl(lang), base = pool(lang);
  try {
    const { label, items } = await gameWords(lang, lvl);
    const seenFr = new Set(), fresh = [];
    for (const { id, v, e, lv } of shuffle(items)) {
      if (!v || !v.fr || /^\(anglais\)/.test(v.fr) || SCRIPT.includes(v.pos)) continue;
      const f = shortFr(v.fr); if (seenFr.has(f)) continue; seenFr.add(f);
      fresh.push({ id, w: v.w, fr: f, say: v.say || v.w, pr: pronOfVocab(lang, v), e, lv, isNew: !store.lang(lang).srs[id] });
    }
    // environ 70 % de mots du niveau, 30 % de mots déjà vus (pour garder des repères)
    const freshIds = new Set(fresh.map(f => f.id));
    const known = base.filter(x => !freshIds.has(x.id) && !seenFr.has(x.fr)).slice(0, Math.max(4, Math.round(fresh.length * 0.4)));
    WIN = { label, n: fresh.length };
    return [...fresh, ...known];
  } catch { WIN = { label: '', n: 0 }; return base; }
}

export const GAMES = [
  ['race', '⏱️', 'Contre-la-montre', '60 secondes : un maximum de bonnes traductions.'],
  ['rain', '🌧️', 'Pluie de mots', 'Les mots tombent : touche le bon sens avant qu\u2019ils touchent le sol.'],
  ['memory', '🃏', 'Memory', 'Retrouve les paires mot ↔ sens en un minimum de coups.'],
  ['bingo', '🔊', 'Bingo d\u2019écoute', 'Écoute, trouve le mot sur ta grille, complète une ligne.'],
  ['boss', '👹', 'Boss', 'Vaincs le boss avec des bonnes réponses, sans perdre tes 3 cœurs.']
];
const BOSS = { ja: ['👹', 'l\u2019Oni du mont Fuji'], zh: ['🐉', 'le Dragon de jade'], ko: ['👺', 'le Dokkaebi farceur'], ar: ['🧞', 'le Djinn du désert'], en: ['🐲', 'le Dragon de Londres'] };

export function viewGames() {
  const lang = cur(), r = R(), n = fromSRS(lang), lv = glvl(lang);
  main().innerHTML = `${header('Jeux', '#/explore')}
    <div class="page" data-lang="${lang}">
      <div class="card g-level"><div class="rw-lv">${lv}</div><div style="flex:1"><b>Niveau de jeu ${lv}</b><p class="small muted">Chaque niveau apporte de <b>nouveaux mots</b> (des listes ${({ ja: 'JLPT', zh: 'HSK', ko: 'TOPIK', ar: 'de vocabulaire essentiel', en: 'du parcours B1, B2, TOEIC et IELTS' })[lang]}), mélangés à ceux que tu connais déjà. Atteins <b>50 % de réussite</b> dans une partie pour passer au niveau suivant, même sans avoir fait la leçon. Te tromper n\u2019est pas grave : les mots ratés te sont proposés à la fin.</p></div></div>
      <div class="games">${GAMES.map(([id, ico, name, desc]) => `<a class="card game" href="#/game/${id}"><span class="g-ico">${id === 'boss' ? BOSS[lang][0] : ico}</span><span><b>${name}</b><small>${desc}</small>${r.best[id + ':' + lang] ? `<small class="g-best">Record : ${r.best[id + ':' + lang]}</small>` : ''}</span></a>`).join('')}</div>
      <a class="btn ghost mt" href="#/rewards">🏅 Mes récompenses</a>
    </div>`;
}

function shell(lang, title, inner) {
  main().innerHTML = `${header(title, '#/games')}<div class="page game-page" data-lang="${lang}">${inner}</div>`;
}
function end(lang, id, score, xp, lines, opts = {}) {
  const { record, best } = onGame(id + ':' + lang, score, xp, opts);
  const pct = Math.max(0, Math.min(1, opts.pct ?? 0)), lv = glvl(lang), up = pct >= PASS;
  if (up) { R().glvl[lang] = lv + 1; store.save(); }
  const summary = takeSummary();
  const miss = [...MISS.values()];
  shell(lang, GAMES.find(g => g[0] === id)[2], `<div class="done-hero"><div class="g-score">${score}</div><h2>${opts.title || (record ? 'Nouveau record !' : 'Partie terminée')}</h2><p class="muted">${lines}${!record && best ? ` · record ${best}` : ''}</p></div>
    <div class="card g-pass"><div class="row between"><b>Réussite : ${Math.round(pct * 100)} %</b><span class="muted small">il faut 50 %</span></div>
      <div class="passbar"><span style="width:${Math.round(pct * 100)}%" class="${up ? 'ok' : ''}"></span><i style="left:${PASS * 100}%"></i></div>
      <p class="small">${up ? `🎉 <b>Niveau ${lv + 1} débloqué !</b> La prochaine partie aura de nouveaux mots.` : `Encore un petit effort pour passer au niveau ${lv + 1}. Les mots restent les mêmes tant que tu n\u2019as pas réussi : c\u2019est fait pour !`}</p></div>
    ${miss.length ? `<div class="card"><h3>Les mots qui t\u2019ont piégé·e</h3><div class="miss-list">${miss.slice(0, 12).map(m => `<div class="miss"><b lang="${lang}">${esc(m.w)}</b><span class="muted small">${esc(m.pr || '')}</span><span>${esc(m.fr)}</span></div>`).join('')}</div><button class="btn" id="g-keep">＋ Ajouter ces mots à mes révisions</button></div>` : ''}
    ${summary}
    <div class="row gap wrap center"><a class="btn primary" href="#/game/${id}?r=${Date.now()}">${up ? 'Niveau suivant' : 'Rejouer'}</a><a class="btn" href="#/games">Autres jeux</a></div>`);
  const k = $('#g-keep');
  if (k) k.onclick = () => { keepGameWords(lang, miss); let n = 0; miss.forEach(m => { if (addToReview(lang, m.id)) n++; }); k.disabled = true; k.textContent = n ? `✓ ${n} mot(s) ajouté(s)` : '✓ Déjà dans tes révisions'; store.save(); };
}
function notEnough(lang) {
  shell(lang, 'Jeux', '<div class="card"><p>Il faut au moins quelques mots pour jouer : fais une ou deux leçons, puis reviens !</p><a class="btn primary" href="#/course">Aller au parcours</a></div>');
}
const opts4 = (P, it) => shuffle([it, ...pick(P.filter(x => x.id !== it.id), 3)]);

export async function viewGame(id) {
  const lang = cur(), h = location.hash;
  if (!({ race, rain, memory, bingo, boss })[id]) return go('#/games');
  shell(lang, GAMES.find(g => g[0] === id)[2], '<p class="muted center mt">Préparation des mots…</p>');
  const P = await levelPool(lang);
  if (location.hash !== h) return;
  if (P.length < 8) return notEnough(lang);
  MISS = new Map();
  ({ race, rain, memory, bingo, boss })[id](lang, P);
  const hud = $('.g-hud');
  if (hud) hud.insertAdjacentHTML('afterend', `<p class="g-lvtag small muted center">Niveau ${glvl(lang)}${WIN.label ? ` · mots ${esc(WIN.label)}` : ''}</p>`);
}

// ---------- Contre-la-montre ----------
function race(lang, P) {
  let t = 60, score = 0, errors = 0, q = null, timer = null;
  shell(lang, 'Contre-la-montre', `<div class="g-hud"><span id="g-t">⏱️ 60</span><span id="g-s">✓ 0</span></div><div id="g-q" class="g-q"></div><div id="g-o" class="opts"></div><p class="small muted center">Bonne réponse : +1 point. Erreur : −3 secondes.</p>`);
  const next = () => {
    q = P[Math.floor(Math.random() * P.length)];
    $('#g-q').innerHTML = `<div class="run-big native" lang="${lang}">${esc(q.w)}</div><p class="run-sub">${esc(q.pr)}</p>`;
    $('#g-o').innerHTML = opts4(P, q).map(o => `<button class="opt" data-id="${esc(o.id)}">${esc(o.fr)}</button>`).join('');
    $$('#g-o .opt').forEach(b => b.onclick = () => {
      if (b.dataset.id === q.id) { score++; b.classList.add('right'); } else { errors++; missed(q); t = Math.max(0, t - 3); b.classList.add('wrong'); $$('#g-o .opt').forEach(x => { if (x.dataset.id === q.id) x.classList.add('right'); }); }
      $('#g-s').textContent = '✓ ' + score;
      setTimeout(next, b.dataset.id === q.id ? 180 : 650);
    });
  };
  timer = setInterval(() => { t--; const el = $('#g-t'); if (el) el.textContent = '⏱️ ' + t; if (t <= 0) { clearInterval(timer); cleanup = null; end(lang, 'race', score, score * 3, `${score} bonnes réponses, ${errors} erreur${errors > 1 ? 's' : ''}`, { pct: (score / Math.max(1, score + errors)) * Math.min(1, score / 10) }); } }, 1000);
  cleanup = () => clearInterval(timer);
  next();
}

// ---------- Pluie de mots ----------
function rain(lang, P) {
  let lives = 3, score = 0, dur = Math.max(3500, 7000 - (glvl(lang) - 1) * 250), raf = 0, q = null, t0 = 0, busy = false;
  shell(lang, 'Pluie de mots', `<div class="g-hud"><span id="g-l">❤️❤️❤️</span><span id="g-s">✓ 0</span></div><div class="rain" id="rain"><div class="drop" id="drop" lang="${lang}"></div><div class="ground"></div></div><div id="g-o" class="opts two"></div>`);
  const drop = $('#drop'), area = $('#rain');
  const lose = () => { missed(q); lives--; $('#g-l').textContent = '❤️'.repeat(lives) + '🖤'.repeat(3 - lives); drop.classList.add('splash'); if (lives <= 0) { stop(); setTimeout(() => end(lang, 'rain', score, score * 3, `${score} mot${score > 1 ? 's' : ''} rattrapé${score > 1 ? 's' : ''}`, { pct: score / 12 }), 600); return false; } return true; };
  const next = () => {
    busy = false; q = P[Math.floor(Math.random() * P.length)];
    drop.className = 'drop'; drop.textContent = q.w; drop.style.transform = 'translateY(0)';
    $('#g-o').innerHTML = opts4(P, q).map(o => `<button class="opt" data-id="${esc(o.id)}">${esc(o.fr)}</button>`).join('');
    $$('#g-o .opt').forEach(b => b.onclick = () => {
      if (busy) return; busy = true;
      if (b.dataset.id === q.id) { score++; $('#g-s').textContent = '✓ ' + score; drop.classList.add('pop'); b.classList.add('right'); dur = Math.max(2600, dur * 0.94); speak(q.say, lang); setTimeout(next, 350); }
      else { b.classList.add('wrong'); $$('#g-o .opt').forEach(x => { if (x.dataset.id === q.id) x.classList.add('right'); }); if (lose()) setTimeout(next, 800); }
    });
    t0 = performance.now();
  };
  const loop = now => {
    raf = requestAnimationFrame(loop);
    if (busy || !q) return;
    const h = area.clientHeight - 70, p = (now - t0) / dur;
    drop.style.transform = `translateY(${Math.min(1, p) * h}px)`;
    if (p >= 1) { busy = true; $$('#g-o .opt').forEach(x => { if (x.dataset.id === q.id) x.classList.add('right'); }); if (lose()) setTimeout(next, 800); }
  };
  const stop = () => cancelAnimationFrame(raf);
  cleanup = stop;
  next(); raf = requestAnimationFrame(loop);
}

// ---------- Memory ----------
function memory(lang, P) {
  const lv = glvl(lang), items = pick(P, lv >= 8 ? 8 : lv >= 4 ? 7 : 6);
  const cards = shuffle(items.flatMap(it => [{ id: it.id, t: it.w, native: true, say: it.say }, { id: it.id, t: it.fr }]));
  let open = [], found = 0, moves = 0, t0 = Date.now(), lock = false;
  shell(lang, 'Memory', `<div class="g-hud"><span id="g-m">Coups : 0</span><span>${items.length} paires</span></div><div class="memo">${cards.map((c, i) => `<button class="mcard" data-i="${i}"><span class="back">?</span><span class="face ${c.native ? 'native' : ''}" ${c.native ? `lang="${lang}"` : ''}>${esc(c.t)}</span></button>`).join('')}</div>`);
  $$('.mcard').forEach(b => b.onclick = () => {
    const i = +b.dataset.i, c = cards[i];
    if (lock || b.classList.contains('up') || b.classList.contains('ok')) return;
    b.classList.add('up'); if (c.native) speak(c.say, lang);
    open.push([b, c]);
    if (open.length < 2) return;
    moves++; $('#g-m').textContent = 'Coups : ' + moves;
    const [[b1, c1], [b2, c2]] = open; open = [];
    if (c1.id === c2.id) { b1.classList.add('ok'); b2.classList.add('ok'); found++; if (found === items.length) { const secs = Math.round((Date.now() - t0) / 1000); const score = Math.max(10, 100 - (moves - items.length) * 5 - Math.floor(secs / 3)); setTimeout(() => end(lang, 'memory', score, 15 + score / 4, `${moves} coups en ${secs} s`, { pct: (items.length * 1.6) / moves }), 700); } }
    else { lock = true; missed(P.find(x => x.id === (c1.native ? c1.id : c2.id))); setTimeout(() => { b1.classList.remove('up'); b2.classList.remove('up'); lock = false; }, 900); }
  });
}

// ---------- Bingo d'écoute ----------
function bingo(lang, P) {
  const grid = pick(P, 9);
  const order = shuffle(grid.map((_, i) => i));
  let k = 0, marked = new Set(), errors = 0, t0 = Date.now();
  const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  shell(lang, 'Bingo d\u2019écoute', `<div class="g-hud"><button class="play big" id="g-say">🔊</button><span id="g-e">Erreurs : 0</span></div><div class="bingo">${grid.map((g, i) => `<button class="bcell" data-i="${i}" lang="${lang}">${esc(g.w)}</button>`).join('')}</div><p class="small muted center">Touche 🔊 pour réécouter. Complète une ligne, une colonne ou une diagonale.</p>`);
  const say = () => speak(grid[order[k]].say, lang);
  $('#g-say').onclick = say;
  $$('.bcell').forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (marked.has(i)) return;
    if (i !== order[k]) { errors++; missed(grid[order[k]]); $('#g-e').textContent = 'Erreurs : ' + errors; b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return; }
    marked.add(i); b.classList.add('on'); b.innerHTML += `<small>${esc(grid[i].fr)}</small>`;
    const win = lines.find(l => l.every(x => marked.has(x)));
    if (win) { win.forEach(x => $(`.bcell[data-i="${x}"]`).classList.add('win')); const secs = Math.round((Date.now() - t0) / 1000); const score = Math.max(10, 100 - errors * 10 - secs); setTimeout(() => end(lang, 'bingo', score, 20 + score / 4, `Bingo en ${marked.size} mots, ${errors} erreur${errors > 1 ? 's' : ''}, ${secs} s`, { pct: marked.size / (marked.size + errors) }), 900); return; }
    k++; setTimeout(say, 500);
  });
  setTimeout(say, 400);
}

// ---------- Boss ----------
function boss(lang, P) {
  const [ico, name] = BOSS[lang];
  const maxHp = 100 + 10 * Math.min(10, glvl(lang) - 1);
  let hp = maxHp, hearts = 3, combo = 0, n = 0;
  shell(lang, 'Boss', `<div class="boss"><div class="boss-ico" id="b-ico">${ico}</div><b>${esc(name[0].toUpperCase() + name.slice(1))}</b><div class="hpbar"><span id="b-hp" style="width:100%"></span></div></div>
    <div class="g-hud"><span id="b-h">❤️❤️❤️</span><span id="b-c"></span></div><div id="g-q" class="g-q"></div><div id="g-o" class="opts"></div>`);
  const next = () => {
    const q = P[Math.floor(Math.random() * P.length)], kind = n++ % 3, os = opts4(P, q);
    if (kind === 0) $('#g-q').innerHTML = `<p class="run-label">Que signifie…</p><div class="run-big native" lang="${lang}">${esc(q.w)}</div>`;
    else if (kind === 1) { $('#g-q').innerHTML = `<p class="run-label">Écoute et choisis</p><div class="audio-row"><button class="play big" data-say="${esc(q.say)}" data-lang="${lang}">▶︎</button></div>`; setTimeout(() => speak(q.say, lang), 200); }
    else $('#g-q').innerHTML = `<p class="run-label">Comment dit-on…</p><div class="run-big fr">${esc(q.fr)}</div>`;
    $('#g-o').innerHTML = os.map(o => `<button class="opt ${kind ? 'native' : ''}" data-id="${esc(o.id)}" ${kind ? `lang="${lang}"` : ''}>${esc(kind ? o.w : o.fr)}</button>`).join('');
    let done = false;
    $$('#g-o .opt').forEach(b => b.onclick = () => {
      if (done) return; done = true;
      const ok = b.dataset.id === q.id;
      if (ok) { combo++; const dmg = 10 + Math.min(10, (combo - 1) * 2); hp = Math.max(0, hp - dmg); b.classList.add('right'); $('#b-ico').classList.add('hit'); setTimeout(() => $('#b-ico')?.classList.remove('hit'), 350); }
      else { combo = 0; hearts--; missed(q); b.classList.add('wrong'); $$('#g-o .opt').forEach(x => { if (x.dataset.id === q.id) x.classList.add('right'); }); }
      $('#b-hp').style.width = (hp / maxHp * 100) + '%'; $('#b-h').textContent = '❤️'.repeat(hearts) + '🖤'.repeat(3 - hearts); $('#b-c').textContent = combo >= 2 ? `🔥 combo ×${combo}` : '';
      if (hp <= 0) return setTimeout(() => end(lang, 'boss', 100 + hearts * 50, 60 + hearts * 10, `Vaincu en ${n} questions, ${hearts} cœur${hearts > 1 ? 's' : ''} restant${hearts > 1 ? 's' : ''}`, { boss: true, pct: 1, title: `${ico} Boss vaincu !` }), 600);
      if (hearts <= 0) return setTimeout(() => end(lang, 'boss', maxHp - hp, 15, `Il restait ${Math.round(hp / maxHp * 100)} % de vie au boss`, { pct: (maxHp - hp) / maxHp, title: 'Le boss a gagné… cette fois' }), 800);
      setTimeout(next, ok ? 400 : 1100);
    });
  };
  next();
}

// ---------- Récompenses ----------
export function viewRewards() {
  const lang = cur(), r = R(), li = levelInfo(), s = streak(), q = todaysQuests();
  const GOALS = [[20, 'Détente'], [50, 'Régulier'], [100, 'Sérieux'], [150, 'Intensif']];
  const nb = Object.keys(r.badges).length;
  main().innerHTML = `${header('Récompenses', '#/profile')}
    <div class="page" data-lang="${lang}">
      <div class="card rw-level"><div class="rw-lv">${li.level}</div><div style="flex:1"><b>Niveau ${li.level} · ${esc(titleOf(li.level))}</b><div class="lvlbar"><span style="width:${Math.round(li.pct * 100)}%"></span></div><small class="muted">${li.into} / ${li.need} XP avant le niveau ${li.level + 1} · ${r.xp.toLocaleString('fr-FR')} XP au total</small></div></div>
      <div class="card"><h3>🔥 Série : ${s} jour${s > 1 ? 's' : ''}</h3>
        <p class="small">Un jour compte quand tu atteins ton objectif d\u2019XP. Aujourd\u2019hui : <b>${r.t.xp} / ${r.goal} XP</b>.</p>
        <p class="small">❄️ Jokers : <b>${r.jokers} / 2</b>. Tu en gagnes un tous les 7 jours de série. Si tu manques un jour, un joker est utilisé automatiquement et ta série continue.</p>
        <div class="row gap wrap">${GOALS.map(([g, l]) => `<button class="chip ${r.goal === g ? 'on' : ''}" data-goal="${g}">${l} · ${g} XP</button>`).join('')}</div>
        <div class="week">${Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; const v = r.days[key] || 0; const j = r.jokerDays.includes(key); return `<div class="wd ${v >= r.goal ? 'ok' : j ? 'joker' : v ? 'part' : ''}"><span>${'DLMMJVS'[d.getDay()]}</span><i>${v >= r.goal ? '🔥' : j ? '❄️' : v ? '·' : ''}</i></div>`; }).join('')}</div></div>
      <div class="card"><h3>Quêtes du jour</h3>${q.map(x => `<p class="quest ${x.done ? 'done' : ''}">${x.done ? '✅' : '⬜️'} ${esc(x.text)} <small class="muted">+25 XP</small></p>`).join('')}<p class="small muted">${r.t.chest ? '🎁 Coffre du jour ouvert (+50 XP).' : '🎁 Les 3 quêtes ouvrent le coffre du jour : +50 XP.'} Nouvelles quêtes chaque jour.</p></div>
      <div class="card"><h3>Badges · ${nb}/${BADGES.length}</h3><div class="badges">${BADGES.map(([id, ico, name, desc]) => `<div class="badge ${r.badges[id] ? 'got' : ''}" title="${esc(desc)}"><span>${ico}</span><b>${esc(name)}</b><small>${esc(desc)}</small></div>`).join('')}</div></div>
      <div class="card"><h3>Couleurs de l\u2019app</h3><p class="small muted">Débloquées en montant de niveau.</p><div class="accents">${ACCENTS.map(([id, name, lvl, c]) => { const open = li.level >= lvl; return `<button class="accent ${r.accent === id ? 'on' : ''}" data-acc="${id}" ${open ? '' : 'disabled'}><i style="background:${c ? `linear-gradient(135deg,${c[0]},${c[1]})` : 'var(--accent)'}"></i><span>${esc(name)}</span><small>${open ? (r.accent === id ? 'utilisée' : 'choisir') : '🔒 niveau ' + lvl}</small></button>`; }).join('')}</div></div>
      <div class="card"><h3>Comment gagner de l\u2019XP</h3><p class="small">Bonne réponse : 10 XP (+2 par réponse d\u2019affilée au-delà de 3, jusqu\u2019à +10) · séance terminée : +20 · séance sans faute : +25 · quête : +25 · jeux : selon le score · enregistrement de ta voix : +5.</p></div>
    </div>`;
  $$('[data-goal]').forEach(b => b.onclick = () => { r.goal = +b.dataset.goal; store.save(); viewRewards(); });
  $$('[data-acc]').forEach(b => b.onclick = () => { r.accent = b.dataset.acc; store.save(); applyAccent(); viewRewards(); });
}
