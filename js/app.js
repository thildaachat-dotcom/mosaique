// Mosaïque — application principale : routeur, accueil, cours, séances, révisions, niveaux.
import { store } from './store.js';
import { DATA, META, vocab, allVocab, lessonsFlat, findLesson, sentenceHTML, surface, pron } from './content.js';
import { dueItems, counts, category, CAT_LABEL, getCard, streakDays, logHistory, skillScore } from './srs.js';
import { lessonExercises, reviewExercises, Runner, exRecognize, exListen, exProduce, exType, exComprehend, exListenSentence, exOrder, exDictation, exTone } from './exercises.js';
import { speak, ttsAvailable, voiceFor } from './speech.js';
import { esc, shuffle, pick } from './textutil.js';
import { $, $$, cur, go, toast, sheet, closeSheet, confirmBox, header, vocabCard, installGlobalHandlers, pct, fmtDate } from './ui.js';
import { LEVELS, OBJECTIVES, EVAL_UNITS } from '../data/levels.js';
import * as X from './views-explore.js';
import * as T from './views-tools.js';
import * as E from './exam.js';
import * as P from './views-pron.js';
import * as K from './keyboard.js';
import * as G from './games.js';
import * as RW from './rewards.js';
import * as C from './calendar.js';
import * as I from './intro.js';
import * as PR from './views-prep.js';
import { courseHTML, mountCourse, hasCourse } from './course.js';

const main = () => $('#main');

// ---------- Niveaux ----------
// L'anglais commence au B1 : les niveaux inférieurs ne sont ni proposés ni exigés.
export const lvlList = lang => lang === 'en' ? LEVELS.slice(LEVELS.indexOf('B1')) : LEVELS;
export function currentLevel(lang) {
  const ev = store.lang(lang).evals;
  let lvl = null;
  for (const l of lvlList(lang)) { if (ev[l]?.passed) lvl = l; else break; }
  return lvl;
}
export function levelLabel(lang) {
  const l = currentLevel(lang), est = store.lang(lang).placement?.est;
  if (est && est !== 'Hangeul' && LEVELS.indexOf(est) > LEVELS.indexOf(l)) return `Niveau estimé ${est}${l ? ` · ${l} validé` : ' · à valider'}`;
  return l ? `${l} validé` : 'Débutant — niveau en construction';
}
export function chatLevel(lang) {
  let l = currentLevel(lang);
  const est = store.lang(lang).placement?.est;
  if (est && LEVELS.indexOf(est === 'Hangeul' ? 'Débutant absolu' : est) > LEVELS.indexOf(l)) l = est === 'Hangeul' ? 'Débutant absolu' : est;
  if (!l) return 'débutant absolu (utilise des phrases très courtes et simples)';
  if (l === 'Débutant absolu') return 'A1 (débutant ayant acquis l\u2019écriture)';
  const n = LEVELS.indexOf(l);
  return `${l} → ${LEVELS[n + 1] || l} (vocabulaire et grammaire de ce niveau, phrases naturelles)`;
}

// ---------- Séances (persistantes) ----------
export function startSession(s) {
  store.state.session = { i: 0, results: [], retried: [], startedAt: Date.now(), ...s };
  store.saveNow();
  go('#/session');
}

function viewSession() {
  const s = store.state.session;
  if (!s) { go('#/'); return; }
  main().innerHTML = `<div class="session" data-lang="${s.lang}"></div>`;
  document.body.classList.add('in-session');
  new Runner($('.session'), s, {
    onProgress: () => store.save(),
    onQuit: async () => {
      const ok = await confirmBox('Ta séance est sauvegardée : tu pourras la reprendre depuis l\u2019accueil, même après avoir fermé l\u2019application.', 'Quitter');
      if (ok) { await store.saveNow(); document.body.classList.remove('in-session'); go(s.back || '#/'); }
    },
    onDone: (r) => finishSession(s, r)
  });
}

