// Espaces immersifs : Drama & Anime Academy, Travel Simulator, Culture & History, Music Lab.
import { store } from './store.js';
import { DATA, META, vocab, tokens, surface, pron, sentenceHTML, segment, findByForm, segHTML, PRON_KIND, PRON_HINT, nativeKind, spaced, QUOTES } from './content.js';
import { exComprehend, exListenSentence, exOrder, exDictation, exCloze, exRecognize, exListen, exSpeakSentence, exTranslateSentence } from './exercises.js';
import { review, logSkill, logHistory } from './srs.js';
import { speak, recognitionAvailable, listen } from './speech.js';
import { esc, shuffle, pick, checkAnswer, uid } from './textutil.js';
import { $, $$, cur, go, toast, sheet, closeSheet, confirmBox, header, vocabCard, pct, addToReview } from './ui.js';
import { analyzeLyrics, kuromojiReady, textKey, tokId } from './lyrics.js';
import { DICT_INFO, loadDict, dictLoaded, dictWanted, lookupWord } from './dict.js';
import { startSession, sentRow } from './app.js';
import { themes, songs, albums, LANG_LABEL } from '../data/music.js';
import { hasKey, analyzeLine } from './ai.js';

const main = () => $('#main');

export function viewExplore() {
  const lang = cur();
  main().innerHTML = `${header('Explorer')}
    <div class="page" data-lang="${lang}">
      <a class="obsession" href="#/obsession"><span class="ob-ico">✨</span><span><b>Transforme mon obsession du moment en cours</b><small>Colle une expression entendue dans un drama, un anime ou une chanson.</small></span></a>
      <div class="explore big">
        <a href="#/scenes" class="ex-tile t1"><span>🎬</span><b>Drama & Anime Academy</b><small>Scènes originales à lire, écouter et jouer</small></a>
        <a href="#/music" class="ex-tile t2"><span>🎧</span><b>Music Lab</b><small>Tes chansons, leurs titres, leurs thèmes, tes paroles</small></a>
        <a href="#/travel" class="ex-tile t3"><span>✈️</span><b>Travel Simulator</b><small>Hôtel, restaurant, chemin, marché</small></a>
        <a href="#/culture" class="ex-tile t4"><span>🏯</span><b>Culture & History</b><small>Géographie, histoire, traditions${lang === 'ar' ? ', prophètes' : ''}</small></a>
        <a href="#/games" class="ex-tile t9"><span>🎮</span><b>Jeux</b><small>Contre-la-montre, pluie de mots, memory, bingo, boss</small></a>
        <a href="#/pron" class="ex-tile t8"><span>👄</span><b>Prononciation</b><small>Coupes de la bouche, enregistre-toi${lang === 'zh' ? ', courbe des tons' : ''}</small></a>
        <a href="#/chat" class="ex-tile t5"><span>💬</span><b>Conversation</b><small>Un interlocuteur qui te corrige (IA, facultatif)</small></a>
        <a href="#/dict" class="ex-tile t6"><span>📖</span><b>Dictionnaire</b><small>Recherche et favoris</small></a>
        <a href="#/library" class="ex-tile t7"><span>📚</span><b>Ma bibliothèque</b><small>Tes expressions et tes paroles</small></a>
      </div>
    </div>`;
}

// ---------- Drama & Anime Academy ----------
export function viewScenes() {
  const lang = cur(), L = store.lang(lang);
  const sc = DATA[lang].scenes;
  const genres = [...new Set(sc.flatMap(s => s.genre))];
  main().innerHTML = `${header('Drama & Anime Academy', '#/explore')}
    <div class="page" data-lang="${lang}">
      <p class="muted">Des scènes <b>originales</b> écrites pour apprendre, inspirées de vraies séries et animés. Les <b>répliques cultes</b> sont de courtes citations, toujours avec le nom de l\u2019œuvre.</p>
      ${quoteOfDay(lang)}
      <div class="chips-row">${['Tous', ...genres].map((g, i) => `<button class="chip ${i ? '' : 'on'}" data-g="${esc(g)}">${esc(g)}</button>`).join('')}</div>
      <div class="scene-list">${sc.map(s => `<a class="scene-card" data-genres="${esc(s.genre.join('|'))}" href="#/scene/${s.id}">
        <div class="sc-title" lang="${lang}">${esc(s.title)}</div><b>${esc(s.fr)}</b>
        <div class="row gap wrap">${s.genre.map(g => `<span class="chip">${esc(g)}</span>`).join('')}<span class="chip">${esc(s.level)}</span>${QUOTES[lang]?.some(q => q.scene === s.id) ? '<span class="chip">💬 réplique</span>' : ''}${L.scenes[s.id]?.done ? `<span class="chip ok">✓ ${pct(L.scenes[s.id].best)}</span>` : ''}</div>
        <small class="muted">${esc(s.inspired)}</small></a>`).join('')}</div>
    </div>`;
  $$('[data-g]').forEach(b => b.onclick = () => {
    $$('[data-g]').forEach(x => x.classList.toggle('on', x === b));
    $$('.scene-card').forEach(c => c.style.display = b.dataset.g === 'Tous' || c.dataset.genres.split('|').includes(b.dataset.g) ? '' : 'none');
  });
}

function quoteCard(lang, q, title) {
  return `<div class="card quote-card"><div class="qc-h">${title}</div><div class="qc-t" lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}>${esc(q.t)}</div><div class="qc-r">${esc(q.r)}</div><div class="qc-fr">« ${esc(q.fr)} »</div>
    <div class="row gap wrap qc-src"><span class="muted small">${q.kind === 'inspi' ? 'Dans l\u2019esprit de' : '—'} <i>${esc(q.src)}</i>${q.who && q.who !== q.src ? ` · ${esc(q.who)}` : ''}${q.by === 'toi' ? ' · ✍️ ajoutée par toi' : ''}</span><button class="play mini" data-say="${esc(q.t)}" data-lang="${lang}">▶︎</button></div></div>`;
}
// Une réplique différente chaque jour.
function quoteOfDay(lang) {
  const list = QUOTES[lang] || [];
  if (!list.length) return '';
  const d = new Date(); let h = 0;
  for (const ch of `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}-${lang}`) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const q = list[h % list.length];
  const title = x => x.kind === 'expr' ? '🗣️ Expression' : x.kind === 'inspi' ? '🌸 Dans l\u2019esprit de la série' : '💬 Réplique culte';
  return quoteCard(lang, q, q.kind === 'expr' ? '🗣️ Expression du jour' : q.kind === 'inspi' ? '🌸 Phrase du jour' : '💬 Réplique du jour')
    + (list.length > 1 ? `<details class="cult-cat all-quotes"><summary><span>Toutes les répliques</span><span class="muted">${list.length}</span></summary>${list.map(x => quoteCard(lang, x, title(x))).join('')}</details>` : '');
}

