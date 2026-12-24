// Parcours examens : le vocabulaire officiel du JLPT, du HSK et du TOPIK, rangé par niveau
// et découpé en leçons de 12 mots. Données : vendor/levels/<langue>.json (voir tools/build-levels.mjs).
// Les mots d'une leçon commencée sont copiés dans la progression (L.exam.vocab) : les révisions
// fonctionnent ensuite hors ligne, même sans le fichier de listes.
import { store } from './store.js';
import { DATA, META, vocab, translitAr } from './content.js';
import { getCard, category } from './srs.js';
import { lessonExercises, exRecognize, exListen, exProduce } from './exercises.js';
import { esc, shuffle, pick, hangulRoman, normArabic } from './textutil.js';
import { $, cur, go, toast, header, vocabCard, pct } from './ui.js';
import { startSession } from './app.js';

export const EXAMS = {
  ja: { name: 'JLPT', full: 'Japanese-Language Proficiency Test', order: 'du N5 (débutant) au N1 (avancé)' },
  zh: { name: 'HSK', full: 'Hanyu Shuiping Kaoshi — HSK 3.0', order: 'du HSK 1 (débutant) au HSK 7–9 (avancé)' },
  ko: { name: 'TOPIK', full: 'Test of Proficiency in Korean', order: 'du TOPIK 1 (débutant) au TOPIK 6 (avancé)' },
  ar: { name: 'vocabulaire essentiel', full: 'Arabe standard moderne : les mots les plus fréquents', order: 'des 400 mots les plus courants aux 2 000 suivants', noExam: true }
};
export const SIZE = 12;
const LEVELS_V = 1; // à incrémenter quand les listes sont reconstruites (cache durable)
const cache = {};

export function loadLevels(lang) {
  if (!EXAMS[lang]) return Promise.reject(new Error('Pas de liste d\u2019examen pour cette langue'));
  if (cache[lang]) return Promise.resolve(cache[lang]);
  return fetch(`vendor/levels/${lang}.json?v=${LEVELS_V}`).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(j => (cache[lang] = j));
}

const EXAM_ID = /^x:/;
export const isExamId = id => EXAM_ID.test(id);
const courseIndex = {};
function courseId(lang, w, r) {
  if (!courseIndex[lang]) {
    const m = new Map();
    for (const [id, v] of Object.entries(DATA[lang].vocab)) { const k = lang === 'ar' ? normArabic(v.w) : v.w; if (!m.has(k)) m.set(k, []); m.get(k).push([id, v]); }
    courseIndex[lang] = m;
  }
  const c = courseIndex[lang].get(lang === 'ar' ? normArabic(w) : w);
  if (!c) return null;
  if (lang === 'ja' && r) { const hit = c.find(([, v]) => (v.r || v.w) === r); return hit ? hit[0] : null; }
  return c[0][0];
}
// Identifiant stable d'un mot d'examen : le mot du cours s'il existe (meilleure fiche), sinon x:<mot>[:lecture]
export function wordId(lang, e) {
  const [w, r] = e;
  return courseId(lang, w, r) || 'x:' + w + (lang === 'ja' && r ? ':' + r : '');
}
function toVocab(lang, e, level) {
  const [w, r, fr0, en, pos, hanja] = e;
  // sens courts pour les cartes et les QCM : deux sens au plus, sans majuscules d'origine (« ET », « OU »)
  const fr = (fr0 || '').split(/ ; /).slice(0, 2).map(x => x.length > 40 ? x.slice(0, 40).replace(/[ ,][^ ,]*$/, '') + '…' : x).join(' ; ').replace(/^[A-ZÀ-Ý]{2,}$/, m => m.toLowerCase());
  const v = { w: lang === 'ar' ? (r || w) : w, r: lang === 'ko' ? hangulRoman(w) : lang === 'ar' ? translitAr(r || w) : r, fr: fr || `(anglais) ${en.split(/ ?; ?/)[0]}`, pos: pos || 'mot', exam: level };
  if (fr && en) v.note = 'EN : ' + en;
  if (hanja) v.note = [v.note, 'Hanja : ' + hanja].filter(Boolean).join(' · ');
  if (lang === 'ja' && r && r !== w) v.forms = [r];
  if (lang === 'ar' && r && r !== w) { v.forms = [w]; v.say = r; }
  return v;
}
export function lessonsOf(level) {
  const out = [];
  for (let i = 0; i < level.w.length; i += SIZE) out.push(level.w.slice(i, i + SIZE));
  return out;
}
const lessonKey = (lang, li, n) => `${lang}-x-${li}-${n}`;
function ensure(lang, entries, level) {
  const X = store.lang(lang).exam.vocab;
  return entries.map(e => {
    const id = wordId(lang, e);
    if (!vocab(lang, id)) X[id] = toVocab(lang, e, level);
    return id;
  });
}
function levelStats(lang, li, level) {
  const L = store.lang(lang), ls = lessonsOf(level);
  const done = ls.filter((_, n) => L.lessons[lessonKey(lang, li, n)]?.done).length;
  let seen = 0, mastered = 0;
  for (const e of level.w) {
    const c = getCard(lang, wordId(lang, e));
    if (!c) continue;
    seen++;
    if (category(c) === 'mastered') mastered++;
  }
  return { n: ls.length, done, seen, mastered, words: level.w.length, next: ls.findIndex((_, n) => !L.lessons[lessonKey(lang, li, n)]?.done) };
}