function finishSession(s, r) {
  const lang = s.lang, L = store.lang(lang);
  const dur = Math.round((Date.now() - s.startedAt) / 1000);
  logHistory(s.lang, { type: s.kind, title: s.title, n: r.n, ok: r.ok, dur });
  let extra = '';
  if (s.kind === 'lesson') {
    const prev = L.lessons[s.refId] || { attempts: 0, best: 0 };
    L.lessons[s.refId] = { done: true, best: Math.max(prev.best || 0, r.acc), at: Date.now(), attempts: (prev.attempts || 0) + 1 };
  }
  if (s.kind === 'pron') { const p = L.pron[s.refId] || {}; L.pron[s.refId] = { best: Math.max(p.best || 0, r.acc), at: Date.now() }; }
  if (s.kind === 'examtest') {
    const p = L.examTests[s.refId] || { best: 0, n: 0 };
    L.examTests[s.refId] = { best: Math.max(p.best || 0, r.acc), last: r.acc, at: Date.now(), n: (p.n || 0) + 1 };
    extra = `<div class="card"><h3>Test blanc ${esc(s.refId)}</h3><p>Estimation : tu connais environ <b>${pct(r.acc)}</b> du vocabulaire de ce niveau${r.acc >= 0.8 ? ' — c\u2019est un bon signe pour l\u2019examen côté vocabulaire.' : r.acc >= 0.5 ? '. Continue les leçons de ce niveau.' : '. Ce niveau est encore loin : avance leçon par leçon.'}</p><p class="muted small">Sur 20 mots tirés au hasard, l\u2019estimation varie de ± 10 points d\u2019un test à l\u2019autre. Ce test ne modifie pas tes révisions.</p></div>`;
  }
  if (s.kind === 'scene') { const p = L.scenes[s.refId] || {}; L.scenes[s.refId] = { done: true, best: Math.max(p.best || 0, r.acc), at: Date.now() }; }
  if (s.kind === 'culture') { const p = L.culture[s.refId] || {}; L.culture[s.refId] = { done: true, best: Math.max(p.best || 0, r.acc), at: Date.now() }; }
  if (s.kind === 'song') { const p = L.songs[s.refId] || {}; L.songs[s.refId] = { done: true, best: Math.max(p.best || 0, r.acc), at: Date.now() }; }
  if (s.kind === 'eval' || s.kind === 'placement') {
    const by = {};
    r.results.forEach(x => { const k = x.skill || 'reading'; by[k] = by[k] || { n: 0, ok: 0 }; by[k].n++; if (x.ok) by[k].ok++; });
    const detail = Object.fromEntries(Object.entries(by).map(([k, v]) => [k, v.ok / v.n]));
    if (s.kind === 'eval') {
      const passed = r.acc >= 0.8 && Object.values(detail).every(x => x >= 0.6);
      L.evals[s.refId] = { score: r.acc, passed: passed || !!L.evals[s.refId]?.passed, at: Date.now(), detail, lastPassed: passed };
      extra = `<div class="card ${passed ? 'ok-card' : ''}"><h3>${passed ? '🎓 Niveau validé : ' + esc(s.refId) : 'Pas encore validé'}</h3><p>Il faut au moins 80 % au total et 60 % dans chaque compétence.</p>${skillBars(detail)}</div>`;
    } else {
      const labels = DATA[lang].placementLevels || ['Écriture et sons de base', 'Bases A1', 'Au-delà'];
      const byLvl = labels.map(() => 0), totLvl = labels.map(() => 0);
      s.exercises.forEach((e, i) => { const res = r.results[i]; if (!res || e.lvl == null) return; totLvl[e.lvl]++; if (res.ok) byLvl[e.lvl]++; });
      const rate = i => totLvl[i] ? byLvl[i] / totLvl[i] : 0;
      let rec = lang === 'en' ? 'Commence par la « Remise à niveau B1 » : elle reprend les temps et les structures de base avant le B2, le TOEIC et l\u2019IELTS.' : 'Commence par la toute première unité (écriture et prononciation).', est = null;
      if (DATA[lang].placementLevels) {
        let ok = 0; while (ok < labels.length && rate(ok) >= (ok ? 0.7 : 0.8)) ok++;
        est = ok ? labels[ok - 1] : null;
        const units = DATA[lang].units;
        const next = (ok < labels.length && units.find(u => u.level === (LEVELS.includes(labels[ok]) && lang === 'en' ? labels[ok] : LEVELS[ok]))) || units[units.length - 1];
        rec = ok === 0 ? rec : ok >= labels.length ? `Très bon niveau : tu maîtrises jusqu\u2019au ${labels[ok - 1]}. Survole les unités en mode intensif, passe les évaluations de niveau, et travaille surtout les scènes, le Music Lab et la conversation.`
          : `Acquis jusqu\u2019au niveau ${labels[ok - 1]}. Passe rapidement les évaluations des niveaux acquis (onglet Niveaux) et reprends à l\u2019unité « ${next ? next.title : ''} ».`;
      } else {
        if (rate(0) >= 0.8 && rate(1) >= 0.7) rec = 'Tu as de bonnes bases : révise rapidement les premières unités, puis concentre-toi sur la partie A1 et passe l\u2019évaluation « Débutant absolu ».';
        else if (rate(0) >= 0.8) rec = 'L\u2019écriture semble acquise : fais les leçons d\u2019écriture en mode rapide, puis attaque l\u2019unité « Premiers pas ».';
      }
      // échelle de vocabulaire : plus haut niveau officiel réussi d'affilée (au moins 2 sur 3)
      const lad = {};
      s.exercises.forEach((e, i) => { if (e.ladder == null) return; const o = lad[e.ladder] || (lad[e.ladder] = { name: e.ladderName, n: 0, ok: 0 }); o.n++; if (r.results[i]?.ok) o.ok++; });
      let vocabLevel = null;
      for (let i = 0; lad[i]; i++) { if (lad[i].ok / lad[i].n >= 0.66) vocabLevel = lad[i].name; else break; }
      if (Object.keys(lad).length) rec += vocabLevel ? ` Vocabulaire : tu as le niveau ${vocabLevel} (onglet Parcours › listes officielles pour continuer à partir de là).` : ' Vocabulaire : les listes officielles commencent pour toi au premier niveau.';
      L.placement = { at: Date.now(), score: r.acc, detail, rates: labels.map((_, i) => rate(i)), rec, est, vocabLevel, ladder: Object.values(lad).map(o => [o.name, o.ok, o.n]) };
      extra = `<div class="card"><h3>Ton niveau</h3>${vocabLevel ? `<div class="lvl-badge">🎓 ${esc(vocabLevel)}</div>` : ''}${skillBars(detail)}<p class="mt">${labels.map((lb, i) => `${esc(lb)} : <b>${pct(rate(i))}</b>`).join(' · ')}</p>${Object.keys(lad).length ? `<p class="small">Échelle de vocabulaire : ${Object.values(lad).map(o => `${esc(o.name)} <b>${o.ok}/${o.n}</b>`).join(' · ')}</p>` : ''}<p class="mt">👉 ${esc(rec)}</p><p class="muted">Les éléments réussis ont été marqués comme « déjà vus » dans tes révisions : le parcours reprend quand même les fondamentaux, mais plus vite.</p></div>`;
    }
  }
  if (s.kind === 'calexam') extra = C.onExamDone(s, r) + extra;
  if (s.kind === 'prep') extra = PR.onPrepDone(s, r) + extra;
  RW.onSession(s, r);
  extra += RW.takeSummary();
  store.state.session = null;
  store.saveNow();
  document.body.classList.remove('in-session');
  const wrong = r.results.filter(x => !x.ok && x.item).map(x => x.item.id);
  const uniqWrong = [...new Set(wrong)];
  main().innerHTML = `
    <div class="page done-page" data-lang="${s.lang}">
      <div class="done-hero"><div class="ring" style="--p:${Math.round(r.acc * 100)}"><span>${Math.round(r.acc * 100)}<small>%</small></span></div>
        <h2>${r.acc >= 0.9 ? 'Excellent !' : r.acc >= 0.7 ? 'Beau travail !' : 'Continue, ça rentre !'}</h2>
        <p class="muted">${r.ok} bonnes réponses sur ${r.n} · ${Math.max(1, Math.round(dur / 60))} min</p></div>
      ${extra}
      ${uniqWrong.length ? `<div class="card"><h3>À retravailler</h3><p class="muted">Ces mots reviendront plus tôt dans tes révisions.</p><div class="vgrid">${uniqWrong.map(id => vocabCard(s.lang, id)).join('')}</div>
        <button class="btn" id="redo-wrong">Revoir ces mots maintenant</button></div>` : ''}
      <div class="row gap wrap center"><a class="btn primary" href="${s.back || '#/'}">Continuer</a><a class="btn ghost" href="#/">Accueil</a></div>
    </div>`;
  const rw = $('#redo-wrong');
  if (rw) rw.onclick = () => startSession({ kind: 'review', lang: s.lang, title: 'Mes erreurs', exercises: reviewExercises(s.lang, uniqWrong.flatMap(id => [{ id, dir: 'rec' }, { id, dir: 'prod' }]), 'standard'), back: s.back });
}