export function viewScene(id, tab = 'read') {
  const lang = id.slice(0, 2);
  if (lang !== cur()) { store.state.settings.lang = lang; store.save(); }
  const s = DATA[lang].scenes.find(x => x.id === id);
  if (!s) return go('#/scenes');
  const cast = Object.fromEntries(s.cast.map(c => [c.id, c]));
  const st = store.state.settings;
  const ids = [...new Set(s.lines.flatMap(l => tokens(lang, l.t).filter(t => t.id).map(t => t.id)))];
  const tabs = [['read', 'Lire & écouter'], ['vocab', 'Vocabulaire'], ['ex', 'Exercices'], ['play', 'Jouer la scène']];
  let body = '';
  if (tab === 'read') {
    body = `<div class="row gap wrap toggles">
        <label class="tg"><input type="checkbox" id="tg-r" ${st.showReading ? 'checked' : ''}> Prononciation</label>
        <label class="tg"><input type="checkbox" id="tg-t" ${st.showTrans ? 'checked' : ''}> Traduction</label>
        <button class="btn small" id="play-all">▶︎ Écouter toute la scène</button></div>
      <div class="dialogue ${st.showReading ? '' : 'hide-r'} ${st.showTrans ? '' : 'hide-t'}">${s.lines.map((l, i) => `<div class="line ${s.cast[0].id === l.who ? 'left' : 'right'}" data-i="${i}">
        <div class="who">${esc(cast[l.who].name)}</div>
        <div class="bubble"><div class="b-main">${sentenceHTML(lang, l.t)}</div><div class="b-r">${esc(pron(lang, l.t))}</div><div class="b-t">${esc(l.fr)}</div>
        <div class="b-audio"><button class="play mini" data-say="${esc(surface(lang, l.t))}" data-lang="${lang}">▶︎</button><button class="play mini slow" data-say-slow="${esc(surface(lang, l.t))}" data-lang="${lang}">🐢</button><button class="mini-btn reveal" data-i="${i}">FR</button></div></div></div>`).join('')}</div>
      <p class="muted small">Touche chaque mot pour sa définition, sa catégorie grammaticale et sa prononciation.</p>
      ${(QUOTES[lang] || []).filter(q => q.scene === s.id).map(q => quoteCard(lang, q, q.kind === 'expr' ? '🗣️ Expression à retenir' : q.kind === 'inspi' ? '🌸 Dans l\u2019esprit de la série' : '💬 Réplique culte')).join('')}
      <div class="card"><h3>Compréhension</h3>${s.questions.map((q, qi) => `<div class="q" data-q="${qi}"><p><b>${esc(q.q)}</b></p><div class="opts small">${q.opts.map((o, oi) => `<button class="opt" data-o="${oi}">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div>`;
  } else if (tab === 'vocab') {
    body = `<div class="vgrid">${ids.map(i => vocabCard(lang, i)).join('')}</div><button class="btn" id="add-all">＋ Ajouter tout le vocabulaire à mes révisions</button>`;
  } else if (tab === 'ex') {
    body = `<div class="card"><p>Une séance construite à partir de la scène : vocabulaire, reconstitution de phrases, compréhension orale, dictée.</p><button class="btn primary big" id="start-ex">Commencer</button></div>`;
  } else {
    body = `<div class="card"><h3>Choisis ton rôle</h3><p class="muted">Tu donnes les répliques de ton personnage ; l\u2019autre te répond à voix haute. Niveau 1 : choix multiples · Niveau 2 : écrire toi-même${recognitionAvailable() ? ' · Niveau 3 : parler' : ''}.</p>
      <div class="row gap wrap">${s.cast.map(c => `<button class="btn" data-role="${c.id}">${esc(c.name)} <small>(${esc(c.role)})</small></button>`).join('')}</div>
      <div class="row gap wrap mt"><label class="tg"><input type="radio" name="lvl" value="1" checked> Choix</label><label class="tg"><input type="radio" name="lvl" value="2"> Écrire</label>${recognitionAvailable() ? '<label class="tg"><input type="radio" name="lvl" value="3"> Parler</label>' : ''}</div></div>
      <div id="play-area"></div>`;
  }
  main().innerHTML = `${header(s.fr, '#/scenes')}
    <div class="page" data-lang="${lang}">
      <div class="scene-head"><div class="sc-title" lang="${lang}">${esc(s.title)}</div><div class="row gap wrap">${s.genre.map(g => `<span class="chip">${esc(g)}</span>`).join('')}</div>
      <p class="muted small">${s.cast.map(c => `<b>${esc(c.name)}</b> — ${esc(c.role)}`).join(' · ')}</p></div>
      <nav class="seg">${tabs.map(([k, n]) => `<a href="#/scene/${id}/${k}" class="${k === tab ? 'on' : ''}">${n}</a>`).join('')}</nav>
      ${body}
    </div>`;
  if (tab === 'read') {
    $('#tg-r').onchange = e => { st.showReading = e.target.checked; store.save(); $('.dialogue').classList.toggle('hide-r', !e.target.checked); };
    $('#tg-t').onchange = e => { st.showTrans = e.target.checked; store.save(); $('.dialogue').classList.toggle('hide-t', !e.target.checked); };
    $$('.reveal').forEach(b => b.onclick = () => b.closest('.line').classList.toggle('show-t'));
    $('#play-all').onclick = () => {
      let i = 0;
      const next = () => {
        $$('.line').forEach(x => x.classList.remove('speaking'));
        if (i >= s.lines.length) return;
        const el = $(`.line[data-i="${i}"]`); el.classList.add('speaking'); el.scrollIntoView({ block: 'center', behavior: 'smooth' });
        speak(surface(lang, s.lines[i].t), lang, { onend: () => setTimeout(next, 500) }); i++;
      };
      next();
    };
    $$('.q').forEach(q => q.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (q.dataset.done) return; q.dataset.done = 1;
      const qq = s.questions[+q.dataset.q], ok = +b.dataset.o === qq.a;
      b.classList.add(ok ? 'right' : 'wrong'); if (!ok) q.querySelectorAll('.opt')[qq.a].classList.add('right');
      logSkill(lang, 'reading', ok);
    }));
  }
  if (tab === 'vocab') $('#add-all').onclick = () => { let n = 0; ids.forEach(i => { if (!store.lang(lang).srs[i]) { review(lang, i, 'rec', 1); n++; } }); toast(`${n} mot(s) ajoutés à tes révisions`); };
  if (tab === 'ex') $('#start-ex').onclick = () => {
    const sents = s.lines.map(l => ({ t: l.t, fr: l.fr }));
    const ex = [];
    pick(ids.filter(i => !['particule', 'copule'].includes(vocab(lang, i).pos)), 5).forEach(i => ex.push(exRecognize(lang, i, ids)));
    sents.forEach((x, i) => { const f = [exOrder, exListenSentence, exCloze, exComprehend][i % 4]; const e = f(lang, x, sents); if (e) ex.push(e); });
    ex.push(exDictation(lang, pick(sents, 1)[0]));
    s.questions.forEach(q => ex.push({ k: 'mcq', lang, skill: 'reading', prompt: { label: q.q }, opts: shuffle(q.opts.map((t, i) => ({ t, v: i }))), ans: q.a }));
    startSession({ kind: 'scene', lang, refId: id, title: s.fr, exercises: ex, back: `#/scene/${id}` });
  };
  if (tab === 'play') $$('[data-role]').forEach(b => b.onclick = () => rolePlay(lang, s, b.dataset.role, +document.querySelector('input[name=lvl]:checked').value));
}

function rolePlay(lang, s, role, level) {
  const area = $('#play-area');
  const cast = Object.fromEntries(s.cast.map(c => [c.id, c]));
  let i = 0, score = 0, mine = 0;
  const others = s.lines.map(l => l.t);
  const step = () => {
    if (i >= s.lines.length) {
      area.insertAdjacentHTML('beforeend', `<div class="card ok-card"><h3>Scène terminée !</h3><p>${score}/${mine} répliques réussies.</p><button class="btn" id="again">Rejouer</button></div>`);
      logHistory(lang, { type: 'roleplay', title: s.fr, n: mine, ok: score });
      $('#again').onclick = () => rolePlay(lang, s, role, level);
      return;
    }
    const l = s.lines[i];
    if (l.who !== role) {
      area.insertAdjacentHTML('beforeend', `<div class="line left"><div class="who">${esc(cast[l.who].name)}</div><div class="bubble"><div class="b-main">${sentenceHTML(lang, l.t)}</div><div class="b-t show">${esc(l.fr)}</div></div></div>`);
      speak(surface(lang, l.t), lang, { onend: () => setTimeout(() => { i++; step(); }, 300) });
      area.lastElementChild.scrollIntoView({ block: 'end', behavior: 'smooth' });
      return;
    }
    mine++;
    const box = document.createElement('div');
    box.className = 'card turn';
    const opts = shuffle([l.t, ...pick(others.filter(o => o !== l.t), 2)]);
    box.innerHTML = `<p class="muted small">À toi (${esc(cast[role].name)}) : dis en ${META[lang].name.toLowerCase()} :</p><p class="fr-big">« ${esc(l.fr)} »</p>
      ${level === 1 ? `<div class="opts">${opts.map((o, k) => `<button class="opt native" lang="${lang}" data-k="${k}">${esc(surface(lang, o))}</button>`).join('')}</div>`
      : level === 2 ? `<form class="type-form"><input class="type-in" data-kb="${lang}" autocapitalize="off" autocorrect="off" placeholder="${PRON_HINT[lang]}"><button class="btn primary">Valider</button></form>`
      : `<button class="btn primary mic">🎙 Parler</button><p class="speak-res muted"></p>`}`;
    area.appendChild(box);
    box.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const finish = (ok, said) => {
      if (ok) score++;
      logSkill(lang, level === 3 ? 'speaking' : 'writing', ok);
      box.innerHTML = `<div class="line right"><div class="who">${esc(cast[role].name)} (toi)</div><div class="bubble ${ok ? 'ok' : 'bad'}"><div class="b-main">${sentenceHTML(lang, l.t)}</div><div class="b-r">${esc(pron(lang, l.t))}</div>${!ok && said ? `<div class="b-t show">Ta réponse : ${esc(said)}</div>` : ''}</div></div>`;
      speak(surface(lang, l.t), lang, { onend: () => setTimeout(() => { i++; step(); }, 300) });
    };
    if (level === 1) box.querySelectorAll('.opt').forEach(b => b.onclick = () => { const ok = opts[+b.dataset.k] === l.t; finish(ok, ok ? '' : surface(lang, opts[+b.dataset.k])); });
    if (level === 2) box.querySelector('form').onsubmit = ev => {
      ev.preventDefault(); const v = box.querySelector('input').value;
      const acc = [{ v: surface(lang, l.t), kind: nativeKind(lang) }, { v: pron(lang, l.t), kind: PRON_KIND[lang] }];
      finish(checkAnswer(v, acc).score >= 0.8, v);
    };
    if (level === 3) box.querySelector('.mic').onclick = async () => {
      const res = box.querySelector('.speak-res'); res.textContent = 'J\u2019écoute…';
      try { const alts = await listen(lang); const r = checkAnswer(alts[0], [{ v: surface(lang, l.t), kind: nativeKind(lang) }]); finish(r.score >= 0.65, alts[0]); }
      catch (e) { res.textContent = e.message; }
    };
  };
  area.innerHTML = '';
  step();
}

