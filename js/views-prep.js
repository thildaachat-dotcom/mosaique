// Anglais : espace de préparation TOEIC / IELTS (formats, stratégies, entraînements, écrit, oral).
import { store } from './store.js';
import { esc, shuffle } from './textutil.js';
import { $, $$, cur, go, header, pct, fmtDate } from './ui.js';
import { startSession } from './app.js';
import { mountRecorder } from './views-pron.js';
import { exams, disclaimer } from '../data/prep-en.js';

const main = () => $('#main');
const P = () => { const L = store.lang('en'); L.prep ??= { best: {}, drafts: {}, checks: {} }; return L.prep; };
let timer = null;
const stopTimer = () => { if (timer) clearInterval(timer); timer = null; };

export function prepTeaser(lang) {
  if (lang !== 'en') return '';
  const n = Object.keys(P().best).length;
  return `<a class="card exam-teaser" href="#/prep"><div><b>🎓 Préparer le TOEIC et l’IELTS</b><p class="small muted">Formats, stratégies, entraînements corrigés, écrit et oral${n ? ` · ${n} entraînement${n > 1 ? 's' : ''} fait${n > 1 ? 's' : ''}` : ''}</p></div><span class="chev">›</span></a>`;
}

export function viewPrep() {
  stopTimer();
  if (cur() !== 'en') return go('#/course');
  const p = P();
  main().innerHTML = `${header('TOEIC & IELTS', '#/course')}
    <div class="page" data-lang="en">
      <div class="card hint"><p class="small">${esc(disclaimer)}</p></div>
      ${exams.map(x => `<section class="unit"><div class="unit-h"><div><span class="chip">${x.icon} ${esc(x.name)}</span><h3>${esc(x.sub)}</h3></div></div>
        <div class="lessons">
          <a class="lesson" href="#/prep/${x.id}/format"><span class="ln">ℹ︎</span><span class="lt"><b>Le format et les scores</b><small>Comment se passe l’épreuve</small></span><span class="chev">›</span></a>
          <a class="lesson" href="#/prep/${x.id}/tips"><span class="ln">💡</span><span class="lt"><b>Les stratégies</b><small>Les pièges et comment gagner des points</small></span><span class="chev">›</span></a>
          ${x.sets.map(s => `<a class="lesson ${p.best[s.id] != null ? 'done' : ''}" href="#/prep/${x.id}/${s.id}"><span class="ln">${p.best[s.id] != null ? '✓' : s.icon}</span><span class="lt"><b>${esc(s.title)}</b><small>${s.items.length} questions corrigées${p.best[s.id] != null ? ` · meilleur score ${pct(p.best[s.id])}` : ''}</small></span><span class="chev">›</span></a>`).join('')}
          ${(x.writing || []).map(w => `<a class="lesson ${p.drafts[w.id] ? 'done' : ''}" href="#/prep/${x.id}/${w.id}"><span class="ln">✍️</span><span class="lt"><b>${esc(w.title)}</b><small>Sujet, plan, phrases utiles, brouillon sauvegardé${p.drafts[w.id] ? ` · ${words(p.drafts[w.id])} mots` : ''}</small></span><span class="chev">›</span></a>`).join('')}
          ${x.speaking ? `<a class="lesson" href="#/prep/${x.id}/speaking"><span class="ln">🎙</span><span class="lt"><b>Speaking Part 2</b><small>Carte sujet, 1 min de préparation, 2 min pour parler, enregistrement</small></span><span class="chev">›</span></a>` : ''}
        </div></section>`).join('')}
      <p class="small muted">Le vocabulaire et la grammaire de ces examens sont aussi dans le parcours (unités TOEIC et IELTS), avec des cours expliqués et des révisions espacées.</p>
    </div>`;
}