function skillBars(detail) {
  const names = { reading: 'Lecture / compréhension écrite', listening: 'Compréhension orale', writing: 'Production écrite', speaking: 'Expression orale' };
  return `<div class="skills">${Object.entries(detail).map(([k, v]) => `<div class="skill"><span>${names[k] || k}</span><div class="bar"><span style="width:${Math.round(v * 100)}%"></span></div><b>${pct(v)}</b></div>`).join('')}</div>`;
}

// ---------- Accueil ----------
function nextLesson(lang) {
  const L = store.lang(lang);
  return lessonsFlat(lang).find(l => !L.lessons[l.id]?.done);
}
function viewHome() {
  const lang = cur(), L = store.lang(lang), m = META[lang];
  const due = dueItems(lang).length;
  const s = store.state.session;
  const nl = nextLesson(lang);
  const c = counts(lang);
  const learned = Object.keys(L.srs).length;
  const streak = RW.streak();
  const backupDays = store.state.settings.lastBackup ? Math.floor((Date.now() - store.state.settings.lastBackup) / 86400000) : null;
  main().innerHTML = `
    ${header('Mosaïque')}
    <div class="page" data-lang="${lang}">
      ${C.greetHTML(lang)}
      ${C.birthdayHTML()}
      <section class="hero l-${lang}">
        <div><p class="hero-k" lang="${lang}">${m.native}</p><h2>${m.name}</h2><p class="hero-sub">${esc(levelLabel(lang))}</p></div>
        <div class="hero-stats"><div><b>${streak}</b><small>jour${streak > 1 ? 's' : ''} d\u2019affilée</small></div><div><b>${learned}</b><small>éléments vus</small></div><div><b>${c.mastered}</b><small>maîtrisés</small></div></div>
      </section>
      ${RW.homeStrip()}
      ${C.homeCard(lang)}
      <a class="cal-link" href="#/calendar">📅 Mon calendrier</a>

      ${s ? `<a class="card resume" href="#/session"><div><b>▶︎ Reprendre ta séance</b><p class="muted">${esc(s.title)} · ${META[s.lang].name} · exercice ${Math.min(s.i + 1, s.exercises.length)}/${s.exercises.length}</p></div><span class="chev">›</span></a>` : ''}

      <a class="obsession" href="#/obsession">
        <span class="ob-ico">✨</span>
        <span><b>Transforme mon obsession du moment en cours</b><small>Une réplique de C-drama, une phrase de chanson, une expression d\u2019anime → fiche, exercices et révisions.</small></span>
      </a>

      <div class="grid2">
        <a class="card tile-big" href="#/review"><span class="tb-n">${due}</span><span class="tb-l">révision${due > 1 ? 's' : ''} à faire</span><small class="muted">${c.forgotten + c.confused ? `${c.forgotten + c.confused} point(s) faible(s)` : 'Répétition espacée'}</small></a>
        ${nl ? `<a class="card tile-big" href="#/lesson/${nl.id}"><span class="tb-k">Leçon suivante</span><span class="tb-l">${esc(nl.title)}</span><small class="muted">${esc(nl.unit.title)}</small></a>` : `<a class="card tile-big" href="#/course"><span class="tb-k">Parcours</span><span class="tb-l">Toutes les leçons sont faites 🎉</span><small class="muted">Passe les évaluations de niveau</small></a>`}
      </div>

      <h3 class="sec">Séance rapide</h3>
      <div class="quick">
        <button class="qbtn" data-q="light"><b>5 min</b><small>Révision légère</small></button>
        <button class="qbtn" data-q="standard"><b>15 min</b><small>Révision variée</small></button>
        <button class="qbtn" data-q="intense"><b>30 min</b><small>Concentration intensive</small></button>
      </div>

      <h3 class="sec">Explorer</h3>
      <div class="explore">
        <a href="#/scenes" class="ex-tile t1"><span>🎬</span><b>Drama & Anime Academy</b></a>
        <a href="#/music" class="ex-tile t2"><span>🎧</span><b>Music Lab</b></a>
        <a href="#/travel" class="ex-tile t3"><span>✈️</span><b>Travel Simulator</b></a>
        <a href="#/culture" class="ex-tile t4"><span>🏯</span><b>Culture & History</b></a>
        <a href="#/games" class="ex-tile t9"><span>🎮</span><b>Jeux</b></a>
        <a href="#/pron" class="ex-tile t8"><span>👄</span><b>Prononciation</b></a>
        <a href="#/chat" class="ex-tile t5"><span>💬</span><b>Conversation</b></a>
        <a href="#/library" class="ex-tile t6"><span>📚</span><b>Ma bibliothèque</b></a>
      </div>

      ${!L.placement ? `<a class="card hint" href="#/placement"><b>🧭 Test de positionnement</b><p class="muted">10 minutes pour distinguer tes acquis de tes lacunes en ${m.name.toLowerCase()}.</p></a>` : ''}
      ${backupDays === null || backupDays > 7 ? `<a class="card hint warn" href="#/settings"><b>💾 Sauvegarde ta progression</b><p class="muted">${backupDays === null ? 'Tu n\u2019as encore jamais exporté de sauvegarde.' : `Dernière sauvegarde il y a ${backupDays} jours.`} Ta progression est enregistrée sur ce téléphone ; une copie de secours protège contre une perte du téléphone.</p></a>` : ''}
    </div>`;
  $$('[data-q]').forEach(b => b.onclick = () => quickSession(lang, b.dataset.q));
  C.mountGreet(viewHome);
  C.mountHomeCard();
}