// ---------- Travel Simulator ----------
export function viewTravelList() {
  const lang = cur(), L = store.lang(lang);
  main().innerHTML = `${header('Travel Simulator', '#/explore')}
    <div class="page" data-lang="${lang}">
      <p class="muted">Entraîne-toi aux situations concrètes du voyage. Trois niveaux : <b>1</b> choix avec traduction · <b>2</b> choix sans traduction · <b>3</b> réponse libre corrigée.</p>
      <div class="scene-list">${DATA[lang].travel.map(t => `<a class="scene-card" href="#/travel/${t.id}"><div class="sc-ico">${t.icon}</div><b>${esc(t.title)}</b><small class="muted">${esc(t.place)} · ${t.nodes.length} échanges</small>${L.travel[t.id] ? `<span class="chip ok">Meilleur : ${pct(L.travel[t.id].best)} (niv. ${L.travel[t.id].lvl})</span>` : ''}</a>`).join('')}</div>
      <div class="card hint"><b>Conversation libre</b><p class="muted small">Pour improviser librement dans n\u2019importe quelle situation (aéroport, taxi, rencontre…), utilise la Conversation avec l\u2019IA.</p><a class="btn" href="#/chat">💬 Ouvrir la conversation</a></div>
    </div>`;
}

export function viewTravel(id) {
  const lang = id.slice(0, 2);
  const t = DATA[lang].travel.find(x => x.id === id);
  if (!t) return go('#/travel');
  main().innerHTML = `${header(t.title, '#/travel')}
    <div class="page" data-lang="${lang}">
      <div class="card"><div class="sc-ico">${t.icon}</div><p><b>${esc(t.place)}</b></p><p class="muted">Choisis ton niveau :</p>
      <div class="modes">${[[1, 'Découverte', 'Choix multiples avec traduction'], [2, 'Intermédiaire', 'Choix multiples sans traduction'], [3, 'Réponse libre', 'Tu écris ta réplique, elle est corrigée']].map(([n, a, b]) => `<button class="mode" data-l="${n}"><span>${'●'.repeat(n)}</span><b>${a}</b><small>${b}</small></button>`).join('')}</div></div>
      <div id="sim"></div>
    </div>`;
  $$('[data-l]').forEach(b => b.onclick = () => runTravel(lang, t, +b.dataset.l));
}

function runTravel(lang, t, level) {
  const sim = $('#sim'); let i = 0, ok = 0;
  sim.innerHTML = '';
  document.querySelector('.page .card').style.display = 'none';
  const step = () => {
    if (i >= t.nodes.length) {
      const acc = ok / t.nodes.length;
      const L = store.lang(lang);
      if (!L.travel[t.id] || acc >= (L.travel[t.id].best || 0)) L.travel[t.id] = { best: acc, lvl: level, at: Date.now() };
      logHistory(lang, { type: 'travel', title: t.title, n: t.nodes.length, ok });
      store.save();
      sim.insertAdjacentHTML('beforeend', `<div class="card ok-card"><h3>Situation terminée</h3><p>${ok}/${t.nodes.length} réponses adaptées.</p><div class="row gap"><button class="btn" id="again">Recommencer</button>${level < 3 ? `<button class="btn primary" id="up">Niveau ${level + 1}</button>` : ''}</div></div>`);
      $('#again').onclick = () => runTravel(lang, t, level);
      const up = $('#up'); if (up) up.onclick = () => runTravel(lang, t, level + 1);
      return;
    }
    const n = t.nodes[i];
    sim.insertAdjacentHTML('beforeend', `<div class="line left"><div class="who">${level === 1 ? 'Interlocuteur' : '🗣'}</div><div class="bubble"><div class="b-main">${sentenceHTML(lang, n.npc.t)}</div><div class="b-r show">${esc(pron(lang, n.npc.t))}</div>${level === 1 ? `<div class="b-t show">${esc(n.npc.fr)}</div>` : `<button class="mini-btn" onclick="this.nextElementSibling.classList.toggle('show')">FR</button><div class="b-t">${esc(n.npc.fr)}</div>`}<div class="b-audio"><button class="play mini" data-say="${esc(surface(lang, n.npc.t))}" data-lang="${lang}">▶︎</button><button class="play mini slow" data-say-slow="${esc(surface(lang, n.npc.t))}" data-lang="${lang}">🐢</button></div></div></div>`);
    speak(surface(lang, n.npc.t), lang);
    const box = document.createElement('div'); box.className = 'card turn';
    const opts = shuffle(n.opts);
    if (level < 3) {
      box.innerHTML = `<p class="muted small">Ta réponse :</p><div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}"><span lang="${lang}" class="native">${esc(surface(lang, o.t))}</span>${level === 1 ? `<small>${esc(o.fr)}</small>` : ''}</button>`).join('')}</div>`;
      box.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(opts[+b.dataset.k]));
    } else {
      box.innerHTML = `<p class="muted small">Écris ta réponse (${PRON_HINT[lang]}) :</p><form class="type-form"><textarea class="type-in" data-kb="${lang}" rows="2" autocapitalize="off" autocorrect="off"></textarea><div class="row gap"><button type="button" class="btn ghost" data-help>Un indice</button><button class="btn primary">Envoyer</button></div></form><p class="hint-txt muted small"></p>`;
      box.querySelector('[data-help]').onclick = () => { const good = n.opts.find(o => o.ok); box.querySelector('.hint-txt').textContent = 'Idée : ' + good.fr; };
      box.querySelector('form').onsubmit = ev => {
        ev.preventDefault();
        const v = box.querySelector('textarea').value;
        let best = null, bestScore = 0;
        for (const o of n.opts) {
          const r = checkAnswer(v, [{ v: surface(lang, o.t), kind: nativeKind(lang) }, { v: pron(lang, o.t), kind: PRON_KIND[lang] }]);
          if (r.score > bestScore) { bestScore = r.score; best = o; }
        }
        answer(best && bestScore >= 0.6 ? best : null, v, bestScore);
      };
    }
    sim.appendChild(box);
    box.scrollIntoView({ block: 'center', behavior: 'smooth' });
    function answer(o, typed, score) {
      const good = n.opts.filter(x => x.ok);
      const success = !!(o && o.ok);
      if (success) ok++;
      logSkill(lang, level === 3 ? 'writing' : 'reading', success);
      const model = good[0];
      let fb = '';
      if (level === 3) {
        if (success && score < 0.95) fb = `<p>Compris ! Version exacte : <b lang="${lang}">${esc(surface(lang, o.t))}</b> <small>${esc(pron(lang, o.t))}</small></p>`;
        else if (success) fb = '<p>Parfait !</p>';
        else if (o) fb = `<p>Ta phrase ressemble à : <b lang="${lang}">${esc(surface(lang, o.t))}</b> (« ${esc(o.fr)} »).</p><p>${esc(o.why || '')}</p><p>Réponse attendue : <b lang="${lang}">${esc(surface(lang, model.t))}</b> <small>${esc(pron(lang, model.t))}</small> — ${esc(model.fr)}</p>`;
        else fb = `<p>Je n\u2019ai pas reconnu ta phrase. Une réponse possible : <b lang="${lang}">${esc(surface(lang, model.t))}</b> <small>${esc(pron(lang, model.t))}</small> — ${esc(model.fr)}</p><p class="muted small">Correction hors ligne : ta réponse est comparée aux formulations prévues. Pour une correction de phrases totalement libres, utilise la Conversation avec IA.</p>`;
      } else {
        fb = success ? `<p>${o.why ? esc(o.why) : 'Très bien !'}</p>` : `<p>${esc(o.why || '')}</p><p>Mieux : <b lang="${lang}">${esc(surface(lang, model.t))}</b> — ${esc(model.fr)}</p>`;
      }
      box.innerHTML = `<div class="line right"><div class="who">Toi</div><div class="bubble ${success ? 'ok' : 'bad'}"><div class="b-main">${o ? sentenceHTML(lang, o.t) : esc(typed || '')}</div>${o ? `<div class="b-r show">${esc(pron(lang, o.t))}</div>` : ''}</div></div><div class="feedback ${success ? 'ok' : 'bad'}"><div>${fb}</div><button class="btn primary" data-next>Continuer</button></div>`;
      if (o) speak(surface(lang, (success ? o : model).t), lang);
      box.querySelector('[data-next]').onclick = () => { i++; step(); };
    }
  };
  step();
}

// ---------- Culture & History ----------
export function viewCultureList() {
  const lang = cur(), L = store.lang(lang);
  const arts = DATA[lang].culture;
  const cats = [...new Set(arts.map(a => a.cat))];
  const tip = dailyTip(lang, arts);
  const card = a => `<a class="scene-card" href="#/culture/${a.id}"><div class="sc-ico">${a.icon}</div><b>${esc(a.title)}</b>${L.culture[a.id]?.done ? `<span class="chip ok">✓ quiz ${pct(L.culture[a.id].best)}</span>` : ''}</a>`;
  main().innerHTML = `${header('Culture & History', '#/explore')}
    <div class="page" data-lang="${lang}">
      ${tip ? `<a class="card tip-card" href="#/culture/${tip.a.id}"><div class="tip-h">💡 Le savais-tu ?</div><p>${esc(tip.text)}</p><span class="muted">${tip.a.icon} ${esc(tip.a.title)} ›</span></a>` : ''}
      ${cats.map((c, i) => { const list = arts.filter(a => a.cat === c); const seen = list.filter(a => L.culture[a.id]?.done).length;
        return `<details class="cult-cat"${i === 0 ? ' open' : ''}><summary><span>${esc(c)}</span><span class="muted">${seen ? `${seen}/` : ''}${list.length} fiche${list.length > 1 ? 's' : ''}</span></summary><div class="scene-list">${list.map(card).join('')}</div></details>`; }).join('')}
    </div>`;
}
// Une anecdote différente chaque jour (tirée d'un paragraphe d'une fiche), pour ne pas toujours voir la même chose.
function dailyTip(lang, arts) {
  const pool = [];
  for (const a of arts) if (!/^(Prophètes|Islam)/.test(a.cat)) a.body.forEach(p => { const t = p.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); if (t.length > 60) pool.push({ a, text: t }); });
  if (!pool.length) return null;
  const d = new Date(), key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}-${lang}`;
  let h = 0; for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const t = pool[h % pool.length];
  const short = t.text.length > 240 ? t.text.slice(0, t.text.lastIndexOf(' ', 237)) + '…' : t.text;
  return { a: t.a, text: short };
}
export function viewCulture(id) {
  const lang = id.slice(0, 2);
  const a = DATA[lang].culture.find(x => x.id === id);
  if (!a) return go('#/culture');
  main().innerHTML = `${header(a.title, '#/culture')}
    <div class="page article" data-lang="${lang}">
      <div class="sc-ico big">${a.icon}</div><span class="chip">${esc(a.cat)}</span>
      ${a.body.map(p => `<p>${p}</p>`).join('')}
      ${a.reading.length ? `<div class="card"><h3>Lire dans la langue</h3>${a.reading.map(s => sentRow(lang, s)).join('')}</div>` : ''}
      ${a.vocab.length ? `<div class="card"><h3>Vocabulaire</h3><div class="vgrid">${a.vocab.map(i => vocabCard(lang, i)).join('')}</div></div>` : ''}
      ${a.quiz.length ? `<button class="btn primary big" id="quiz">Quiz (${a.quiz.length + a.reading.length} questions)</button>` : ''}
    </div>`;
  const q = $('#quiz');
  if (q) q.onclick = () => {
    const ex = a.quiz.map(x => ({ k: 'mcq', lang, skill: 'reading', prompt: { label: x.q }, opts: shuffle(x.opts.map((t, i) => ({ t, v: i }))), ans: x.a }));
    a.reading.forEach(s => ex.push(exListenSentence(lang, s, [...a.reading, ...DATA[lang].units.flatMap(u => u.lessons.flatMap(l => l.sentences || []))])));
    startSession({ kind: 'culture', lang, refId: id, title: a.title, exercises: ex, back: '#/culture/' + id });
  };
}