const words = t => (String(t).trim().match(/[A-Za-z’'-]+/g) || []).length;

export function viewPrepItem(exId, id) {
  stopTimer();
  if (cur() !== 'en') return go('#/course');
  const x = exams.find(e => e.id === exId); if (!x) return go('#/prep');
  const back = '#/prep';
  if (id === 'format' || id === 'tips') {
    const list = id === 'format' ? x.format : x.tips;
    main().innerHTML = `${header(`${x.name} : ${id === 'format' ? 'le format' : 'les stratégies'}`, back)}
      <div class="page" data-lang="en"><div class="card course">${list.map((t, i) => `<div class="c-step"><span class="c-num">${i + 1}</span><div>${t}</div></div>`).join('')}</div>
      <p class="small muted">${esc(disclaimer)}</p></div>`;
    return;
  }
  const set = x.sets.find(s => s.id === id);
  if (set) return viewSet(x, set, back);
  const w = (x.writing || []).find(s => s.id === id);
  if (w) return viewWriting(x, w, back);
  if (id === 'speaking' && x.speaking) return viewSpeaking(x, back);
  go(back);
}

function viewSet(x, set, back) {
  const best = P().best[set.id];
  main().innerHTML = `${header(set.title, back)}
    <div class="page" data-lang="en"><div class="card"><h3>${set.icon} ${esc(x.name)} · ${esc(set.title)}</h3><p>${esc(set.intro)}</p>
      <p class="muted small">${set.items.length} questions, chacune corrigée et expliquée.${best != null ? ` Meilleur score : <b>${pct(best)}</b>.` : ''}</p>
      <button class="btn primary big" id="go">Commencer</button></div></div>`;
  $('#go').onclick = () => {
    let last = '';
    const exercises = set.items.map(it => {
      const passage = it.passage && !it.passage.startsWith('(même') ? (last = it.passage) : it.passage ? last : '';
      return { k: 'mcq', lang: 'en', skill: set.skill, noRetry: true, prompt: { label: it.q, audio: it.say || null, canSlow: !!it.say, passage }, opts: (set.id === 'ielts-r1' ? (o => o) : shuffle)(it.opts.map((t, i) => ({ t, v: i }))), ans: it.a, explainHTML: it.why };
    });
    startSession({ kind: 'prep', lang: 'en', refId: set.id, title: `${x.name} · ${set.title}`, exercises, back: '#/prep/' + x.id + '/' + set.id, noSrs: true });
  };
}
// appelé à la fin d'une séance « prep »
export function onPrepDone(s, r) {
  const p = P(); p.best[s.refId] = Math.max(p.best[s.refId] || 0, r.acc);
  return `<div class="card"><h3>${r.acc >= 0.8 ? '🎉 Excellent' : r.acc >= 0.5 ? '👍 Bon entraînement' : '💪 À retravailler'}</h3><p class="small muted">Relis les explications des erreurs, puis refais l’entraînement dans quelques jours. Ce score est un repère d’entraînement, pas un score officiel.</p></div>`;
}

function viewWriting(x, w, back) {
  const p = P(), chk = p.checks[w.id] || [];
  main().innerHTML = `${header(w.title, back)}
    <div class="page" data-lang="en">
      <div class="card"><h3>📝 Sujet</h3><div class="run-passage" lang="en">${esc(w.prompt).replace(/\n/g, '<br>')}</div><p class="small muted">Temps conseillé : ${w.time} minutes · au moins ${w.min} mots.</p></div>
      <div class="card"><h3>🧭 Le plan</h3><ol>${w.plan.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
        <h4 class="c-sub">💬 Phrases utiles</h4><div class="c-fiches">${w.phrases.map(t => `<span class="chip" lang="en">${esc(t)}</span>`).join(' ')}</div></div>
      <div class="card"><h3>✍️ Ton brouillon</h3>
        <div class="row between"><button class="btn" id="tm">⏱ Lancer le chrono (${w.time} min)</button><span class="chip" id="wc">0 mot</span></div>
        <textarea id="draft" class="type-in" lang="en" rows="12" spellcheck="true" placeholder="Write your answer here…">${esc(p.drafts[w.id] || '')}</textarea>
        <p class="small muted">Sauvegardé automatiquement sur ton appareil.</p></div>
      <div class="card"><h3>✅ Relis-toi</h3>${w.check.map((t, i) => `<label class="check"><input type="checkbox" data-c="${i}" ${chk[i] ? 'checked' : ''}> ${esc(t)}</label>`).join('')}
        <p class="small muted">L’application ne note pas ton texte : aucune correction automatique fiable n’existe hors ligne. Pour un retour détaillé, tu peux le coller dans le partenaire de conversation IA (optionnel, nécessite ta propre clé) ou le faire relire par un professeur.</p></div>
    </div>`;
  const ta = $('#draft'), wc = $('#wc');
  const upd = () => { const n = words(ta.value); wc.textContent = `${n} mot${n > 1 ? 's' : ''}`; wc.classList.toggle('ok', n >= w.min); };
  upd();
  ta.oninput = () => { p.drafts[w.id] = ta.value; upd(); store.save(); };
  $$('[data-c]').forEach(b => b.onchange = () => { (p.checks[w.id] ||= [])[+b.dataset.c] = b.checked; store.save(); });
  $('#tm').onclick = () => countdown($('#tm'), w.time * 60, '⏱ Temps écoulé !');
}

function countdown(el, secs, endLabel, onEnd) {
  stopTimer();
  let t = secs;
  const show = () => { el.textContent = `⏱ ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  show();
  timer = setInterval(() => {
    if (!document.body.contains(el)) return stopTimer();
    t--; show();
    if (t <= 0) { stopTimer(); el.textContent = endLabel; if (navigator.vibrate) navigator.vibrate(200); onEnd && onEnd(); }
  }, 1000);
}

function viewSpeaking(x, back) {
  const cards = x.speaking;
  let i = Math.floor(Math.random() * cards.length);
  const draw = () => {
    stopTimer();
    const c = cards[i];
    main().innerHTML = `${header('Speaking Part 2', back)}
      <div class="page" data-lang="en">
        <div class="card"><p class="small muted">À l’examen, tu as <b>1 minute</b> pour préparer (tu peux prendre des notes), puis tu parles <b>1 à 2 minutes</b> sans être interrompue.</p></div>
        <div class="card cue"><h3 lang="en">${esc(c.title)}</h3><p class="small">You should say:</p><ul lang="en">${c.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
        <div class="row gap wrap center"><button class="btn primary" id="prep">⏱ 1 min de préparation</button><button class="btn" id="talk">🎙 2 min pour parler</button><button class="btn ghost" id="other">🔀 Autre sujet</button></div>
        <div class="card"><h4 class="c-sub">💬 Pour t’aider</h4><div class="c-fiches">${x.speakingPhrases.map(t => `<span class="chip" lang="en">${esc(t)}</span>`).join(' ')}</div></div>
        <div class="card"><h3>🎙 Enregistre-toi</h3><p class="small muted">Réécoute-toi : as-tu parlé assez longtemps ? Couvert les 4 points ? Hésité souvent ? L’enregistrement reste sur ton appareil.</p><div id="rec"></div></div>
      </div>`;
    $('#prep').onclick = () => countdown($('#prep'), 60, '✓ À toi de parler !');
    $('#talk').onclick = () => countdown($('#talk'), 120, '✓ Terminé');
    $('#other').onclick = () => { i = (i + 1) % cards.length; draw(); };
    mountRecorder($('#rec'), 'en', c.title);
  };
  draw();
}