export function quickSession(lang, mode) {
  const n = mode === 'light' ? 10 : mode === 'standard' ? 20 : 32;
  let items = prioritize(lang, dueItems(lang));
  if (items.length < n) {
    // on complète avec les fiches dont l'échéance est la plus proche
    const L = store.lang(lang);
    const extra = Object.entries(L.srs).flatMap(([id, c]) => ['rec', 'prod'].map(dir => ({ id, dir, due: c[dir]?.due || 0 })))
      .filter(x => !items.some(y => y.id === x.id && y.dir === x.dir) && (x.dir === 'rec' || store.lang(lang).srs[x.id].rec.reps >= 2))
      .sort((a, b) => a.due - b.due).slice(0, n - items.length);
    items = items.concat(extra);
  }
  if (!items.length) {
    const nl = nextLesson(lang);
    toast(nl ? 'Rien à réviser pour l\u2019instant : voici ta prochaine leçon.' : 'Rien à réviser pour l\u2019instant.', 3500);
    if (nl) go('#/lesson/' + nl.id);
    return;
  }
  const label = { light: 'Révision légère', standard: 'Révision variée', intense: 'Concentration intensive' }[mode];
  startSession({ kind: 'review', lang, title: label, mode, exercises: reviewExercises(lang, items.slice(0, n), mode), back: '#/' });
}
function prioritize(lang, items) {
  const L = store.lang(lang);
  const w = it => { const cat = category(L.srs[it.id]); return (cat === 'confused' || cat === 'forgotten' ? 100 : 0) + it.overdue; };
  return shuffle(items).sort((a, b) => w(b) - w(a));
}