// ---------- Music Lab ----------
const LYR_LANGS = ['ja', 'zh', 'ko', 'ar', 'en'];
const SEARCH_WORD = { ja: '歌詞', zh: '歌词', ko: '가사', ar: 'كلمات' };
const ABOVE = { ja: 'Furigana', zh: 'Pinyin au-dessus', ko: '', ar: '' };
const LINE = { ja: 'Rōmaji', zh: 'Pinyin', ko: 'Romanisation', ar: 'Translittération' };
const WHAT = {
  ja: 'les kanji avec leur lecture en <b>furigana</b>, une ligne en <b>rōmaji</b>, chaque mot découpé (verbes conjugués regroupés, avec leur forme de dictionnaire)',
  zh: 'les caractères découpés en <b>mots</b>, avec le <b>pinyin</b> au-dessus et une ligne de pinyin complète',
  ko: 'le hangeul découpé en <b>mots et particules</b>, avec une ligne de <b>romanisation</b> qui applique les vraies règles de prononciation (liaisons, nasalisations…)',
  ar: 'chaque mot relié au dictionnaire, avec la translittération des mots connus ou vocalisés',
  en: 'chaque mot relié au vocabulaire du parcours, avec la traduction ligne par ligne si tu la colles'
};
function allLyrics() { return Object.entries(store.state.langs).flatMap(([l, x]) => (x.user.lyrics || []).map(y => ({ y, l }))); }
function myCats(mine) {
  const m = new Map();
  for (const o of [...mine].sort((a, b) => (a.y.title || '').localeCompare(b.y.title || ''))) { const c = (o.y.cat || '').trim() || 'Sans catégorie'; if (!m.has(c)) m.set(c, []); m.get(c).push(o); }
  return [...m.entries()].sort((a, b) => a[0] === 'Sans catégorie' ? 1 : b[0] === 'Sans catégorie' ? -1 : a[0].localeCompare(b[0]));
}
function catOptions() { return [...new Set(allLyrics().map(o => (o.y.cat || '').trim()).filter(Boolean))].sort(); }
function songLyrics(songId) { return allLyrics().find(o => o.y.songId === songId); }
function lyrSettings() { return store.state.settings.lyr || (store.state.settings.lyr = { ruby: true, rom: true, fr: true }); }
// Lignes en alphabet latin collées avec les paroles : romanisation (ignorée, l'app la recalcule),
// traduction française (rattachée à la ligne au-dessus) ou paroles en anglais (gardées).
const ROMA = {
  ja: /^(?:(?:sh|ch|ts|[kgnhbpmr]y|[kgsztdnhbpmrfjvwy])?[aiueoāīūēōâîûêô]+|n(?![aiueo])|[kstpgdbmc](?=[kstpgdbcm]))+$/i,
  ko: /^(?:(?:kk|tt|pp|ss|jj|ch|[gndrmbsjkthp])?(?:yae|wae|yeo|ae|ya|eo|ye|wa|oe|yo|wo|we|wi|yu|eu|ui|[aeiou])(?:ng|[kntlmpgbdrsjh])?)+$/i
};
const FR_W = new Set('je tu il elle on nous vous ils elles le la les un une des de du et est que qui pas ne mon ma mes ton ta tes son sa ses notre votre leur dans pour avec sur sous au aux ce cette ces mais ou donc comme quand si plus tout toi moi même jamais toujours encore'.split(' '));
const EN_W = new Set('the you i me my your is are am and to of in it on for with be this that we they he she so all just love can will no oh yeah baby'.split(' '));
function latinKind(lang, t) {
  const low = t.toLowerCase().replace(/[’']/g, ' ');
  const words = low.split(/[^a-zà-ÿœæāīūēōǎǐǒǔǚǖǘǜáéíóúàèìòù0-9]+/).filter(Boolean);
  if (!words.length) return 'other';
  if (lang === 'zh' && /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(low) && !words.some(w => FR_W.has(w))) return 'rom';
  if (lang === 'ar' && /[ʿʾāīūḥṣḍṭẓ]|\b\w*[237]\w*\b/.test(low)) return 'rom';
  const frW = words.filter(w => FR_W.has(w)).length, acc = /[éèêàùçœâîôû]/.test(low), fr = frW + (acc ? 2 : 0);
  const en = words.filter(w => EN_W.has(w)).length;
  if (ROMA[lang] && !acc && frW < words.length / 2 && en < words.length / 2 && words.filter(w => ROMA[lang].test(w)).length >= Math.max(1, words.length * 0.75)) return 'rom';
  if (fr > en && fr >= 1) return 'fr';
  return 'other';
}
const MAX_LINES = 400;
function parseLyrics(text, frText, _unused, lang) {
  const out = [], info = { rom: 0, frInline: 0, cut: 0, frCount: 0, mismatch: false };
  const native = { ja: /[\u3040-\u30ff\u3400-\u9fff]/, zh: /[\u3400-\u9fff]/, ko: /[\uac00-\ud7af\u1100-\u11ff]/, ar: /[\u0600-\u06ff]/ }[lang];
  let gap = false;
  for (const raw of text.split('\n')) {
    const t = raw.trim();
    if (!t) { gap = out.length > 0; continue; }
    if (lang === 'en') { const prev = out[out.length - 1]; if (prev && !prev.fr && latinKind('en', t) === 'fr') { prev.fr = t; info.frInline++; continue; } }
    if (native && !native.test(t) && t !== '—') {
      const k = latinKind(lang, t);
      if (k === 'rom') { info.rom++; continue; }
      const prev = out[out.length - 1];
      if (k === 'fr' && prev && !prev.fr && !prev.latin) { prev.fr = t; info.frInline++; continue; }
      out.push({ t, latin: true, ...(gap ? { gap: true } : {}) }); gap = false; continue;
    }
    out.push(gap ? { t, gap: true } : { t }); gap = false;
  }
  // Traduction collée à part : rangée strophe par strophe si possible, pour qu'une ligne en trop ne décale pas toute la suite.
  if ((frText || '').trim()) {
    const frStanzas = frText.split(/\n\s*\n/).map(b => b.split('\n').map(x => x.trim()).filter(Boolean)).filter(b => b.length);
    const lyStanzas = [];
    out.forEach(x => { if (x.gap || !lyStanzas.length) lyStanzas.push([]); lyStanzas[lyStanzas.length - 1].push(x); });
    const flat = frStanzas.flat();
    info.frCount = flat.length;
    if (frStanzas.length > 1 && frStanzas.length === lyStanzas.length) {
      lyStanzas.forEach((st, i) => { st.forEach((x, j) => { if (frStanzas[i][j] && !x.fr) x.fr = frStanzas[i][j]; }); if (st.length !== frStanzas[i].length) info.mismatch = true; });
    } else {
      out.forEach((x, i) => { if (flat[i] && !x.fr) x.fr = flat[i]; });
      if (flat.length !== out.length) info.mismatch = true;
    }
  }
  out.forEach(x => { delete x.latin; });
  if (out.length > MAX_LINES) info.cut = out.length - MAX_LINES;
  const res = out.slice(0, MAX_LINES);
  res.info = info;
  return res;
}
function lyricsReport(lines) {
  const i = lines.info || {}, msg = [`${lines.length} lignes`];
  if (i.rom) msg.push(`${i.rom} ligne(s) de romanisation ignorée(s) (l\u2019app la recalcule)`);
  if (i.frInline) msg.push(`${i.frInline} traduction(s) rattachée(s) à leur ligne`);
  if (i.cut) msg.push(`⚠️ ${i.cut} ligne(s) au-delà de ${MAX_LINES} non gardées`);
  if (i.mismatch) msg.push(`⚠️ ${i.frCount} lignes de traduction pour ${lines.length} lignes de paroles : vérifie l\u2019alignement (✏️ sur une ligne pour corriger)`);
  toast(msg.join(' · '), i.mismatch || i.cut ? 7000 : 3500);
}
function lyricsForm(lang, prefill = {}) {
  const ph = { ja: '例：夜空を見上げて…', zh: '例如：我还是想你…', ko: '예: 너를 기다리는 밤…', ar: 'مثال: …', en: 'e.g. I was waiting in the rain…' }[lang] || '';
  return `<form id="lyr-f" class="form">
    <label>Paroles (une ligne par vers)${prefill.optional ? ' <span class="muted small">— facultatif</span>' : ''}<textarea name="lines" rows="9" ${prefill.optional ? '' : 'required'} lang="${lang}" data-kb="${lang}" placeholder="${ph}">${esc(prefill.lines || '')}</textarea></label>
    <p class="muted small">Tu peux coller les paroles telles quelles, même avec la romanisation ou la traduction sous chaque ligne : la romanisation est ignorée (l\u2019app la recalcule), la traduction française est rattachée à sa ligne, les vers en anglais sont gardés.</p>
    <details ${prefill.fr ? 'open' : ''}><summary class="small">Ou coller la traduction française à part (facultatif)</summary><label class="small">Une ligne par vers ; garde les lignes vides entre les couplets, l\u2019app aligne couplet par couplet<textarea name="fr" rows="6">${esc(prefill.fr || '')}</textarea></label></details>
    <button class="btn primary big">${prefill.optional ? 'Ajouter la musique' : prefill.lines ? 'Enregistrer' : 'Décortiquer les paroles'}</button>
  </form>`;
}

function songRow(s, withLyr, label) {
  return `<a class="li" href="#/song/${s.id}"><span class="lang-badge l-${s.lang}">${LANG_LABEL[s.lang].slice(0, 2).toUpperCase()}</span><span><b>${label ? `<span class="muted">${esc(label)} · </span>` : ''}${esc(s.title)}</b><small>${esc(s.artist || '')}${withLyr.has(s.id) ? `${s.artist ? ' · ' : ''}📝 paroles décortiquées` : ''}</small></span><span class="chev">›</span></a>`;
}
function albumRow(a, withLyr) {
  const tr = songs.filter(s => s.album === a.id), n = tr.filter(s => withLyr.has(s.id)).length;
  return `<a class="li" href="#/album/${a.id}"><span class="sc-ico">📁</span><span><b>${esc(a.title)}</b><small>${tr.length} chansons${n ? ` · 📝 ${n} décortiquée(s)` : ''}</small></span><span class="chev">›</span></a>`;
}
export function viewAlbum(id) {
  const a = albums.find(x => x.id === id);
  if (!a) return go('#/music');
  const tr = songs.filter(s => s.album === id);
  const withLyr = new Set(allLyrics().map(o => o.y.songId).filter(Boolean));
  const secs = [...new Set(tr.map(s => s.sec || ''))];
  main().innerHTML = `${header(a.title, '#/music')}
    <div class="page">
      <div class="card"><div class="sc-ico big">${a.icon}</div><h2>${esc(a.title)}</h2><p class="small">${esc(a.desc)} ${tr.length} chansons : ouvre-en une pour coller ses paroles et les décortiquer.</p></div>
      ${secs.map(sec => `${sec ? `<h3 class="sec">${esc(sec)}</h3>` : ''}<div class="list">${tr.filter(s => (s.sec || '') === sec).map(s => songRow(s, withLyr, s.tag)).join('')}</div>`).join('')}
    </div>`;
}

export function viewMusic() {
  const lang = cur();
  const groups = [...new Set(songs.map(s => s.group))];
  const all = allLyrics(), mine = all.filter(o => !o.y.songId || !songs.some(s => s.id === o.y.songId)), withLyr = new Set(all.map(o => o.y.songId).filter(Boolean));
  main().innerHTML = `${header('Music Lab', '#/explore')}
    <div class="page" data-lang="${lang}">
      <div class="card"><h3>🎤 Comprendre vraiment tes chansons</h3><p class="small">Ouvre une chanson et colle ses paroles une fois : l\u2019app les affiche <b>en kanji avec furigana + rōmaji</b> (japonais), <b>en caractères + pinyin</b> (mandarin), <b>en hangeul + romanisation</b> (coréen), relie chaque mot au dictionnaire, garde tes traductions et crée des exercices. Tout se fait hors ligne et reste privé sur ton téléphone.</p>
      </div>
      <div class="card"><div class="row between"><h3>🎧 Mes musiques</h3><a class="btn primary small" href="#/lyrics/new">＋ Ajouter</a></div>
        <p class="small muted">Ajoute les titres que tu veux, range-les dans tes propres catégories. Les paroles sont facultatives : tu peux les coller plus tard.</p>
        ${mine.length ? myCats(mine).map(([c, list]) => `<details class="cult-cat" open><summary><span>${esc(c)}</span><span class="muted">${list.length}</span></summary><div class="list">${list.map(({ y, l }) => `<a class="li" href="#/lyrics/${y.id}"><span class="lang-badge l-${l}">${l.toUpperCase()}</span><span><b>${esc(y.title)}</b><small>${[y.artist, y.lines.length ? `📝 ${y.lines.length} lignes` : 'pas encore de paroles'].filter(Boolean).map(esc).join(' · ')}</small></span><span class="chev">›</span></a>`).join('')}</div></details>`).join('') : '<p class="muted small">Pas encore de musique à toi.</p>'}
      </div>
      <h3 class="sec">Thèmes musicaux</h3>
      <p class="muted small">Des phrases <b>originales</b> qui reprennent le vocabulaire et l\u2019émotion de tes chansons.</p>
      <div class="theme-row">${themes.map(t => `<a class="theme" href="#/theme/${t.id}"><span>${t.icon}</span><b>${esc(t.title)}</b></a>`).join('')}</div>
      ${groups.map(g => `<h3 class="sec">${esc(g)}</h3><div class="list">${albums.filter(a => songs.some(s => s.album === a.id && s.group === g)).map(a => albumRow(a, withLyr)).join('')}${songs.filter(s => s.group === g && !s.album).map(s => songRow(s, withLyr)).join('')}</div>`).join('')}
      <p class="muted small center">Aucune parole protégée n\u2019est intégrée à l\u2019application : ce sont celles que tu colles, gardées sur ton appareil.</p>
    </div>`;
}

export function viewSong(id) {
  const s = songs.find(x => x.id === id);
  if (!s) return go('#/music');
  const o = songLyrics(id);
  if (o) return lyricsPage(o.y, o.l, s);
  const canLyr = LYR_LANGS.includes(s.lang);
  const q = encodeURIComponent(`${s.title} ${s.artist && s.artist !== '—' && s.artist !== 'Divers' ? s.artist : s.album ? (albums.find(a => a.id === s.album) || {}).title || '' : ''} ${SEARCH_WORD[s.lang] || 'lyrics'}`);
  const alb = s.album && albums.find(a => a.id === s.album);
  main().innerHTML = `${header(s.artist || (alb ? alb.title : s.title), alb ? '#/album/' + alb.id : '#/music')}
    <div class="page" data-lang="${canLyr ? s.lang : cur()}">
      <div class="card"><span class="chip">${LANG_LABEL[s.lang]}</span><h2 class="song-t">${esc(s.title)}</h2><p class="muted">${[s.artist, alb ? `${s.tag ? s.tag + ' · ' : ''}${alb.title}` : ''].filter(Boolean).map(esc).join(' — ')}</p>${s.note ? `<p class="small">${esc(s.note)}</p>` : ''}
      ${s.lang === 'en' ? `<p class="small muted">Chantée surtout en anglais : travaille plutôt son thème ci-dessous.</p>` : ''}</div>
      ${s.title_t ? `<div class="card" data-lang="ja"><h3>Comprendre le titre</h3><div class="big-sent">${sentenceHTML('ja', s.title_t, { ruby: true })} <button class="play mini" data-say="${esc(surface('ja', s.title_t))}" data-lang="ja">▶︎</button></div><p class="s-pron">${esc(pron('ja', s.title_t))}</p><p><b>${esc(s.title_fr)}</b></p><p class="small">${esc(s.title_note)}</p></div>` : ''}
      ${canLyr ? `<div class="card"><h3>📝 Les paroles, décortiquées</h3>
        <p class="small">Les paroles complètes sont protégées par le droit d\u2019auteur : je ne peux pas les intégrer dans l\u2019app. <b>Colle-les ici une fois</b> (elles restent privées sur ton téléphone) et l\u2019app affiche aussitôt ${WHAT[s.lang]}. Tu peux toucher chaque mot pour sa fiche.</p>
        <p><a class="btn" href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener">🔎 Trouver les paroles ↗</a></p>
        ${lyricsForm(s.lang)}
        ${s.lang === 'ja' ? '<p class="muted small">La toute première analyse en japonais télécharge le dictionnaire (≈ 18 Mo, une seule fois — en Wi-Fi de préférence). Ensuite tout marche hors ligne.</p>' : ''}
      </div>` : ''}
      <div class="card"><h3>Thèmes liés</h3><div class="theme-row">${s.themes.map(tid => { const t = themes.find(x => x.id === tid); return `<a class="theme" href="#/theme/${t.id}"><span>${t.icon}</span><b>${esc(t.title)}</b></a>`; }).join('')}</div></div>
    </div>`;
  const f = $('#lyr-f');
  if (f) f.onsubmit = e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(f));
    const lines = parseLyrics(fd.lines, fd.fr, !!fd.drop, s.lang);
    if (!lines.length) return toast('Aucune ligne à analyser');
    store.lang(s.lang).user.lyrics.push({ id: 'ly_' + uid(), lang: s.lang, songId: s.id, title: s.title, artist: s.artist, at: Date.now(), lines: [...lines] });
    store.saveNow();
    lyricsReport(lines);
    viewSong(id);
  };
}