const main = () => $('#main');
function loading(title, back) {
  main().innerHTML = `${header(title, back)}<div class="page"><p class="muted center mt">Chargement des listes…</p></div>`;
}
function failed(title, back, err) {
  main().innerHTML = `${header(title, back)}<div class="page"><div class="card"><h3>Listes indisponibles</h3><p class="muted">Impossible de charger les listes (${esc(err.message)}). Il faut être connecté la première fois ; elles restent ensuite disponibles hors ligne.</p></div></div>`;
}

// ---------- Vue d'ensemble ----------
export function viewExams() {
  const lang = cur(), ex = EXAMS[lang];
  if (!ex) return go(lang === 'en' ? '#/prep' : '#/course');
  loading(ex.name, '#/course');
  loadLevels(lang).then(data => {
    if (cur() !== lang || !/^#\/exam$/.test(location.hash)) return;
    const L = store.lang(lang);
    main().innerHTML = `${header(ex.noExam ? 'Vocabulaire essentiel' : 'Préparer le ' + ex.name, '#/course')}
      <div class="page" data-lang="${lang}">
        <div class="card hint"><b>${esc(ex.full)}</b><p class="muted small">${data.levels.reduce((a, l) => a + l.w.length, 0).toLocaleString('fr-FR')} ${ex.noExam ? 'mots' : 'mots officiels'}, ${esc(ex.order)}, en leçons de ${SIZE} mots classés du plus fréquent au plus rare. Chaque mot étudié entre dans tes révisions.</p></div>
        ${data.levels.map((lv, li) => {
          const s = levelStats(lang, li, lv), t = L.examTests[lv.id];
          return `<a class="card exam-lvl" href="#/exam/${li}"><div class="row between"><h3>${esc(lv.id)}</h3><span class="chip">${s.words} mots</span></div>
            <div class="bar xbar"><span style="width:${Math.round(100 * s.done / s.n)}%"></span></div>
            <p class="small muted">${s.done}/${s.n} leçons · ${s.seen} mots vus · ${s.mastered} maîtrisés${t ? ` · test blanc : <b>${pct(t.best)}</b>` : ''}</p></a>`;
        }).join('')}
        <p class="small muted">${esc(data.note)}</p>
        <p class="small muted">Sources : ${esc(data.src)}.</p>
        <p class="small muted">Ces listes couvrent le vocabulaire. La grammaire et la compréhension de textes sont travaillées dans le parcours, les scènes et le Music Lab.</p>
      </div>`;
  }).catch(err => failed(ex.name, '#/course', err));
}

// ---------- Un niveau ----------
export function viewExamLevel(li) {
  const lang = cur(), ex = EXAMS[lang];
  if (!ex) return go('#/exam');
  li = +li;
  loading(ex.name, '#/exam');
  loadLevels(lang).then(data => {
    const lv = data.levels[li];
    if (!lv) return go('#/exam');
    if (cur() !== lang || location.hash !== '#/exam/' + li) return;
    const L = store.lang(lang), s = levelStats(lang, li, lv), ls = lessonsOf(lv), t = L.examTests[lv.id];
    let shown = Math.max(30, (s.next < 0 ? 0 : s.next) + 10);
    const rows = () => ls.slice(0, shown).map((ws, n) => {
      const st = L.lessons[lessonKey(lang, li, n)];
      return `<a class="lesson ${st?.done ? 'done' : ''}" href="#/xlesson/${li}/${n}"><span class="ln">${st?.done ? '✓' : n + 1}</span><span class="lt"><b lang="${lang}">${ws.slice(0, 4).map(e => esc(lang === 'ar' ? (e[1] || e[0]) : e[0])).join(' · ')}…</b><small>${ws.length} mots${st ? ` · meilleur score ${pct(st.best)}` : ''}</small></span><span class="chev">›</span></a>`;
    }).join('');
    main().innerHTML = `${header(lv.id, '#/exam')}
      <div class="page" data-lang="${lang}">
        <div class="card"><div class="bar xbar"><span style="width:${Math.round(100 * s.done / s.n)}%"></span></div>
          <p class="small muted">${s.done}/${s.n} leçons · ${s.seen}/${s.words} mots vus · ${s.mastered} maîtrisés</p>
          <div class="row gap wrap">${s.next >= 0 ? `<a class="btn primary" href="#/xlesson/${li}/${s.next}">${s.done ? 'Continuer' : 'Commencer'} : leçon ${s.next + 1}</a>` : '<span class="chip">Toutes les leçons sont faites 🎉</span>'}
          <button class="btn" id="mock">📝 Test blanc (20 questions)${t ? ` · record ${pct(t.best)}` : ''}</button>
          ${s.seen ? '<button class="btn" id="rev-lvl">↻ Réviser les mots vus</button>' : ''}</div>
          <p class="small muted">Le test blanc pioche au hasard dans tout le niveau, mots vus ou non : il estime la part du vocabulaire de ce niveau que tu connais déjà.</p></div>
        <div class="lessons" id="xl">${rows()}</div>
        ${ls.length > shown ? `<button class="btn ghost" id="more">Afficher la suite (${ls.length - shown} leçons)</button>` : ''}
      </div>`;
    const more = $('#more');
    if (more) more.onclick = () => { shown += 40; $('#xl').innerHTML = rows(); if (shown >= ls.length) more.remove(); else more.textContent = `Afficher la suite (${ls.length - shown} leçons)`; };
    $('#mock').onclick = () => {
      const sample = pick(lv.w, 20), ids = ensure(lang, sample, lv.id), pool = ensure(lang, pick(lv.w, 40), lv.id);
      const exs = ids.map((id, i) => (i % 3 === 2 ? exListen : i % 4 === 3 ? exProduce : exRecognize)(lang, id, pool.concat(ids)));
      store.save();
      startSession({ kind: 'examtest', lang, refId: lv.id, title: 'Test blanc ' + lv.id, exercises: exs, back: '#/exam/' + li, noSrs: true });
    };
    const rv = $('#rev-lvl');
    if (rv) rv.onclick = () => {
      const ids = lv.w.map(e => wordId(lang, e)).filter(id => getCard(lang, id) && vocab(lang, id));
      const order = shuffle(ids).sort((a, b) => (getCard(lang, a).due || 0) - (getCard(lang, b).due || 0)).slice(0, 15);
      const exs = order.map((id, i) => (i % 2 ? exProduce : exRecognize)(lang, id, ids));
      startSession({ kind: 'review', lang, title: 'Révision ' + lv.id, exercises: exs, back: '#/exam/' + li });
    };
  }).catch(err => failed(ex.name, '#/exam', err));
}

// ---------- Une leçon ----------
export function viewExamLesson(li, n) {
  const lang = cur(), ex = EXAMS[lang];
  if (!ex) return go('#/exam');
  li = +li; n = +n;
  loading(ex.name, '#/exam/' + li);
  loadLevels(lang).then(data => {
    const lv = data.levels[li], ws = lv && lessonsOf(lv)[n];
    if (!ws) return go('#/exam');
    if (cur() !== lang || location.hash !== `#/xlesson/${li}/${n}`) return;
    const ids = ensure(lang, ws, lv.id);
    store.save();
    const key = lessonKey(lang, li, n), st = store.lang(lang).lessons[key], total = lessonsOf(lv).length;
    main().innerHTML = `${header(`${lv.id} · leçon ${n + 1}`, '#/exam/' + li)}
      <div class="page" data-lang="${lang}">
        <p class="muted"><span class="chip">${esc(ex.name)}</span> ${esc(lv.id)} · leçon ${n + 1}/${total}${st ? ` · meilleur score ${pct(st.best)}` : ''}</p>
        ${wordsCourse(lang, ws, lv.id)}
        <div class="card"><h3>Les ${ids.length} mots</h3><div class="vgrid">${ids.map(id => vocabCard(lang, id)).join('')}</div>
          <p class="muted small">Touche une carte pour l\u2019écouter et voir sa fiche. Les sens français viennent de dictionnaires libres : quand il n\u2019y en a pas, le sens anglais est indiqué.</p></div>
        <div class="row gap wrap">${n > 0 ? `<a class="btn ghost" href="#/xlesson/${li}/${n - 1}">‹ Leçon ${n}</a>` : ''}${n + 1 < total ? `<a class="btn ghost" href="#/xlesson/${li}/${n + 1}">Leçon ${n + 2} ›</a>` : ''}</div>
        <div class="sticky-cta"><button class="btn primary big" id="go-ex">Faire les exercices</button><button class="btn" id="go-int">Mode intensif</button></div>
      </div>`;
    const back = n + 1 < total ? `#/xlesson/${li}/${n + 1}` : '#/exam/' + li;
    const run = intensive => startSession({ kind: 'lesson', lang, refId: key, title: `${lv.id} · leçon ${n + 1}`, exercises: lessonExercises(lang, { vocab: ids }, { intensive }), back });
    $('#go-ex').onclick = () => run(false);
    $('#go-int').onclick = () => run(true);
  }).catch(err => failed(ex.name, '#/exam/' + li, err));
}

// Résumé pour l'accueil et le parcours
export function examTeaser(lang) {
  const ex = EXAMS[lang];
  if (!ex) return '';
  const L = store.lang(lang);
  const n = Object.keys(L.lessons).filter(k => k.startsWith(lang + '-x-') && L.lessons[k].done).length;
  return `<a class="card exam-teaser" href="#/exam"><div><b>🎓 ${ex.noExam ? 'Vocabulaire essentiel (4 500 mots)' : 'Préparer le ' + ex.name}</b><p class="small muted">${ex.noExam ? 'Les mots les plus fréquents, par paliers' : 'Vocabulaire officiel par niveau'}${n ? ` · ${n} leçon${n > 1 ? 's' : ''} faite${n > 1 ? 's' : ''}` : ''}</p></div><span class="chev">›</span></a>`;
}

// ---------- Mots pour les jeux ----------
// Les jeux montent de niveau : à chaque niveau, une nouvelle tranche des listes officielles (de la plus
// fréquente à la plus rare), même si la leçon correspondante n'est pas encore faite.
export const GAME_STEP = 15, GAME_SPAN = 30;
export async function gameWords(lang, lvl) {
  if (!EXAMS[lang]) { // pas de liste officielle (anglais) : le vocabulaire du parcours, par tranches
    const ids = Object.keys(DATA[lang].vocab), start = Math.min((lvl - 1) * GAME_STEP, Math.max(0, ids.length - GAME_SPAN));
    return { label: '', items: ids.slice(start, start + GAME_SPAN).map(id => ({ id, v: vocab(lang, id) })) };
  }
  const j = await loadLevels(lang);
  const flat = j.levels.flatMap(L => L.w.filter(e => e[2]).map(e => [e, L.id]));
  const start = Math.min((lvl - 1) * GAME_STEP, Math.max(0, flat.length - GAME_SPAN));
  const slice = flat.slice(start, start + GAME_SPAN);
  return { label: slice[0] ? (lang === 'ja' ? 'JLPT ' : '') + slice[0][1] : '', items: slice.map(([e, lv]) => { const id = wordId(lang, e); return { id, v: vocab(lang, id) || toVocab(lang, e, lv), e, lv }; }) };
}
// Copie les mots ratés dans la progression pour pouvoir les réviser hors ligne.
export function keepGameWords(lang, list) { for (const { e, lv } of list) if (e) ensure(lang, [e], lv); }

// ---------- Échelle de vocabulaire pour le test de niveau ----------
// 3 mots tirés au hasard par niveau officiel ; on estime le niveau atteint au plus haut niveau réussi (2 sur 3).
export async function ladderQuestions(lang, per = 3) {
  const j = await loadLevels(lang);
  const short = fr => fr.split(/ ; |, /)[0].slice(0, 38);
  return j.levels.flatMap((L, li) => {
    const ok = L.w.filter(e => e[2] && e[2].length < 60);
    const vs = ok.map(e => toVocab(lang, e, L.id));
    return pick(vs.map((v, i) => i), per).map(i => {
      const v = vs[i], right = short(v.fr);
      const wrong = pick(vs.filter(x => short(x.fr) !== right), 12).map(x => short(x.fr)).filter((x, k, a) => a.indexOf(x) === k).slice(0, 3);
      const opts = shuffle([right, ...wrong]);
      return { ladder: li, ladderName: (lang === 'ja' ? 'JLPT ' : '') + L.id, w: v.w, say: v.say || v.w, opts, a: opts.indexOf(right) };
    });
  });
}


// ---------- Un vrai cours pour les leçons de listes officielles ----------
// Les mots sont regroupés par nature, et chaque groupe explique comment ce type de mot fonctionne dans la langue.
const KIND_TXT = {
  ko: {
    outil: 'Pronoms, déterminants et petits mots : 이/그/저 (ce, ce…-là, ce…-là-bas), 저/나 (je poli / familier). Ils se combinent avec les particules : 저는, 이거를.',
    verbe: 'Les verbes coréens finissent tous par <b>다</b> dans le dictionnaire. Pour les utiliser, enlève 다 et ajoute la terminaison : <b>-아요</b> si la dernière voyelle est ㅏ/ㅗ, sinon <b>-어요</b> (하다 → 해요). Ils vont toujours <b>à la fin</b> de la phrase.',
    adjectif: 'En coréen, les adjectifs sont des <b>verbes</b> (« être joli » = 예쁘다) : ils se conjuguent pareil (예뻐요) et n’ont pas besoin de « être ». Devant un nom, ils prennent <b>-(으)ㄴ</b> : 예쁜 꽃 (une jolie fleur).',
    nom: 'Les noms ne changent ni au pluriel ni au féminin. C’est la <b>particule</b> collée après qui donne leur rôle : 은/는 (thème), 이/가 (sujet), 을/를 (objet), 에 (lieu). Beaucoup viennent du chinois (hanja) : le sens des syllabes revient d’un mot à l’autre.',
    adverbe: 'Les adverbes se placent <b>juste avant le verbe</b> qu’ils modifient : 너무 좋아요 (c’est trop bien).',
    autre: 'Petits mots (déterminants, pronoms, interjections) : apprends-les dans une phrase, c’est là qu’ils prennent sens.'
  },
  ja: {
    outil: 'Pronoms et mots outils : ils s’appuient sur les particules (は, が, を…). Le japonais omet souvent les pronoms quand le contexte suffit.',
    verbe: 'Ici, les verbes sont donnés à la <b>forme du dictionnaire</b> (finissant en -u : 食べる, 飲む), qui est aussi la forme familière. En poli, on passe à <b>-ます</b> (食べます, 飲みます). Le verbe est toujours <b>à la fin</b>.',
    suru: 'Ces mots sont des <b>noms</b> qui deviennent des verbes avec <b>する</b> (faire) : 勉強 (étude) → 勉強する (étudier) → 勉強します (poli). Une seule forme à retenir, deux usages.',
    adjectif: 'Deux familles : les adjectifs en <b>-い</b> (高い) se conjuguent seuls (高くない = pas cher) ; ceux en <b>-な</b> (静か) prennent な devant un nom (静かな部屋) et だ/です en fin de phrase.',
    nom: 'Les noms ne varient pas (pas de pluriel ni de genre). Leur rôle vient de la particule qui suit : は (thème), が (sujet), を (objet), に (destination), で (lieu de l’action).',
    adverbe: 'Les adverbes se placent avant le verbe ou l’adjectif. Beaucoup sont des onomatopées (ゆっくり, lentement).',
    autre: 'Mots outils et expressions : écoute-les dans une phrase (bouton ▶︎) pour sentir leur usage.'
  },
  zh: {
    outil: 'Pronoms, particules et mots de liaison : les plus fréquents de la langue. 的 relie (我的 = mon), 了 marque l’accompli, 不 nie, 也 = aussi (toujours avant le verbe). Pluriel des pronoms : + 们 (我们 = nous).',
    verbe: 'Les verbes chinois <b>ne se conjuguent jamais</b>. Le temps se dit avec des mots (昨天, 明天) ou des particules (了 = action accomplie, 在 = en cours). Ordre : sujet + verbe + objet, comme en français.',
    adjectif: 'Avec un adjectif, <b>pas de 是</b> : on dit 很 + adjectif (她很漂亮). Devant un nom, on ajoute souvent 的 : 漂亮的衣服.',
    nom: 'Les noms ne changent pas au pluriel. Pour les compter, il faut un <b>classificateur</b> : 一<b>个</b>人, 三<b>本</b>书. Beaucoup de mots ont deux caractères : regarde leur sens séparément, ça aide à retenir.',
    adverbe: 'Les adverbes se placent <b>avant le verbe</b> (jamais après) : 我也去 (moi aussi j’y vais), 他常常喝茶.',
    autre: 'Surtout des noms et des expressions. Un mot chinois a souvent deux caractères : regarde le sens de chacun (电 électricité + 话 parole = 电话 téléphone), c’est la meilleure façon de les retenir.'
  },
  ar: {
    outil: 'Prépositions, pronoms et particules : très courts et très fréquents. Les prépositions se collent parfois au mot (بِـ = avec/par, لِـ = pour), et les pronoms deviennent des suffixes : كِتَابِي (mon livre), مَعَكَ (avec toi).',
    verbe: 'Les verbes arabes sont donnés au <b>passé, 3e personne</b> (« il a fait » : كَتَبَ), qui est la forme du dictionnaire. Presque tous reposent sur une <b>racine de 3 consonnes</b> : k-t-b → كَتَبَ (écrire), كِتَاب (livre), مَكْتَب (bureau). Repère la racine, tu devineras des familles entières.',
    adjectif: 'L’adjectif se place <b>après</b> le nom et s’accorde en genre (ـَة au féminin) et en définition : بَيْتٌ كَبِيرٌ (une grande maison), البَيْتُ الكَبِيرُ (la grande maison).',
    nom: 'Les noms sont masculins ou féminins (souvent en ة). L’article ال se colle devant. Les pluriels sont souvent <b>« brisés »</b> (la voyelle change à l’intérieur : كِتَاب → كُتُب) : apprends chaque pluriel avec son mot.',
    adverbe: 'Les adverbes et prépositions se placent comme en français, mais beaucoup finissent par -an (جِدًّا, أَيْضًا).',
    autre: 'Mots outils : apprends-les dans une petite phrase.'
  }
};
const KIND_LABEL = { outil: 'Mots outils (pronoms, particules…)', verbe: 'Verbes', suru: 'Noms-verbes (+ する)', adjectif: 'Adjectifs', nom: 'Noms', adverbe: 'Adverbes', autre: 'Autres mots' };
function kindOf(lang, pos, en = '') {
  let p = (pos || '').toLowerCase();
  if (!p) {
    const g = en.replace(/^[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+: /i, '');
    p = /^to /.test(g) ? 'verbe' : /particle|marker|\(pronoun\)|^\((first|second|third)-person|^\(joining|^you\b|^(i|you|he|she|we|they|this|that|these|it)\b[;,]|^(and|or|but|also|not|no|with|at|in|on|from)\b/i.test(g) ? 'outil' : /^(very|already|still|often|always|again|just|only|together|really|too)\b/i.test(g) ? 'adverbe' : '';
  }
  if (/^(outil|pronom|préposition|particule|conjonction|déterminant)/.test(p)) return 'outil';
  if (lang === 'ja' && /^nom, verbe/.test(p)) return 'suru';
  const first = p.split(',')[0].trim();
  if (first.startsWith('verbe')) return 'verbe';
  if (first.startsWith('adjectif')) return 'adjectif';
  if (first.startsWith('nom')) return 'nom';
  if (first.startsWith('adverbe')) return 'adverbe';
  return 'autre';
}
function wordsCourse(lang, ws, levelId) {
  const T = KIND_TXT[lang];
  if (!T) return '';
  const groups = {};
  ws.forEach(e => { const k = kindOf(lang, e[4], e[3] || ''); (groups[k] ||= []).push(e); });
  const order = ['outil', 'verbe', 'suru', 'adjectif', 'nom', 'adverbe', 'autre'].filter(k => groups[k]);
  const shown = e => esc(lang === 'ar' ? (e[1] || e[0]) : e[0]);
  const meaning = e => esc(((e[2] || '').split(/ ; /)[0] || (e[3] || '').split(/ ?; ?/)[0]).slice(0, 40));
  return `<div class="card course"><div class="c-head"><h3>📖 Comprendre ces mots</h3><span class="muted small">${esc(levelId)}</span></div>
    <div class="c-goal">🎯 <b>Objectif :</b> reconnaître ces ${ws.length} mots, savoir de quel type ils sont et comment on les utilise dans une phrase.</div>
    ${order.map((k, i) => `<section class="c-step"><h4><span class="c-num">${i + 1}</span>${KIND_LABEL[k]} <span class="muted small">(${groups[k].length})</span></h4><p>${T[k] || T.autre}</p>
      <p class="c-words">${groups[k].map(e => `<span class="c-w"><b lang="${lang}">${shown(e)}</b> <small>${meaning(e)}</small></span>`).join('')}</p></section>`).join('')}
    <h4 class="c-sub">🧠 La méthode pour les retenir</h4>
    <ul class="c-traps"><li><b>Écoute</b> chaque mot (touche sa carte) et répète-le à voix haute.</li><li><b>Fabrique une image</b> ou une phrase à toi avec 2 ou 3 mots : on retient ce qui a du sens pour soi.</li><li>Fais les <b>exercices</b> : l’app programme ensuite les révisions au bon moment (répétition espacée).</li></ul>
  </div>`;
}