// ---------- Parcours ----------
function viewCourse() {
  const lang = cur(), L = store.lang(lang), d = DATA[lang];
  if (!L.placement && !L.placementSkip && !Object.values(L.lessons).some(x => x?.done)) {
    main().innerHTML = `${header('Parcours')}
      <div class="page" data-lang="${lang}"><div class="card gate"><div class="sc-ico big">🧭</div><h2>Avant de commencer : ton test de niveau</h2>
        <p>Une dizaine de minutes pour savoir où tu en es en ${META[lang].name.toLowerCase()} : l\u2019app te dira par où commencer, et tu ne perdras pas de temps sur ce que tu sais déjà.</p>
        <a class="btn primary big" href="#/placement">Faire le test</a>
        <button class="btn ghost" id="skip-pl">Je débute complètement, je passe</button>
        <p class="muted small">Tu pourras toujours le faire plus tard (bouton 🧭 Positionnement).</p></div></div>`;
    $('#skip-pl').onclick = () => { L.placementSkip = Date.now(); store.save(); viewCourse(); };
    return;
  }
  main().innerHTML = `${header('Parcours')}
    <div class="page" data-lang="${lang}">
      <div class="row gap wrap"><a class="btn" href="#/levels">🎯 Niveaux & objectifs</a><a class="btn" href="#/placement">🧭 Positionnement</a></div>
      ${E.examTeaser(lang)}${PR.prepTeaser(lang)}
      ${L.placement ? `<div class="card hint"><b>Recommandation</b><p class="muted">${esc(L.placement.rec)}</p></div>` : ''}
      ${d.units.map(u => {
        const done = u.lessons.filter(l => L.lessons[l.id]?.done).length;
        return `<section class="unit"><div class="unit-h"><div><span class="chip">${esc(u.level)}</span><h3>${esc(u.title)}</h3><p class="muted">${esc(u.desc)}</p></div><span class="unit-p">${done}/${u.lessons.length}</span></div>
          <div class="lessons">${u.lessons.map((l, i) => { const st = L.lessons[l.id]; return `<a class="lesson ${st?.done ? 'done' : ''}" href="#/lesson/${l.id}"><span class="ln">${st?.done ? '✓' : i + 1}</span><span class="lt"><b>${esc(l.title)}</b><small>${esc(l.skill)} · ${(l.vocab || []).length} éléments${st ? ` · meilleur score ${pct(st.best)}` : ''}</small></span><span class="chev">›</span></a>`; }).join('')}</div></section>`;
      }).join('')}
      <p class="muted center small">Terminer une leçon ≠ maîtriser : la maîtrise se mesure dans tes révisions et tes évaluations.</p>
    </div>`;
}

function charsCard(lang, c) {
  const items = c.items.split('|').map(x => { const [ch, r, hint] = x.split(':'); return { ch, r, hint }; });
  return `<div class="card"><h3>${esc(c.title)}</h3><div class="chars">${items.map(x => `<button class="char" data-say="${esc(x.ch === 'ー' ? 'コーヒー' : x.ch)}" data-lang="${lang}"><span class="ch" lang="${lang}">${esc(x.ch)}</span><span class="cr">${esc(x.r)}</span><small>${esc(x.hint || '')}</small></button>`).join('')}</div><p class="muted small">Touche un caractère pour l\u2019entendre.</p></div>`;
}
function lettersCard(lang, c) {
  return `<div class="letters">${c.ids.map(id => { const v = vocab(lang, id); return `<div class="card letter"><div class="lt-top"><button class="lt-big" data-say="${esc(v.say)}" data-lang="ar" lang="ar">${esc(v.w)}</button><div><b>${esc(v.fr.split(' — ')[1])}</b> <span class="muted">« ${esc(v.r)} »</span><p class="small">${v.tip}</p></div></div>
    <div class="positions">${Object.entries(v.positions).map(([k, f]) => `<div><span lang="ar">${esc(f)}</span><small>${k}</small></div>`).join('')}</div></div>`; }).join('')}</div>`;
}
function sentRow(lang, s) {
  return `<div class="srow"><div class="s-main">${sentenceHTML(lang, s.t)}</div><div class="s-sub"><span class="s-pron">${esc(pron(lang, s.t))}</span><span class="s-fr">${esc(s.fr)}</span></div><div class="s-audio"><button class="play mini" data-say="${esc(surface(lang, s.t))}" data-lang="${lang}">▶︎</button><button class="play mini slow" data-say-slow="${esc(surface(lang, s.t))}" data-lang="${lang}">🐢</button></div></div>`;
}
export { sentRow };

function viewLesson(id) {
  const lang = id.slice(0, 2);
  if (lang !== cur()) { store.state.settings.lang = lang; store.save(); }
  const l = findLesson(lang, id);
  if (!l) return go('#/course');
  const st = store.lang(lang).lessons[id];
  const cards = (l.cards || []).map(c => {
    if (c.type === 'chars') return charsCard(lang, c);
    if (c.type === 'letters') return lettersCard(lang, c);
    if (c.type === 'tones') return `<div class="card"><h3>${esc(c.title)}</h3><div class="tones">${c.items.map(([ch, py, d]) => `<button class="tone" data-say="${ch}" data-lang="zh"><span class="ch" lang="zh">${ch}</span><b>${py}</b><small>${esc(d)}</small></button>`).join('')}</div><div class="row center"><button class="btn" id="tone-all">▶︎ Écouter les 5 à la suite</button></div></div>`;
    if (c.type === 'grammar') return `<div class="card grammar"><h3>📐 ${esc(c.title)}</h3>${c.html}${(c.examples || []).length ? `<div class="examples">${c.examples.map(e => sentRow(lang, e)).join('')}</div>` : ''}</div>`;
    return `<div class="card"><h3>${esc(c.title || '')}</h3>${c.html}</div>`;
  }).join('');
  main().innerHTML = `${header(l.title, '#/course')}
    <div class="page" data-lang="${lang}">
      <p class="muted"><span class="chip">${esc(l.unit.level)}</span> ${esc(l.unit.title)} · ${esc(l.skill)} ${st ? `· meilleur score ${pct(st.best)}` : ''}</p>
      ${courseHTML(lang, id)}
      ${hasCourse(id) && cards ? `<h3 class="c-fiches">🗂 Les fiches</h3>` : ''}
      ${cards}
      ${(l.vocab || []).length ? `<div class="card"><h3>Éléments de la leçon</h3><div class="vgrid">${l.vocab.map(i => vocabCard(lang, i)).join('')}</div><p class="muted small">Touche une carte pour voir la fiche complète, l\u2019écouter, l\u2019ajouter aux favoris.</p></div>` : ''}
      ${(l.sentences || []).length ? `<div class="card"><h3>Phrases modèles</h3>${l.sentences.map(s => sentRow(lang, s)).join('')}<p class="muted small">Touche chaque mot pour sa définition et sa fonction.</p></div>` : ''}
      <div class="sticky-cta"><button class="btn primary big" id="go-ex">Faire les exercices</button><button class="btn" id="go-int">Mode intensif</button></div>
    </div>`;
  const run = intensive => startSession({ kind: 'lesson', lang, refId: id, title: l.title, exercises: lessonExercises(lang, l, { intensive }), back: '#/course' });
  $('#go-ex').onclick = () => run(false);
  $('#go-int').onclick = () => run(true);
  mountCourse(id);
  const ta = $('#tone-all');
  if (ta) ta.onclick = () => { const seq = ['妈', '麻', '马', '骂', '吗']; let i = 0; const nx = () => { if (i < seq.length) speak(seq[i++], 'zh', { onend: () => setTimeout(nx, 350) }); }; nx(); };
}