export function viewTheme(id) {
  const t = themes.find(x => x.id === id);
  if (!t) return go('#/music');
  const linked = songs.filter(s => s.themes.includes(id));
  const avail = ['ja', 'zh', 'ko'].filter(l => t[l]);
  const order = avail.includes(cur()) ? [cur(), ...avail.filter(l => l !== cur())] : avail;
  const block = l => `<div class="card" data-lang="${l}"><h3>${META[l].name}</h3>${t[l].map(s => sentRow(l, s)).join('')}<button class="btn primary" data-train="${l}">S\u2019entraîner en ${META[l].name.toLowerCase()}</button></div>`;
  main().innerHTML = `${header(t.title, '#/music')}
    <div class="page">
      <div class="card"><div class="sc-ico big">${t.icon}</div><p>${esc(t.desc)}</p><p class="muted small">Chansons liées : ${linked.map(s => `<a href="#/song/${s.id}">${esc(s.title)}</a>`).join(' · ')}</p></div>
      ${order.map(block).join('')}
    </div>`;
  $$('[data-train]').forEach(b => b.onclick = () => {
    const l = b.dataset.train, sents = t[l];
    const ex = [];
    sents.forEach((s, i) => { const f = [exListenSentence, exOrder, exCloze, exComprehend][i % 4]; const e = f(l, s, sents); if (e) ex.push(e); });
    sents.forEach(s => { const e = exOrder(l, s); if (e && Math.random() < 0.5) ex.push(e); });
    ex.push(exDictation(l, pick(sents, 1)[0]));
    if (recognitionAvailable()) ex.push(exSpeakSentence(l, pick(sents, 1)[0]));
    startSession({ kind: 'song', lang: l, refId: 'theme-' + id, title: t.title, exercises: ex, back: '#/theme/' + id });
  });
}