// ---------- Révisions ----------
function viewReview() {
  const lang = cur(), L = store.lang(lang);
  const due = dueItems(lang);
  const c = counts(lang);
  const total = Object.keys(L.srs).length;
  const totalVocab = Object.keys(allVocab(lang)).length;
  const errIds = Object.entries(L.srs).filter(([id, cd]) => ['confused', 'forgotten'].includes(category(cd)) || (cd.lastWrong && Date.now() - cd.lastWrong < 14 * 86400000)).map(([id]) => id);
  const cats = ['mastered', 'recognized', 'learning', 'forgotten', 'confused'];
  main().innerHTML = `${header('Révisions')}
    <div class="page" data-lang="${lang}">
      <div class="card"><div class="due-big"><b>${due.length}</b><span>élément${due.length > 1 ? 's' : ''} à réviser maintenant</span></div>
        <div class="stack-bar">${cats.map(k => `<span style="flex:${c[k] || 0};background:var(--c-${k})"></span>`).join('')}<span style="flex:${Math.max(0, totalVocab - total)};background:var(--c-new)"></span></div>
        <div class="legend">${cats.map(k => `<button class="lg" data-cat="${k}"><i style="background:var(--c-${k})"></i>${CAT_LABEL[k]} <b>${c[k]}</b></button>`).join('')}<span class="lg"><i style="background:var(--c-new)"></i>${CAT_LABEL.new} <b>${Math.max(0, totalVocab - total)}</b></span></div>
      </div>
      <div class="modes">
        <button class="mode" data-m="light"><span>🌿</span><b>Révision légère</b><small>≈ 5 min · cartes et QCM, idéal dans les transports</small></button>
        <button class="mode" data-m="standard"><span>🎯</span><b>Révision variée</b><small>≈ 15 min · écoute, reconnaissance, production</small></button>
        <button class="mode" data-m="intense"><span>🔥</span><b>Concentration intensive</b><small>≈ 30 min · saisie, dictées, phrases, prononciation</small></button>
        <button class="mode" data-m="errors" ${errIds.length ? '' : 'disabled'}><span>🩹</span><b>Mes erreurs</b><small>${errIds.length} élément(s) oubliés, confondus ou ratés récemment</small></button>
        <button class="mode" data-m="favs" ${L.favs.length ? '' : 'disabled'}><span>★</span><b>Mes favoris</b><small>${L.favs.length} élément(s)</small></button>
      </div>
      <div class="card"><h3>Comment ça marche ?</h3><p class="small">Chaque mot a deux fiches : <b>reconnaissance</b> (je le comprends) et <b>production</b> (je le retrouve à partir du français ou de l\u2019oral). Une erreur ramène le mot 10 minutes plus tard ; une réussite espace la révision suivante (1 jour, 3 jours, 1 semaine…). Les mots confondus sont révisés côte à côte.</p></div>
    </div>`;
  $$('[data-m]').forEach(b => b.onclick = () => {
    const m = b.dataset.m;
    if (m === 'errors') return startSession({ kind: 'review', lang, title: 'Mes erreurs', exercises: reviewExercises(lang, shuffle(errIds).slice(0, 15).flatMap(id => [{ id, dir: 'rec' }, { id, dir: 'prod' }]), 'standard'), back: '#/review' });
    if (m === 'favs') return startSession({ kind: 'review', lang, title: 'Mes favoris', exercises: reviewExercises(lang, shuffle(L.favs).slice(0, 15).map(id => ({ id, dir: Math.random() < 0.5 ? 'rec' : 'prod' })), 'standard'), back: '#/review' });
    quickSession(lang, m);
  });
  $$('[data-cat]').forEach(b => b.onclick = () => {
    const ids = Object.entries(L.srs).filter(([, cd]) => category(cd) === b.dataset.cat).map(([id]) => id);
    sheet(`<h3>${CAT_LABEL[b.dataset.cat]}</h3>${ids.length ? `<div class="vgrid">${ids.map(id => vocabCard(lang, id)).join('')}</div>` : '<p class="muted">Aucun élément pour l\u2019instant.</p>'}`);
  });
}

// ---------- Positionnement & évaluations ----------
function viewPlacement() {
  const lang = cur(), d = DATA[lang], L = store.lang(lang);
  main().innerHTML = `${header('Test de positionnement', '#/course')}
    <div class="page" data-lang="${lang}"><div class="card"><h3>🧭 ${META[lang].name}</h3>
    <p>Environ 10 minutes. D\u2019abord les bases (écriture, sons, grammaire), puis une <b>échelle de vocabulaire</b> tirée des listes officielles ${E.EXAMS[lang] && !E.EXAMS[lang].noExam ? `(${E.EXAMS[lang].name}, ${E.EXAMS[lang].order})` : ''} pour situer ton niveau même s\u2019il est avancé.</p>
    <p class="muted">Réponds sans chercher et sans dictionnaire : si tu ne sais pas, choisis au hasard ou devine. Se tromper est utile, cela montre où commencer.</p>
    ${L.placement ? `<p class="muted">Dernier test : ${fmtDate(L.placement.at)} — ${pct(L.placement.score)}.</p>` : ''}
    <button class="btn primary big" id="start">Commencer</button></div></div>`;
  $('#start').onclick = async () => {
    $('#start').disabled = true; $('#start').textContent = 'Préparation…';
    const exercises = d.placement.map(q => {
      const opts = shuffle(q.opts.map((t, i) => ({ t, v: i, native: /[^\x00-\u024F\s]/.test(t) && !/^[A-Za-zÀ-ÿ]/.test(t) })));
      return { k: 'mcq', lang, skill: q.skill, lvl: q.lvl, noRetry: true, item: q.mark && q.mark[0] && vocab(lang, q.mark[0]) ? { id: q.mark[0], dir: 'rec' } : null, prompt: { label: q.q, audio: q.say || null }, opts, ans: q.a };
    });
    try {
      for (const q of await E.ladderQuestions(lang)) exercises.push({ k: 'mcq', lang, skill: 'reading', ladder: q.ladder, ladderName: q.ladderName, noRetry: true, prompt: { label: `Que veut dire « ${q.w} » ?`, audio: q.say }, opts: q.opts.map((t, i) => ({ t, v: i })), ans: q.a });
    } catch { /* hors ligne la première fois : test de base seulement */ }
    startSession({ kind: 'placement', lang, title: 'Test de niveau', exercises, back: '#/course' });
  };
}

function viewLevels() {
  const lang = cur(), L = store.lang(lang);
  const lvl = currentLevel(lang);
  main().innerHTML = `${header('Niveaux', '#/course')}
    <div class="page" data-lang="${lang}">
      <div class="card"><h3>Ton niveau en ${META[lang].name.toLowerCase()} : ${esc(lvl || 'en construction')}</h3><p class="small muted">Un niveau est validé uniquement par une évaluation de compétences (lecture, écoute, production), jamais par le nombre de leçons terminées.</p></div>
      ${lvlList(lang).map(l => {
        const ev = L.evals[l]; const has = EVAL_UNITS[lang][l];
        return `<div class="card level ${ev?.passed ? 'passed' : ''}"><div class="row between"><h3>${l}</h3>${ev?.passed ? '<span class="chip ok">✓ validé</span>' : has ? '' : '<span class="chip">contenus à venir</span>'}</div>
          <ul class="obj">${OBJECTIVES[lang][l].map(o => `<li>${esc(o)}</li>`).join('')}</ul>
          ${has ? `<div class="row gap wrap">${ev ? `<span class="muted small">Dernier essai : ${pct(ev.score)} (${fmtDate(ev.at)})</span>` : ''}<button class="btn ${ev?.passed ? '' : 'primary'}" data-eval="${l}">${ev ? 'Repasser' : 'Passer'} l\u2019évaluation</button></div>` : `<p class="muted small">Les leçons de ce niveau seront ajoutées progressivement. L\u2019architecture le permet sans perdre ta progression.</p>`}</div>`;
      }).join('')}
    </div>`;
  $$('[data-eval]').forEach(b => b.onclick = () => startEval(lang, b.dataset.eval));
}

function startEval(lang, level) {
  const units = EVAL_UNITS[lang][level].map(id => DATA[lang].units.find(u => u.id === id));
  const lessons = units.flatMap(u => u.lessons);
  const ids = [...new Set(lessons.flatMap(l => l.vocab || []))].filter(id => vocab(lang, id));
  const sents = lessons.flatMap(l => l.sentences || []);
  const ex = [];
  pick(ids, 8).forEach(id => ex.push(exRecognize(lang, id, ids)));
  pick(ids, 5).forEach(id => ex.push(exListen(lang, id, ids)));
  pick(ids, 5).forEach(id => ex.push(exProduce(lang, id, ids)));
  pick(ids, 3).forEach(id => ex.push(exType(lang, id)));
  if (lang === 'zh' && level === 'Débutant absolu') ['ma1', 'ma2', 'ma3', 'ma4'].forEach(id => { const t = exTone(lang, id); if (t) ex.push(t); });
  if (sents.length) {
    pick(sents, 3).forEach(s => ex.push(exComprehend(lang, s, sents)));
    pick(sents, 3).forEach(s => ex.push(exListenSentence(lang, s, sents)));
    pick(sents, 3).forEach(s => { const o = exOrder(lang, s); if (o) ex.push(o); });
    pick(sents, 1).forEach(s => ex.push(exDictation(lang, s)));
  }
  ex.forEach(e => e.noRetry = true);
  startSession({ kind: 'eval', lang, refId: level, title: 'Évaluation ' + level, exercises: shuffle(ex), back: '#/levels' });
}