function parseQuery() { const q = location.hash.split('?')[1] || ''; return Object.fromEntries(new URLSearchParams(q)); }

export function viewLyricsNew() {
  const q = parseQuery();
  const lang = LYR_LANGS.includes(q.lang) ? q.lang : (LYR_LANGS.includes(cur()) ? cur() : 'ja');
  main().innerHTML = `${header('Ajouter des paroles', '#/music')}
    <div class="page">
      <div class="card form">
        <label>Langue<select id="lang">${LYR_LANGS.map(k => `<option value="${k}" ${k === lang ? 'selected' : ''}>${META[k].name}</option>`).join('')}</select></label>
        <label>Titre<input id="title" required value="${esc(q.title || '')}"></label>
        <label>Artiste<input id="artist" value="${esc(q.artist || '')}"></label>
        <label>Catégorie (libre : un drama, un anime, un groupe, une ambiance…)<input id="cat" list="cats" placeholder="ex. OST de dramas, BLACKPINK, Openings…" value="${esc(q.cat || '')}"><datalist id="cats">${catOptions().map(c => `<option value="${esc(c)}">`).join('')}</datalist></label>
      </div>
      <div class="card">${lyricsForm(lang, { optional: true })}<p class="muted small">🔒 Tes musiques et leurs paroles restent sur ton appareil et ne sont jamais publiées.</p></div>
    </div>`;
  $('#lyr-f').onsubmit = e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    const l = $('#lang').value, title = $('#title').value.trim();
    if (!title) { toast('Donne un titre à la chanson'); $('#title').focus(); return; }
    const lines = parseLyrics(fd.lines || '', fd.fr, !!fd.drop, l);
    const item = { id: 'ly_' + uid(), lang: l, title, artist: $('#artist').value.trim(), cat: $('#cat').value.trim(), at: Date.now(), lines: [...lines] };
    store.lang(l).user.lyrics.push(item);
    store.saveNow();
    if (lines.length) lyricsReport(lines); else toast('Musique ajoutée ✓ Tu pourras coller les paroles quand tu veux.');
    go('#/lyrics/' + item.id);
  };
}

function findLyrics(id) {
  for (const [l, L] of Object.entries(store.state.langs)) { const y = L.user.lyrics.find(x => x.id === id); if (y) return { y, l }; }
  return {};
}
export function viewLyrics(id) {
  const { y, l } = findLyrics(id);
  if (!y) return go('#/music');
  if (y.songId && songs.find(s => s.id === y.songId)) return go('#/song/' + y.songId);
  if (!y.lines.length) return emptySongPage(y, l);
  lyricsPage(y, l, null);
}
function songInfoForm(y, l) {
  return `<form id="info-f" class="form"><label>Titre<input name="title" required value="${esc(y.title)}"></label><label>Artiste<input name="artist" value="${esc(y.artist || '')}"></label>
    <label>Catégorie<input name="cat" list="cats2" value="${esc(y.cat || '')}"><datalist id="cats2">${catOptions().map(c => `<option value="${esc(c)}">`).join('')}</datalist></label>
    <label>Langue<select name="lang">${LYR_LANGS.map(k => `<option value="${k}" ${k === l ? 'selected' : ''}>${META[k].name}</option>`).join('')}</select></label>
    <button class="btn primary">Enregistrer</button></form>`;
}
function editSongInfo(y, l, after) {
  sheet(`<h3>Infos de la musique</h3>${songInfoForm(y, l)}`, { onMount: sh => { sh.querySelector('#info-f').onsubmit = e => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.target));
    y.title = f.title.trim() || y.title; y.artist = f.artist.trim(); y.cat = f.cat.trim();
    if (f.lang !== l) { const a = store.lang(l).user.lyrics; a.splice(a.indexOf(y), 1); y.lang = f.lang; y.ana = null; store.lang(f.lang).user.lyrics.push(y); }
    store.saveNow(); closeSheet(); after();
  }; } });
}
function emptySongPage(y, l) {
  main().innerHTML = `${header(y.title, '#/music')}
    <div class="page" data-lang="${l}">
      <div class="card"><span class="chip">${META[l].name}</span>${y.cat ? ` <span class="chip">${esc(y.cat)}</span>` : ''}<h2 class="song-t">${esc(y.title)}</h2><p class="muted">${esc(y.artist || '')}</p>
        <div class="row gap wrap mt"><button class="btn ghost" id="info">✏️ Infos</button><button class="btn ghost" id="del">🗑 Supprimer</button></div></div>
      <div class="card"><h3>Coller les paroles</h3>${lyricsForm(l)}<p class="muted small">🔒 Elles restent sur ton appareil.</p></div>
    </div>`;
  $('#info').onclick = () => editSongInfo(y, l, () => viewLyrics(y.id));
  $('#del').onclick = async () => { if (await confirmBox('Supprimer cette musique de ton appareil ?', 'Supprimer')) { const a = store.lang(l).user.lyrics; a.splice(a.indexOf(y), 1); store.saveNow(); go('#/music'); } };
  $('#lyr-f').onsubmit = e => {
    e.preventDefault(); const fd = Object.fromEntries(new FormData(e.target));
    const lines = parseLyrics(fd.lines, fd.fr, false, l);
    if (!lines.length) return toast('Aucune ligne à analyser');
    y.lines = [...lines]; y.ana = null; store.saveNow(); lyricsReport(lines); lyricsPage(y, l, null);
  };
}

function lyTokHTML(lang, t) {
  if (t.punct) return `<span class="punct">${esc(t.s)}</span>`;
  const id = tokId(lang, t);
  let inner = esc(t.s);
  if (t.ruby) inner = t.ruby.map(q => q.r ? `<ruby>${esc(q.s)}<rt>${esc(q.r)}</rt></ruby>` : esc(q.s)).join('');
  else if (lang === 'zh' && t.rom) inner = `<ruby>${esc(t.s)}<rt>${esc(t.rom)}</rt></ruby>`;
  return `<span class="tok ${id ? 'has' : ''}" data-tok="${esc(t.s)}" data-id="${esc(id || '')}" data-rom="${esc(t.rom || '')}" data-kana="${esc(t.h || '')}" data-base="${esc(t.base || '')}">${inner}</span>`;
}
const LAT_END = /[A-Za-z0-9À-ÿ'’!?,.]$/, LAT_START = /^[A-Za-z0-9À-ÿ]/;
function lyLineHTML(lang, toks) {
  return `<span class="sent ${lang === 'ar' ? 'rtl' : ''}" lang="${lang}">${toks.map((t, i) => ((lang === 'ko' && i && !t.j) || ((lang === 'ar' || lang === 'en') && i && !(lang === 'en' && t.punct)) || ((lang === 'ja' || lang === 'zh') && i && LAT_START.test(t.s) && LAT_END.test(toks[i - 1].s)) ? ' ' : '') + lyTokHTML(lang, t)).join('')}</span>`;
}
// Mots de la chanson : un par forme de dictionnaire (en coréen, sans les particules collées).
function songWords(lang, ana) {
  const seen = new Map();
  for (const a of ana.lines) for (const t of a.toks) {
    if (t.punct || (lang === 'ko' && t.j) || !/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af\u0600-\u06ff]/.test(t.s)) continue;
    if (lang === 'ja' && ['助詞', '助動詞', '記号'].includes(t.pos)) continue;
    const id = tokId(lang, t), key = id || t.base || t.s;
    if (!seen.has(key)) seen.set(key, { t, id, n: 0 });
    seen.get(key).n++;
  }
  return [...seen.values()];
}
function wordRow(lang, { t, id, n, de }) {
  const v = id && vocab(lang, id);
  const head = v ? v.w : de ? (de.disp || de.w) : (t.base || t.s);
  const r = (head !== t.s ? `${t.s} : ` : '') + [t.h && t.h !== t.s ? t.h : '', t.rom].filter(Boolean).join(' · ');
  const mean = v ? esc(v.fr) : de ? (de.fr ? esc(de.fr) : `<span class="chip">EN</span> ${esc(de.en)}`) : '<i>sens à noter</i>';
  return `<button class="wrow tok ${id ? 'has' : de ? 'dict' : ''}" lang="${lang}" data-tok="${esc(t.s)}" data-id="${esc(id || '')}" data-rom="${esc(t.rom || '')}" data-kana="${esc(t.h || '')}" data-base="${esc(t.base || '')}"><span class="w-w">${esc(head)}</span><span class="w-r">${esc(r)}</span><span class="w-fr">${mean}</span>${n > 1 ? `<span class="w-n">×${n}</span>` : ''}</button>`;
}

async function ensureAna(y, lang, status) {
  const key = textKey(y.lines);
  if (y.ana && y.ana.key === key) return y.ana;
  if (lang === 'ja' && !kuromojiReady()) status('Chargement du dictionnaire japonais… (≈ 18 Mo la première fois, ensuite instantané et hors ligne)');
  else status('Analyse des paroles…');
  const lines = await analyzeLyrics(lang, y.lines);
  y.ana = { key, lines };
  store.save();
  return y.ana;
}

function lyricsPage(y, lang, song) {
  const set = lyrSettings();
  const back = song && song.album ? '#/album/' + song.album : '#/music';
  const toggles = [ABOVE[lang] && ['ruby', ABOVE[lang]], LINE[lang] && ['rom', LINE[lang]], ['fr', 'Traduction']].filter(Boolean);
  main().innerHTML = `${header(song ? (song.artist || song.title) : y.title, back)}
    <div class="page" data-lang="${lang}">
      <div class="card"><span class="chip">${META[lang].name}</span><h2 class="song-t">${esc(y.title)}</h2><p class="muted">${esc(y.artist || '')}</p>${song && song.note ? `<p class="small">${esc(song.note)}</p>` : ''}
        <div class="row gap wrap mt"><button class="btn primary" id="train">🎯 S\u2019entraîner</button>${hasKey() ? '<button class="btn" id="ai-all">✨ Traduire & expliquer (IA)</button>' : ''}<button class="btn ghost" id="edit">✏️ Paroles</button>${song ? '' : '<button class="btn ghost" id="info">ℹ️ Infos</button>'}<button class="btn ghost" id="del">🗑</button></div>${!song && y.cat ? `<p class="small muted">📁 ${esc(y.cat)}</p>` : ''}</div>
      <div class="lyr-tools">${toggles.map(([k, lb]) => `<button class="chip-btn ${set[k] ? 'on' : ''}" data-tg="${k}">${esc(lb)}</button>`).join('')}</div>
      <div id="lyr-body" class="lyr ${set.ruby ? '' : 'no-ruby'} ${set.rom ? '' : 'no-rom'} ${set.fr ? '' : 'no-fr'}"><p class="muted center" id="lyr-status">Analyse des paroles…</p></div>
      ${!hasKey() ? `<p class="muted small">Traduction : écris la tienne ligne par ligne avec ✏️, ou ajoute une clé API (Réglages) pour une traduction et des explications de grammaire automatiques. Les lectures et la romanisation, elles, sont calculées hors ligne, sans clé.</p>` : ''}
      <div class="card" id="lyr-words"></div>
      ${song ? `<div class="card"><h3>Thèmes liés</h3><div class="theme-row">${song.themes.map(tid => { const t = themes.find(x => x.id === tid); return `<a class="theme" href="#/theme/${t.id}"><span>${t.icon}</span><b>${esc(t.title)}</b></a>`; }).join('')}</div></div>` : ''}
      <p class="muted small center">${lang === 'ja' ? 'Analyse : kuromoji (dictionnaire IPADIC).' : lang === 'zh' ? 'Pinyin : pinyin-pro · découpage en mots : liste CC-CEDICT (CC BY-SA 4.0).' : ''} Les lectures automatiques peuvent se tromper sur les noms propres ou les lectures poétiques.</p>
    </div>`;
  const body = $('#lyr-body');
  $$('[data-tg]').forEach(b => b.onclick = () => { const k = b.dataset.tg; set[k] = !set[k]; b.classList.toggle('on', set[k]); body.classList.toggle('no-' + k, !set[k]); store.save(); });
  const rerender = () => (song ? viewSong(song.id) : lyricsPage(y, lang, null));
  if ($('#info')) $('#info').onclick = () => editSongInfo(y, lang, () => viewLyrics(y.id));
  $('#del').onclick = async () => { if (await confirmBox('Supprimer ces paroles de ton appareil ?', 'Supprimer')) { const arr = store.lang(lang).user.lyrics; arr.splice(arr.indexOf(y), 1); store.saveNow(); song ? viewSong(song.id) : go('#/music'); } };
  $('#edit').onclick = () => sheet(`<h3>Modifier les paroles</h3>${lyricsForm(lang, { lines: y.lines.map(x => (x.gap ? '\n' : '') + x.t).join('\n'), fr: y.lines.map(x => x.fr || '—').join('\n') })}`, {
    onMount: s => { s.querySelector('#lyr-f').onsubmit = e => {
      e.preventDefault(); const fd = Object.fromEntries(new FormData(e.target));
      const parsed = parseLyrics(fd.lines, fd.fr, !!fd.drop, lang), lines = parsed.map(x => ({ ...x, fr: x.fr === '—' ? '' : x.fr }));
      if (!lines.length) return toast('Aucune ligne');
      lyricsReport(Object.assign([...lines], { info: { ...parsed.info, mismatch: false } }));
      lines.forEach(x => { const old = y.lines.find(o => o.t === x.t); if (old && old.note) x.note = old.note; });
      y.lines = lines; y.ana = null; store.saveNow(); closeSheet(); rerender();
    }; }
  });
  ensureAna(y, lang, msg => { const st = $('#lyr-status'); if (st) st.textContent = msg; }).then(ana => {
    if (!document.body.contains(body)) return;
    body.innerHTML = y.lines.map((x, i) => { const a = ana.lines[i]; return `<div class="lyl ${x.gap ? 'gap' : ''}" data-i="${i}" data-fr="${esc(x.fr || '')}">
      <div class="ly-main">${lyLineHTML(lang, a.toks)}</div>
      <div class="ly-rom">${esc(a.rom)}</div>
      ${x.fr ? `<div class="ly-fr">${esc(x.fr)}</div>` : ''}
      ${x.note ? `<div class="ly-note">💡 ${esc(x.note)}</div>` : ''}
      <div class="ly-act"><button class="play mini" data-say="${esc(x.t)}" data-lang="${lang}" aria-label="Écouter">▶︎</button><button class="play mini slow" data-say-slow="${esc(x.t)}" data-lang="${lang}" aria-label="Au ralenti">🐢</button><button class="mini-btn" data-ed="${i}" aria-label="Ma traduction">✏️</button>${hasKey() ? `<button class="mini-btn" data-ai="${i}" aria-label="Analyse IA">✨</button>` : ''}</div>
    </div>`; }).join('');
    const drawWords = () => {
      const box = $('#lyr-words'); if (!box) return;
      const words = songWords(lang, ana);
      if (dictLoaded(lang)) words.forEach(w => { if (!w.id) w.de = lookupWord(lang, w.t.s, w.t.base); });
      const known = words.filter(w => w.id), inDict = words.filter(w => !w.id && w.de), unknown = words.filter(w => !w.id && !w.de);
      box.innerHTML = `<h3>Les mots de la chanson</h3><p class="small muted">${words.length} mots différents · ${known.length} dans tes leçons${dictLoaded(lang) ? ` · ${inDict.length} trouvés dans le grand dictionnaire` : ''}. Touche un mot pour sa fiche et ajoute-le à tes révisions.</p>
        ${!dictLoaded(lang) ? (dictWanted(lang) ? '<p class="muted small">⏳ Chargement du grand dictionnaire…</p>' : `<div class="card hint"><p class="small">📚 Télécharge le grand dictionnaire ${META[lang].name.toLowerCase()} (${DICT_INFO[lang].size}, une seule fois) pour voir le sens de presque tous les mots de la chanson.</p><button class="btn primary" id="dl-dict">Télécharger le dictionnaire</button></div>`) : ''}
        ${known.length ? `<button class="btn" id="add-known">＋ Ajouter les ${known.length} mots de mes leçons à mes révisions</button>` : ''}
        <div class="wlist">${[...known, ...inDict, ...unknown].map(w => wordRow(lang, w)).join('')}</div>`;
      const ak = $('#add-known');
      if (ak) ak.onclick = () => { let n = 0; known.forEach(w => { if (addToReview(lang, w.id)) n++; }); toast(n ? `${n} mot(s) ajouté(s) à tes révisions` : 'Ils y sont déjà'); };
      const dd = $('#dl-dict');
      if (dd) dd.onclick = () => { dd.disabled = true; dd.textContent = 'Téléchargement…'; loadDict(lang).then(drawWords).catch(e => { toast(e.message, 4000); dd.disabled = false; dd.textContent = 'Réessayer'; }); };
    };
    drawWords();
    if (!dictLoaded(lang) && dictWanted(lang)) loadDict(lang).then(drawWords).catch(() => {});
    $$('[data-ed]').forEach(b => b.onclick = () => { const x = y.lines[+b.dataset.ed]; sheet(`<h3>Ma traduction</h3><p lang="${lang}" class="big-sent">${esc(x.t)}</p><form id="ed" class="form"><label>Traduction<textarea name="fr" rows="2">${esc(x.fr || '')}</textarea></label><label>Note (expression, grammaire, image…)<textarea name="note" rows="2">${esc(x.note || '')}</textarea></label><button class="btn primary">Enregistrer</button></form>`, { onMount: s => { s.querySelector('#ed').onsubmit = e => { e.preventDefault(); x.fr = e.target.fr.value.trim(); x.note = e.target.note.value.trim(); store.saveNow(); closeSheet(); rerender(); }; } }); });
    const analyze = async i => {
      const x = y.lines[i];
      try { const r = await analyzeLine(lang, x.t); x.fr = x.fr || r.translation; x.note = r.grammar; addWordsToUserVocab(lang, r.words, x.t, r.translation); store.saveNow(); return true; }
      catch (e) { toast(e.message, 4000); return false; }
    };
    $$('[data-ai]').forEach(b => b.onclick = async () => { b.disabled = true; toast('Analyse en cours…'); if (await analyze(+b.dataset.ai)) rerender(); else b.disabled = false; });
    const all = $('#ai-all');
    if (all) all.onclick = async () => { all.disabled = true; for (let i = 0; i < y.lines.length; i++) { if (!y.lines[i].note) { all.textContent = `✨ ${i + 1}/${y.lines.length}…`; if (!(await analyze(i))) break; } } rerender(); };
    $('#train').onclick = () => trainLyrics(y, lang, ana, song);
  }).catch(err => {
    body.innerHTML = `<div class="card warn"><p>${esc(err.message || String(err))}</p><button class="btn" id="retry">Réessayer</button></div>` + y.lines.map(x => `<div class="lyl ${x.gap ? 'gap' : ''}"><div class="ly-main" lang="${lang}">${esc(x.t)}</div>${x.fr ? `<div class="ly-fr">${esc(x.fr)}</div>` : ''}</div>`).join('');
    $('#retry').onclick = rerender;
    $('#train').onclick = () => toast('L\u2019analyse doit d\u2019abord réussir');
  });
}