// ---------- Routeur ----------
const routes = [
  [/^#?\/?$/, viewHome],
  [/^#\/course$/, viewCourse],
  [/^#\/lesson\/(.+)$/, viewLesson],
  [/^#\/session$/, viewSession],
  [/^#\/review$/, viewReview],
  [/^#\/placement$/, viewPlacement],
  [/^#\/levels$/, viewLevels],
  [/^#\/exam$/, E.viewExams],
  [/^#\/prep$/, PR.viewPrep],
  [/^#\/prep\/(\w+)\/([\w-]+)$/, PR.viewPrepItem],
  [/^#\/exam\/(\d+)$/, E.viewExamLevel],
  [/^#\/xlesson\/(\d+)\/(\d+)$/, E.viewExamLesson],
  [/^#\/explore$/, X.viewExplore],
  [/^#\/scenes$/, X.viewScenes],
  [/^#\/scene\/([^/]+)(?:\/(\w+))?$/, X.viewScene],
  [/^#\/travel$/, X.viewTravelList],
  [/^#\/travel\/([^/]+)$/, X.viewTravel],
  [/^#\/culture$/, X.viewCultureList],
  [/^#\/culture\/([^/]+)$/, X.viewCulture],
  [/^#\/music$/, X.viewMusic],
  [/^#\/song\/([^/]+)$/, X.viewSong],
  [/^#\/album\/([^/]+)$/, X.viewAlbum],
  [/^#\/theme\/([^/]+)$/, X.viewTheme],
  [/^#\/lyrics\/new$/, X.viewLyricsNew],
  [/^#\/lyrics\/([^/]+)$/, X.viewLyrics],
  [/^#\/dict$/, T.viewDict],
  [/^#\/pron$/, P.viewPron],
  [/^#\/games$/, G.viewGames],
  [/^#\/game\/(\w+)(?:\?.*)?$/, G.viewGame],
  [/^#\/calendar$/, C.viewCalendar],
  [/^#\/roulette$/, C.viewRoulette],
  [/^#\/rewards$/, G.viewRewards],
  [/^#\/pron\/([\w-]+)$/, P.viewPronItem],
  [/^#\/studio(?:\?.*)?$/, P.viewStudio],
  [/^#\/tones$/, P.viewTones],
  [/^#\/library$/, T.viewLibrary],
  [/^#\/obsession(?:\?.*)?$/, T.viewObsession],
  [/^#\/item\/([^/]+)$/, T.viewItem],
  [/^#\/chat$/, T.viewChat],
  [/^#\/profile$/, T.viewProfile],
  [/^#\/settings$/, T.viewSettings]
];

const TABS = [['#/', 'Accueil', '⌂'], ['#/course', 'Cours', '❖'], ['#/review', 'Réviser', '↻'], ['#/explore', 'Explorer', '✦'], ['#/profile', 'Profil', '◔']];
function tabbar() {
  const h = location.hash || '#/';
  const active = h === '#/' || h === '' ? '#/' : (TABS.find(t => t[0] !== '#/' && h.startsWith(t[0])) || [])[0] ||
    (/(scene|travel|culture|music|song|album|theme|lyrics|chat|library|obsession|item|dict|pron|studio|tones|game)/.test(h) ? '#/explore' : /lesson|levels|placement|exam|prep/.test(h) ? '#/course' : /settings|rewards|calendar|roulette/.test(h) ? '#/profile' : '');
  $('#tabs').innerHTML = TABS.map(([href, label, ico]) => `<a href="${href}" class="${active === href ? 'on' : ''}"><span>${ico}</span>${label}</a>`).join('');
}

function render() {
  closeSheet();
  if (window.speechSynthesis) speechSynthesis.cancel();
  const h = location.hash || '#/';
  if (h !== '#/session') document.body.classList.remove('in-session');
  for (const [re, fn] of routes) {
    const m = h.match(re);
    if (m) { fn(...m.slice(1)); tabbar(); window.scrollTo(0, 0); return; }
  }
  go('#/');
}

function applyTheme() {
  const t = store.state.settings.theme;
  const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#0e1018' : '#f6f3ee');
}
export { applyTheme };

async function boot() {
  await store.init();
  applyTheme();
  RW.applyAccent();
  RW.setToast(m => toast(m, 3000));
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
  document.documentElement.dataset.lang = store.state.settings.lang;
  installGlobalHandlers();
  K.installKeyboards();
  window.addEventListener('hashchange', render);
  render();
  { const m = RW.checkStreak(); if (m) setTimeout(() => toast(m, 3500), 800); }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { const m = RW.checkStreak(); if (m) toast(m, 3500); } });
  setTimeout(() => import('./dict.js').then(d => d.warmDicts(store.state.settings.lang)), 1500);
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    // Nouvelle version : on recharge une fois dès qu'elle prend le relais (la progression est déjà enregistrée).
    const hadController = !!navigator.serviceWorker.controller;
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || reloaded) return;
      reloaded = true; store.saveNow(); location.reload();
    });
    navigator.serviceWorker.register('./sw.js').then(reg => {
      const check = () => reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
    }).catch(() => {});
  }
  if (I.needsIntro()) I.runIntro(() => render());
  else I.showWelcome();
}
boot();