function trainLyrics(y, lang, ana, song) {
  const ex = [];
  const lines = y.lines.map((x, i) => ({ ...x, a: ana.lines[i] })).filter(x => x.a.toks.some(t => !t.punct));
  const partsOf = toks => { const out = []; for (const t of toks) { if (t.punct) continue; if (lang === 'ko' && t.j && out.length) out[out.length - 1] += t.s; else out.push(t.s); } return out; };
  const joiner = spaced(lang) ? ' ' : '';
  for (const x of lines) {
    const toks = x.a.toks;
    const cands = toks.map((t, i) => ({ t, i, id: tokId(lang, t) })).filter(o => o.id && !o.t.punct && !(lang === 'ko' && o.t.j) && !(lang === 'ja' && o.t.pos === '助詞'));
    if (cands.length) {
      const { t, i, id } = pick(cands, 1)[0];
      const v = vocab(lang, id);
      const pool = Object.keys(DATA[lang].vocab).filter(k => vocab(lang, k).pos === v.pos && vocab(lang, k).w !== t.s && vocab(lang, k).w !== v.w);
      const ds = pick(pool, 3).map(k => vocab(lang, k).w);
      const shown = toks.map((u, j) => ((lang === 'ko' && j && !u.j) || (lang === 'ar' && j) ? ' ' : '') + (j === i ? '＿＿' : u.s)).join('');
      ex.push({ k: 'mcq', lang, skill: 'listening', item: { id, dir: 'prod' }, prompt: { label: 'Écoute et complète le vers', audio: x.t, canSlow: true, bigNative: shown, sub: x.fr }, opts: shuffle([t.s, ...ds]).map(w => ({ t: w, v: w, native: true })), ans: t.s });
    }
    const parts = partsOf(toks);
    if (parts.length >= 2 && parts.length <= 9) ex.push({ k: 'order', lang, skill: 'writing', prompt: { label: 'Reconstitue le vers', audio: x.t, big: x.fr || '', fr: true }, tiles: shuffle(parts.map((p, i) => p + '\u2063' + i)), ans: parts, joiner, show: `${esc(x.t)}<br><small>${esc(x.a.rom)}</small>`, say: x.t });
  }
  const withFr = lines.filter(x => x.fr);
  if (withFr.length >= 4) pick(withFr, Math.min(4, withFr.length)).forEach(x => {
    const opts = shuffle([x.fr, ...pick(withFr.filter(o => o.fr !== x.fr).map(o => o.fr), 3)]);
    ex.push({ k: 'mcq', lang, skill: 'reading', prompt: { label: 'Que veut dire ce vers ?', bigNative: x.t, sub: x.a.rom }, opts: opts.map(f => ({ t: f, v: f })), ans: x.fr });
  });
  if (lang === 'ja') {
    const kw = []; const seen = new Set();
    for (const x of lines) for (const t of x.a.toks) if (t.ruby && t.h && !seen.has(t.s)) { seen.add(t.s); kw.push({ t, line: x.t }); }
    pick(kw, Math.min(5, kw.length)).forEach(({ t, line }) => ex.push({ k: 'type', lang, skill: 'reading', prompt: { label: 'Comment se lit ce mot ?', bigNative: t.s, sub: line }, accept: [{ v: t.h, kind: 'native' }, { v: t.rom, kind: 'romaji' }], show: `${esc(t.h)} · ${esc(t.rom)}`, placeholder: 'en kana ou en rōmaji' }));
  }
  pick(lines, Math.min(3, lines.length)).forEach(x => ex.push({ k: 'type', lang, skill: 'listening', prompt: { label: 'Dictée : écris le vers entendu', audio: x.t, canSlow: true }, accept: [{ v: x.t, kind: nativeKind(lang) }, { v: x.a.rom, kind: PRON_KIND[lang] }], show: `${esc(x.t)}<br><small>${esc(x.a.rom)}</small>${x.fr ? `<br><small>${esc(x.fr)}</small>` : ''}`, placeholder: PRON_HINT[lang], long: true }));
  if (!ex.length) return toast('Ajoute quelques lignes pour créer des exercices');
  const back = song ? '#/song/' + song.id : '#/lyrics/' + y.id;
  startSession({ kind: 'song', lang, refId: y.id, title: y.title, exercises: shuffle(ex).slice(0, 24), back });
}

export function addWordsToUserVocab(lang, words, exText, exFr) {
  const U = store.lang(lang).user.vocab;
  const added = [];
  for (const w of words || []) {
    if (!w.w || findByForm(lang, w.w)) continue;
    const id = 'u_' + uid();
    U[id] = { w: w.w, r: w.r, fr: w.fr, pos: w.pos || 'mot', ex: null, exfr: '', note: exText ? `Vu dans : ${exText}${exFr ? ' — ' + exFr : ''}` : '', user: true };
    added.push(id);
  }
  return added;
}
