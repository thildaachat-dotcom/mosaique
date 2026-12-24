// Outils : dictionnaire, bibliothèque & « obsession du moment », conversation, profil, réglages.
import { store, LANGS } from './store.js';
import { DATA, META, vocab, allVocab, segment, sentenceHTML, findByForm, segHTML, PRON_KIND, PRON_HINT, nativeKind, spaced } from './content.js';
import { getCard, category, CAT_LABEL, counts, skillScore, streakDays, review } from './srs.js';
import { reviewExercises, pronOfVocab } from './exercises.js';
import { speak, ttsAvailable, voiceFor, recognitionAvailable, listen } from './speech.js';
import { esc, shuffle, pick, uid, normFrench, normArabic, kanaToRomaji, normPinyin, today, normRoman, hangulRoman } from './textutil.js';
import { $, $$, cur, go, toast, sheet, closeSheet, confirmBox, header, vocabCard, pct, fmtDate, fmtDateTime, wordSheet, dictEntryHTML, addDictEntry } from './ui.js';
import { DICT_INFO, loadDict, dictLoaded, dictWanted, searchDict, dictSource } from './dict.js';
import { startSession, levelLabel, chatLevel, applyTheme, currentLevel } from './app.js';
import { hasKey, analyzeExpression, chatTurn, MODELS } from './ai.js';
import { addWordsToUserVocab } from './views-explore.js';
import { meCardHTML, mountMeCard, profile } from './calendar.js';

const main = () => $('#main');
const parseQuery = () => Object.fromEntries(new URLSearchParams(location.hash.split('?')[1] || ''));

// ---------- Dictionnaire ----------
export function viewDict() {
  const lang = cur(), L = store.lang(lang);
  const info = DICT_INFO[lang];
  main().innerHTML = `${header('Dictionnaire', '#/explore')}
    <div class="page" data-lang="${lang}">
      <input class="search" id="q" type="search" data-kb="${lang}" placeholder="Chercher en français, ${META[lang].name.toLowerCase()}${lang !== 'ar' && lang !== 'en' ? ' ou ' + ({ ja: 'rōmaji', zh: 'pinyin', ko: 'romanisation' })[lang] : ''}…" autocapitalize="off" autocorrect="off">
      <div id="dict-state"></div>
      <div class="chips-row"><button class="chip on" data-f="all">Tout</button><button class="chip" data-f="fav">★ Favoris (${L.favs.length})</button><button class="chip" data-f="user">Mes mots (${Object.keys(L.user.vocab).length})</button></div>
      <div id="big"></div>
      <h3 class="sec" id="mine-h">Dans tes leçons</h3>
      <div class="vgrid" id="res"></div>
    </div>`;
  let filter = 'all', BIG = [];
  const all = allVocab(lang);
  const state = () => {
    const el = $('#dict-state');
    if (!el) return;
    if (!info) { el.innerHTML = '<p class="muted small">Pas encore de grand dictionnaire hors ligne pour l\u2019anglais : la recherche porte sur le vocabulaire du parcours (B1, B2, TOEIC, IELTS) et sur les mots que tu ajoutes.</p>'; return; }
    if (dictLoaded(lang)) el.innerHTML = `<p class="muted small">📚 Grand dictionnaire ${META[lang].name.toLowerCase()} : ${info.n} — ${info.fr}. Disponible hors ligne.</p>`;
    else if (dictWanted(lang)) el.innerHTML = '<p class="muted small">⏳ Chargement du grand dictionnaire…</p>';
    else el.innerHTML = `<div class="card"><h3>📚 Grand dictionnaire ${META[lang].name.toLowerCase()}</h3><p class="small">${info.n} : ${info.fr}. Téléchargé une seule fois (${info.size}), ensuite utilisable hors ligne. Le sens des mots s\u2019affichera aussi directement dans tes paroles de chansons et dans les fiches.</p><button class="btn primary" id="dl">Télécharger</button></div>`;
    const dl = $('#dl');
    if (dl) dl.onclick = () => { dl.disabled = true; dl.textContent = 'Téléchargement…'; start(); };
  };
  const start = () => {
    loadDict(lang).then(() => { state(); draw(); }).catch(e => { toast(e.message, 4000); const S = store.state.settings; if (S.dicts) S.dicts[lang] = false; state(); });
    state();
  };
  const draw = () => {
    if (!$('#q')) return;
    const q = $('#q').value.trim();
    let ids = Object.keys(all);
    if (filter === 'fav') ids = L.favs.filter(i => all[i]);
    if (filter === 'user') ids = Object.keys(L.user.vocab);
    if (q) {
      const nf = normFrench(q), np = normPinyin(q), na = normArabic(q);
      ids = ids.filter(i => { const v = all[i]; return normFrench(v.fr).includes(nf) && nf || v.w.includes(q) || (v.r || '').includes(q) || (lang === 'zh' && np && normPinyin(v.r || '').includes(np)) || (lang === 'ko' && normRoman(q) && normRoman(v.r || hangulRoman(v.w)).startsWith(normRoman(q))) || (lang === 'ar' && na && normArabic(v.w).includes(na)); });
    } else if (filter === 'all') ids = ids.filter(i => !['hiragana', 'katakana', 'lettre'].includes(all[i].pos));
    $('#res').innerHTML = ids.slice(0, q ? 30 : 150).map(i => vocabCard(lang, i)).join('') || '<p class="muted small">Aucun mot de tes leçons ne correspond.</p>';
    const big = $('#big');
    if (q && filter === 'all' && dictLoaded(lang)) {
      BIG = searchDict(lang, q, 50);
      big.innerHTML = `<h3 class="sec">Grand dictionnaire</h3>${BIG.length ? `<div class="dlist">${BIG.map((e, i) => `<button class="drow" data-de="${i}"><span class="d-w ${lang === 'ar' ? 'rtl' : ''}" lang="${lang}">${esc(e.disp || e.w)}</span><span class="d-r">${esc([lang === 'ja' && e.r, e.rom].filter(Boolean).join(' · '))}</span><span class="d-fr">${e.fr ? esc(e.fr) : `<span class="chip">EN</span> ${esc(e.en)}`}</span></button>`).join('')}</div>` : '<p class="muted small">Aucun résultat.</p>'}`;
      $$('[data-de]').forEach(b => b.onclick = () => dictSheet(lang, BIG[+b.dataset.de]));
    } else big.innerHTML = '';
    $('#mine-h').style.display = q && filter === 'all' ? '' : 'none';
  };
  let t;
  $('#q').oninput = () => { clearTimeout(t); t = setTimeout(draw, 180); };
  $$('[data-f]').forEach(b => b.onclick = () => { filter = b.dataset.f; $$('[data-f]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  if (info && (dictWanted(lang) || dictLoaded(lang))) start(); else state();
  draw();
}
function dictSheet(lang, e) {
  const known = findByForm(lang, e.disp || e.w);
  if (known) return wordSheet(lang, known);
  sheet(`<div class="word-head"><div class="word-big ${lang === 'ar' ? 'rtl' : ''}" lang="${lang}">${esc(e.disp || e.w)}</div><div class="word-audio"><button class="play" data-say="${esc(e.disp || e.w)}" data-lang="${lang}">▶︎</button><button class="play slow" data-say-slow="${esc(e.disp || e.w)}" data-lang="${lang}">🐢</button></div></div>
    ${dictEntryHTML(lang, e)}
    <button class="btn primary" id="add-dict">＋ Ajouter à mes mots et à mes révisions</button>
    <p class="muted small mt">Source : ${esc(dictSource(lang))}. Une partie des traductions françaises vient d\u2019un croisement automatique avec le Wiktionnaire : elles peuvent être approximatives.</p>`, {
    onMount: s => { speak(e.disp || e.w, lang); s.querySelector('#add-dict').onclick = ev => { addDictEntry(lang, e); ev.target.disabled = true; ev.target.textContent = '✓ Ajouté'; }; }
  });
}

// ---------- Ma bibliothèque ----------
const SOURCES = ['C-drama', 'K-drama', 'J-drama', 'Anime', 'Chanson', 'Film', 'Livre / manga', 'Réseaux sociaux', 'Conversation', 'Autre'];
export function viewLibrary() {
  const items = LANGS.flatMap(l => store.lang(l).user.library.map(x => ({ ...x, lang: l }))).sort((a, b) => b.at - a.at);
  const lyrics = LANGS.flatMap(l => store.lang(l).user.lyrics);
  main().innerHTML = `${header('Ma bibliothèque', '#/explore')}
    <div class="page">
      <a class="obsession" href="#/obsession"><span class="ob-ico">✨</span><span><b>Transforme mon obsession du moment en cours</b><small>Ajouter une expression</small></span></a>
      <p class="muted">Ta bibliothèque linguistique personnelle : ${items.length} expression(s), ${lyrics.length} chanson(s).</p>
      ${items.length ? `<div class="row gap wrap">${LANGS.filter(l => store.lang(l).user.library.length).map(l => `<button class="btn" data-rev="${l}">Réviser (${META[l].name})</button>`).join('')}</div>` : ''}
      <div class="chips-row"><button class="chip on" data-s="">Tout</button>${[...new Set(items.map(i => i.source))].map(s => `<button class="chip" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div>
      <div class="list" id="lib">${items.map(i => `<a class="li lib-item" data-src="${esc(i.source)}" href="#/item/${i.id}"><span class="lang-badge l-${i.lang}">${META[i.lang].flag}</span><span><b lang="${i.lang}">${esc(i.text)}</b><small>${esc(i.fr || '')} · ${esc(i.source)}${i.work ? ' — ' + esc(i.work) : ''}</small></span><span class="chev">›</span></a>`).join('') || '<p class="muted center">Ta bibliothèque est vide pour l\u2019instant. La prochaine expression qui te marque dans un drama, un anime ou une chanson : ajoute-la !</p>'}</div>
      ${lyrics.length ? `<h3 class="sec">Mes chansons</h3><div class="list">${lyrics.map(y => `<a class="li" href="#/lyrics/${y.id}"><span>🎵</span><span><b>${esc(y.title)}</b><small>${esc(y.artist || '')}</small></span><span class="chev">›</span></a>`).join('')}</div>` : ''}
    </div>`;
  $$('[data-s]').forEach(b => b.onclick = () => { $$('[data-s]').forEach(x => x.classList.toggle('on', x === b)); $$('.lib-item').forEach(x => x.style.display = !b.dataset.s || x.dataset.src === b.dataset.s ? '' : 'none'); });
  $$('[data-rev]').forEach(b => b.onclick = () => {
    const l = b.dataset.rev;
    const ids = store.lang(l).user.library.flatMap(i => [i.vocabId, ...(i.words || [])]).filter(id => vocab(l, id));
    const items = shuffle([...new Set(ids)]).slice(0, 15).flatMap(id => [{ id, dir: 'rec' }, { id, dir: 'prod' }]);
    store.state.settings.lang = l;
    startSession({ kind: 'review', lang: l, title: 'Ma bibliothèque', exercises: reviewExercises(l, items, 'standard'), back: '#/library' });
  });
}

export function viewObsession() {
  const q = parseQuery();
  const lang = q.lang || cur();
  main().innerHTML = `${header('Mon obsession du moment', '#/library')}
    <div class="page">
      <div class="card ob-intro"><p><b>Une réplique de C-drama t\u2019intrigue ? Une phrase de chanson t\u2019obsède ? Une expression d\u2019anime te plaît ?</b></p><p class="muted small">Colle-la ici : elle devient une fiche de vocabulaire, des exercices et des révisions espacées. Ta bibliothèque linguistique grandit avec tes passions.</p></div>
      <form class="card form" id="f">
        <label>Langue<select name="lang">${Object.entries(META).map(([k, m]) => `<option value="${k}" ${k === lang ? 'selected' : ''}>${m.name}</option>`).join('')}</select></label>
        <label>L\u2019expression<textarea name="text" data-kb="${lang}" rows="2" required placeholder="ex. 我想你 / 一緒に帰ろう / إن شاء الله">${esc(q.text || '')}</textarea></label>
        <div class="grid2"><label>Source<select name="source">${SOURCES.map(s => `<option>${s}</option>`).join('')}</select></label><label>Œuvre (facultatif)<input name="work" placeholder="ex. Goblin, Naruto…"></label></div>
        <button class="btn primary big" type="submit">${hasKey() ? '✨ Analyser avec l\u2019IA' : 'Préparer la fiche'}</button>
        ${hasKey() ? '<button class="btn ghost" type="button" id="manual">Remplir moi-même (hors ligne)</button>' : '<p class="muted small">Sans clé API, l\u2019application reconnaît les mots de son dictionnaire et tu complètes le reste. Avec une clé (Réglages), l\u2019analyse complète est automatique.</p>'}
      </form>
      <div id="preview"></div>
    </div>`;
  const f = $('#f');
  const run = async (useAI) => {
    const fd = Object.fromEntries(new FormData(f));
    if (!fd.text.trim()) return;
    const l = fd.lang, text = fd.text.trim();
    const seg = segment(l, text);
    const known = seg.filter(p => p.id).map(p => p.id);
    let draft = { lang: l, text, source: fd.source, work: fd.work, reading: '', fr: '', literal: '', register: '', grammar: '', culture: '', examples: [], aiWords: [], known };
    // pré-remplissage hors ligne
    const exact = findByForm(l, text);
    if (exact) { const v = vocab(l, exact); draft.reading = v.r || ''; draft.fr = v.fr; }
    else if (known.length) draft.reading = seg.map(p => p.id ? (vocab(l, p.id).r || p.s) : p.s).join(' ');
    if (useAI) {
      $('#preview').innerHTML = '<div class="card center"><div class="spinner"></div><p class="muted">Analyse en cours…</p></div>';
      try {
        const r = await analyzeExpression(l, text, `${fd.source}${fd.work ? ' — ' + fd.work : ''}`);
        Object.assign(draft, { text: r.expression || text, reading: r.reading, fr: r.translation, literal: r.literal, register: r.register, grammar: r.grammar, culture: r.culture, examples: r.examples, aiWords: r.words });
      } catch (e) { toast(e.message, 4500); }
    }
    preview(draft);
  };
  f.onsubmit = e => { e.preventDefault(); run(hasKey()); };
  const m = $('#manual'); if (m) m.onclick = () => run(false);
  if (q.text) setTimeout(() => {}, 0);
}

function preview(d) {
  const l = d.lang;
  $('#preview').innerHTML = `<form class="card form" id="p" data-lang="${l}">
    <h3>Ta fiche</h3>
    <div class="big-sent" lang="${l}">${esc(d.text)} <button type="button" class="play mini" data-say="${esc(d.text)}" data-lang="${l}">▶︎</button></div>
    ${d.known.length ? `<p class="muted small">Mots reconnus : </p><div class="vgrid">${d.known.map(i => vocabCard(l, i)).join('')}</div>` : ''}
    ${d.aiWords.length ? `<p class="muted small">Découpage :</p><div class="words">${d.aiWords.map(w => `<span class="wchip"><b lang="${l}">${esc(w.w)}</b> <small>${esc(w.r)}</small> — ${esc(w.fr)} <i>${esc(w.pos)}</i></span>`).join('')}</div>` : ''}
    <label>Prononciation (${({ ja: 'kana ou rōmaji', zh: 'pinyin', ar: 'translittération', ko: 'romanisation', en: 'facultatif' })[l]})<input name="reading" value="${esc(d.reading)}"></label>
    <label>Traduction<input name="fr" required value="${esc(d.fr)}"></label>
    <label>Mot à mot / notes<textarea name="literal" rows="2">${esc([d.literal, d.register].filter(Boolean).join(' · '))}</textarea></label>
    ${d.grammar ? `<label>Grammaire<textarea name="grammar" rows="3">${esc(d.grammar)}</textarea></label>` : '<input type="hidden" name="grammar" value="">'}
    ${d.culture ? `<p class="small">🌏 ${esc(d.culture)}</p>` : ''}
    ${d.examples.length ? `<div><p class="muted small">Exemples :</p>${d.examples.map(e => `<div class="srow"><div class="s-main" lang="${l}">${esc(e.t)}</div><div class="s-sub"><span class="s-pron">${esc(e.r)}</span><span class="s-fr">${esc(e.fr)}</span></div><div class="s-audio"><button type="button" class="play mini" data-say="${esc(e.t)}" data-lang="${l}">▶︎</button></div></div>`).join('')}</div>` : ''}
    <button class="btn primary big">Ajouter à ma bibliothèque et à mes révisions</button>
  </form>`;
  $('#preview').scrollIntoView({ behavior: 'smooth' });
  $('#p').onsubmit = e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    const L = store.lang(l);
    const vid = findByForm(l, d.text) || 'u_' + uid();
    if (!vocab(l, vid)) L.user.vocab[vid] = { w: d.text, r: fd.reading, fr: fd.fr, pos: 'expression', note: [fd.literal, fd.grammar].filter(Boolean).join(' — '), user: true };
    const extra = addWordsToUserVocab(l, d.aiWords, d.text, fd.fr);
    const words = [...new Set([...d.known, ...extra, ...d.aiWords.map(w => findByForm(l, w.w)).filter(Boolean)])].filter(x => x !== vid);
    const item = { id: 'it_' + uid(), text: d.text, reading: fd.reading, fr: fd.fr, literal: fd.literal, grammar: fd.grammar, culture: d.culture, examples: d.examples, source: d.source, work: d.work, words, vocabId: vid, at: Date.now() };
    L.user.library.push(item);
    [vid, ...words].forEach(id => getCard(l, id, true));
    store.saveNow();
    toast('Ajouté ! Cette expression fait maintenant partie de tes révisions.');
    go('#/item/' + item.id);
  };
}

function findItem(id) { for (const l of LANGS) { const it = store.lang(l).user.library.find(x => x.id === id); if (it) return { it, l }; } return {}; }
export function viewItem(id) {
  const { it, l } = findItem(id);
  if (!it) return go('#/library');
  const pr = l === 'ja' && it.reading && /[ぁ-ゟ゠-ヿ]/.test(it.reading) ? `${it.reading} · ${kanaToRomaji(it.reading)}` : it.reading;
  main().innerHTML = `${header('Ma fiche', '#/library')}
    <div class="page" data-lang="${l}">
      <div class="card item-card"><span class="chip">${esc(it.source)}${it.work ? ' — ' + esc(it.work) : ''}</span>
        <div class="big-sent" lang="${l}">${l === 'ar' ? esc(it.text) : segHTML(l, segment(l, it.text))}</div>
        <div class="audio-row"><button class="play" data-say="${esc(it.text)}" data-lang="${l}">▶︎ Normal</button><button class="play slow" data-say-slow="${esc(it.text)}" data-lang="${l}">🐢 Lent</button></div>
        ${pr ? `<p class="word-pron">${esc(pr)}</p>` : ''}<p class="fr-big">${esc(it.fr)}</p>
        ${it.literal ? `<p class="small">📝 ${esc(it.literal)}</p>` : ''}${it.grammar ? `<p class="small">📐 ${esc(it.grammar)}</p>` : ''}${it.culture ? `<p class="small">🌏 ${esc(it.culture)}</p>` : ''}
        <p class="muted small">Ajouté le ${fmtDate(it.at)}</p></div>
      ${it.words.length ? `<div class="card"><h3>Mots</h3><div class="vgrid">${it.words.map(i => vocabCard(l, i)).join('')}</div></div>` : ''}
      ${it.examples?.length ? `<div class="card"><h3>Exemples</h3>${it.examples.map(e => `<div class="srow"><div class="s-main" lang="${l}">${esc(e.t)}</div><div class="s-sub"><span class="s-pron">${esc(e.r)}</span><span class="s-fr">${esc(e.fr)}</span></div><div class="s-audio"><button class="play mini" data-say="${esc(e.t)}" data-lang="${l}">▶︎</button></div></div>`).join('')}</div>` : ''}
      <div class="row gap wrap"><button class="btn primary" id="train">S\u2019entraîner</button>${recognitionAvailable() ? '<button class="btn" id="say">🎙 Prononcer</button>' : ''}<button class="btn ghost" id="del">Supprimer</button></div>
      <p class="speak-res muted"></p>
    </div>`;
  $('#train').onclick = () => {
    const ex = [];
    const allLib = store.lang(l).user.library.filter(x => x.id !== it.id);
    const others = shuffle([...allLib.map(x => x.fr), ...Object.values(DATA[l].vocab).filter(v => v.pos === 'expression').map(v => v.fr)]).filter(x => x !== it.fr).slice(0, 3);
    const otherT = shuffle([...allLib.map(x => x.text), ...Object.values(DATA[l].vocab).filter(v => v.pos === 'expression').map(v => v.w)]).filter(x => x !== it.text).slice(0, 3);
    ex.push({ k: 'mcq', lang: l, skill: 'listening', item: { id: it.vocabId, dir: 'rec' }, prompt: { label: 'Écoute : que signifie cette expression ?', audio: it.text, canSlow: true }, opts: shuffle([it.fr, ...others]).map(t => ({ t, v: t })), ans: it.fr });
    ex.push({ k: 'mcq', lang: l, skill: 'writing', item: { id: it.vocabId, dir: 'prod' }, prompt: { label: 'Comment dit-on…', big: it.fr, fr: true }, opts: shuffle([it.text, ...otherT]).map(t => ({ t, v: t, native: true })), ans: it.text });
    const parts = segment(l, it.text).map(p => p.s);
    if (parts.length >= 2 && parts.length <= 10) ex.push({ k: 'order', lang: l, skill: 'writing', prompt: { label: 'Reconstitue l\u2019expression', big: it.fr, fr: true }, tiles: shuffle(parts.map((x, i) => x + '\u2063' + i)), ans: parts, joiner: l === 'ar' ? ' ' : '', show: it.text, say: it.text });
    const acc = [{ v: it.text, kind: nativeKind(l) }];
    if (it.reading) acc.push({ v: it.reading, kind: l === 'ja' ? (/[a-z]/i.test(it.reading) ? 'romaji' : 'native') : PRON_KIND[l] });
    if (l === 'ja' && it.reading && /[ぁ-ゟ]/.test(it.reading)) acc.push({ v: kanaToRomaji(it.reading), kind: 'romaji' });
    ex.push({ k: 'type', lang: l, skill: 'listening', item: { id: it.vocabId, dir: 'prod' }, prompt: { label: 'Dictée', audio: it.text, canSlow: true }, accept: acc, show: `${esc(it.text)}<br><small>${esc(it.reading || '')}</small>`, long: true });
    ex.push({ k: 'type', lang: l, skill: 'reading', item: { id: it.vocabId, dir: 'rec' }, prompt: { label: 'Traduis en français', big: it.text, say: it.text }, accept: it.fr.split(/[\/;,]| ou /).map(v => ({ v: v.trim(), kind: 'fr' })), show: esc(it.fr), long: true });
    it.words.slice(0, 4).forEach(id => { if (vocab(l, id)) ex.push({ k: 'flash', lang: l, item: { id, dir: 'rec' } }); });
    startSession({ kind: 'review', lang: l, title: it.text, exercises: ex, back: '#/item/' + id });
  };
  const s = $('#say'); if (s) s.onclick = async () => { const r = $('.speak-res'); r.textContent = 'J\u2019écoute…'; try { const a = await listen(l); r.innerHTML = `Entendu : <b lang="${l}">${esc(a[0])}</b>`; } catch (e) { r.textContent = e.message; } };
  $('#del').onclick = async () => { if (await confirmBox('Supprimer cette fiche ?', 'Supprimer')) { const arr = store.lang(l).user.library; arr.splice(arr.indexOf(it), 1); store.saveNow(); go('#/library'); } };
}

// ---------- Conversation ----------
const PERSONAS = {
  ja: ['Une amie japonaise rencontrée dans un café de Tokyo', 'Le réceptionniste d\u2019un hôtel à Kyoto', 'Un senpai de lycée, dans une ambiance de drama scolaire', 'Un vendeur de ramen à Osaka', 'Conversation libre sur les anime et la musique'],
  zh: ['Une amie chinoise rencontrée à Pékin', 'La réceptionniste d\u2019un hôtel à Shanghai', 'Un prince dans un drama historique (registre simple)', 'Un vendeur au marché qui marchande', 'Conversation libre sur les C-dramas'],
  ar: ['Une étudiante rencontrée dans un café à Amman', 'Un marchand du souk de Marrakech', 'Le réceptionniste d\u2019un hôtel au Caire', 'Un guide qui fait visiter une médina', 'Conversation libre sur la culture et les voyages'],
  ko: ['Une amie coréenne rencontrée dans un café de Hongdae', 'Le serveur d\u2019un restaurant de barbecue à Séoul', 'Un camarade de classe, dans une ambiance de drama scolaire (반말)', 'Une vendeuse du marché de Gwangjang', 'Conversation libre sur la K-pop et les K-dramas'],
  en: ['Un entretien d\u2019embauche en anglais (simulation TOEIC / pro)', 'Un examinateur IELTS : Speaking Part 1 et Part 3', 'Une colocataire londonienne', 'Un réceptionniste d\u2019hôtel à New York', 'Débat libre sur un sujet d\u2019essai IELTS']
};
export function viewChat() {
  const lang = cur(), L = store.lang(lang);
  L.chat = L.chat || { persona: PERSONAS[lang][0], msgs: [] };
  const C = L.chat;
  if (!hasKey()) {
    main().innerHTML = `${header('Conversation', '#/explore')}
      <div class="page" data-lang="${lang}"><div class="card"><h3>💬 Un interlocuteur qui te répond et te corrige</h3>
      <p>Cette fonction utilise une IA (Claude, d\u2019Anthropic) : elle engage la conversation dans la langue étudiée, adapte son vocabulaire à ton niveau, corrige tes phrases, les reformule et t\u2019explique tes erreurs en français.</p>
      <p><b>Elle nécessite une clé API personnelle</b> (service externe payant à l\u2019usage, quelques centimes pour une longue conversation avec le modèle économique). La clé est stockée uniquement sur ton téléphone.</p>
      <a class="btn primary" href="#/settings">Ajouter ma clé dans les réglages</a></div>
      <div class="card"><h3>Sans clé : les alternatives hors ligne</h3><p class="small">Le <b>Travel Simulator</b> (réponse libre corrigée) et le mode <b>Jouer la scène</b> des dramas te font déjà pratiquer des dialogues avec correction.</p><div class="row gap"><a class="btn" href="#/travel">✈️ Travel Simulator</a><a class="btn" href="#/scenes">🎬 Jouer une scène</a></div></div></div>`;
    return;
  }
  const msgHTML = m => m.role === 'user'
    ? `<div class="line right"><div class="bubble"><div class="b-main" lang="${lang}">${esc(m.content)}</div>${m.fb ? fbHTML(m.fb) : ''}</div></div>`
    : `<div class="line left"><div class="who">🗣</div><div class="bubble"><div class="b-main" lang="${lang}">${esc(m.content)}</div>${m.reading ? `<div class="b-r show">${esc(m.reading)}</div>` : ''}<div class="b-t">${esc(m.fr || '')}</div><div class="b-audio"><button class="play mini" data-say="${esc(m.content)}" data-lang="${lang}">▶︎</button><button class="play mini slow" data-say-slow="${esc(m.content)}" data-lang="${lang}">🐢</button><button class="mini-btn" onclick="this.closest('.bubble').querySelector('.b-t').classList.toggle('show')">FR</button></div>${(m.words || []).length ? `<div class="words">${m.words.map((w, k) => `<button class="wchip" data-addw='${esc(JSON.stringify(w))}'>＋ <b lang="${lang}">${esc(w.w)}</b> ${esc(w.fr)}</button>`).join('')}</div>` : ''}</div></div>`;
  const fbHTML = fb => !fb.has_errors && !fb.natural ? '<div class="fb-ok">✓ Correct</div>' : `<div class="fb-box">${fb.has_errors && fb.corrected ? `<div><b>Correction :</b> <span lang="${lang}">${esc(fb.corrected)}</span></div>` : ''}${fb.natural ? `<div><b>Plus naturel :</b> <span lang="${lang}">${esc(fb.natural)}</span></div>` : ''}${fb.explanation_fr ? `<div class="small">${esc(fb.explanation_fr)}</div>` : ''}</div>`;
  main().innerHTML = `${header('Conversation', '#/explore')}
    <div class="page chat-page" data-lang="${lang}">
      <div class="row gap"><select id="persona" class="grow">${PERSONAS[lang].map(p => `<option ${p === C.persona ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select><button class="btn small ghost" id="reset">Nouvelle</button></div>
      <p class="muted small">Niveau utilisé : ${esc(chatLevel(lang))}. Écris dans la langue (ou en français si tu bloques).</p>
      <div class="chat" id="chat">${C.msgs.map(msgHTML).join('') || `<p class="muted center">Écris un premier message, ou touche « Commencer ».</p><div class="center"><button class="btn" id="kick">Commencer la conversation</button></div>`}</div>
      <form class="chat-in" id="f"><textarea id="in" data-kb="${lang}" rows="1" placeholder="${({ ja: '日本語で…', zh: '用中文…', ar: 'بالعربية…', ko: '한국어로…', en: 'In English…' })[lang]}" lang="${lang}"></textarea>${recognitionAvailable() ? '<button type="button" class="icon-btn" id="mic">🎙</button>' : ''}<button class="btn primary">Envoyer</button></form>
    </div>`;
  const chat = $('#chat');
  chat.scrollTop = chat.scrollHeight;
  const send = async (text) => {
    if (text) C.msgs.push({ role: 'user', content: text });
    store.save();
    chat.innerHTML = C.msgs.map(msgHTML).join('') + '<div class="typing">…</div>';
    chat.scrollTop = chat.scrollHeight;
    const history = C.msgs.slice(-20).map(m => ({ role: m.role, content: m.content }));
    if (!history.length || history[0].role !== 'user') history.unshift({ role: 'user', content: '(Commence la conversation en te présentant brièvement selon ton rôle.)' });
    try {
      const r = await chatTurn(lang, chatLevel(lang), C.persona, history);
      const lastUser = [...C.msgs].reverse().find(m => m.role === 'user');
      if (text && lastUser) { lastUser.fb = { has_errors: r.has_errors, corrected: r.corrected, natural: r.natural, explanation_fr: r.explanation_fr }; if (r.has_errors) { const s = store.lang(lang).skills.writing; s.push({ t: Date.now(), ok: 0 }); } else store.lang(lang).skills.writing.push({ t: Date.now(), ok: 1 }); }
      C.msgs.push({ role: 'assistant', content: r.reply, reading: r.reply_reading, fr: r.reply_fr, words: r.new_words });
      if (C.msgs.length > 60) C.msgs.splice(0, C.msgs.length - 60);
      store.save();
      speak(r.reply, lang);
    } catch (e) { toast(e.message, 4500); if (text) { C.msgs.pop(); $('#in').value = text; } }
    viewChat();
  };
  $('#f').onsubmit = e => { e.preventDefault(); const v = $('#in').value.trim(); if (v) send(v); };
  $('#in').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#f').requestSubmit(); } });
  const kick = $('#kick'); if (kick) kick.onclick = () => send(null);
  $('#persona').onchange = e => { C.persona = e.target.value; C.msgs = []; store.save(); viewChat(); };
  $('#reset').onclick = () => { C.msgs = []; store.save(); viewChat(); };
  const mic = $('#mic'); if (mic) mic.onclick = async () => { try { const a = await listen(lang); $('#in').value = a[0]; } catch (e) { toast(e.message); } };
  $$('[data-addw]').forEach(b => b.onclick = () => { const w = JSON.parse(b.dataset.addw); const ids = addWordsToUserVocab(lang, [{ ...w, pos: 'mot' }], '', ''); ids.forEach(id => getCard(lang, id, true)); store.save(); b.disabled = true; b.textContent = '✓ ' + w.w; toast(ids.length ? 'Ajouté à tes révisions' : 'Déjà dans le dictionnaire'); });
}

// ---------- Profil / tableau de bord ----------
export function viewProfile() {
  const lang = cur(), L = store.lang(lang), d = DATA[lang];
  const c = counts(lang);
  const totalV = Object.keys(allVocab(lang)).length;
  const lessonsAll = d.units.flatMap(u => u.lessons);
  const done = lessonsAll.filter(l => L.lessons[l.id]?.done).length;
  const sk = k => skillScore(lang, k);
  const expr = (() => { const a = sk('writing'), b = sk('speaking'); const n = a.n + b.n; return { acc: n ? (a.acc * a.n + b.acc * b.n) / n : 0, n, total: a.total + b.total }; })();
  const reading = sk('reading'), listening = sk('listening');
  const days = []; const dd = new Date(); dd.setDate(dd.getDate() - 69);
  for (let i = 0; i < 70; i++) { days.push({ k: today(dd), n: L.days[today(dd)] || 0 }); dd.setDate(dd.getDate() + 1); }
  const max = Math.max(1, ...days.map(x => x.n));
  const bar = (label, s, extra = '') => `<div class="skill"><span>${label}</span><div class="bar"><span style="width:${Math.round(s.acc * 100)}%"></span></div><b>${s.n ? pct(s.acc) : '—'}</b><small class="muted">${s.total} réponses${extra}</small></div>`;
  const scenesDone = Object.values(L.scenes).filter(x => x.done).length, cultDone = Object.values(L.culture).filter(x => x.done).length;
  main().innerHTML = `${header('Profil')}
    <div class="page" data-lang="${lang}">
      ${profile().name ? `<p class="greet">👤 <b>${esc(profile().name)}</b> <a class="small" href="#/settings">modifier</a></p>` : ''}
      <div class="row gap wrap"><a class="btn" href="#/rewards">🏅 Récompenses</a><a class="btn" href="#/calendar">📅 Calendrier</a></div>
      <div class="lang-summary">${LANGS.map(l => { const C = counts(l); return `<button class="ls ${l === lang ? 'on' : ''}" data-l="${l}"><span class="lp-flag l-${l}">${META[l].flag}</span><b>${META[l].name}</b><small>${esc(currentLevel(l) || 'Débutant')} · ${C.mastered} maîtrisés</small></button>`; }).join('')}</div>
      <div class="card"><h3>Niveau</h3><p class="lvl-big">${esc(levelLabel(lang))}</p><a class="btn small" href="#/levels">Objectifs et évaluations ›</a></div>
      <div class="card"><h3>Compétences <small class="muted">(précision sur les 60 dernières réponses)</small></h3>
        ${bar('📖 Lecture', reading, ` · ${scenesDone} scène(s), ${cultDone} article(s)`)}${bar('🎧 Écoute', listening)}${bar('✍️ Expression', expr)}</div>
      <div class="card"><h3>Vocabulaire</h3>
        <div class="stack-bar">${['mastered', 'recognized', 'learning', 'forgotten', 'confused'].map(k => `<span style="flex:${c[k]};background:var(--c-${k})"></span>`).join('')}<span style="flex:${Math.max(0, totalV - Object.keys(L.srs).length)};background:var(--c-new)"></span></div>
        <div class="legend">${['mastered', 'recognized', 'learning', 'forgotten', 'confused'].map(k => `<span class="lg"><i style="background:var(--c-${k})"></i>${CAT_LABEL[k]} <b>${c[k]}</b></span>`).join('')}<span class="lg"><i style="background:var(--c-new)"></i>${CAT_LABEL.new} <b>${Math.max(0, totalV - Object.keys(L.srs).length)}</b></span></div>
        <p class="muted small">Leçons terminées : ${done}/${lessonsAll.length}. Ce chiffre n\u2019indique pas la maîtrise : seuls les mots revus avec succès sur plusieurs semaines sont « maîtrisés ».</p></div>
      <div class="card"><h3>Régularité <small class="muted">· ${streakDays(lang)} jour(s) d\u2019affilée</small></h3><div class="heat">${days.map(x => `<i title="${x.k} : ${x.n}" style="opacity:${x.n ? 0.25 + 0.75 * x.n / max : 0.08}"></i>`).join('')}</div><p class="muted small">10 dernières semaines</p></div>
      <div class="card"><h3>Historique des séances</h3>${L.history.length ? `<div class="hist">${L.history.slice(-25).reverse().map(h => `<div class="h-row"><span>${fmtDateTime(h.at)}</span><b>${esc(h.title || h.type)}</b><span>${h.n ? pct(h.ok / h.n) : '—'}</span></div>`).join('')}</div>` : '<p class="muted">Aucune séance pour l\u2019instant.</p>'}</div>
      <div class="row gap wrap"><a class="btn" href="#/settings">⚙️ Réglages & sauvegarde</a><a class="btn" href="#/dict">📖 Dictionnaire</a></div>
    </div>`;
  $$('[data-l]').forEach(b => b.onclick = () => { store.state.settings.lang = b.dataset.l; document.documentElement.dataset.lang = b.dataset.l; store.save(); viewProfile(); });
}

// ---------- Réglages ----------
export function viewSettings() {
  const S = store.state.settings;
  const voices = LANGS.map(l => ({ l, v: voiceFor(l) }));
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  setTimeout(() => {
    if (!('caches' in window)) return;
    caches.keys().then(k => { const v = k.find(x => /^mosaique-[0-9a-f]+$/.test(x)); const el = document.getElementById('app-ver'); if (el) el.textContent = v ? v.slice(9) : 'non installée'; });
    const fb = document.getElementById('force-up');
    if (fb) fb.onclick = async () => {
      fb.disabled = true; fb.textContent = 'Mise à jour…'; await store.saveNow();
      const keys = await caches.keys(); await Promise.all(keys.filter(x => x !== 'mosaique-dict-v1').map(x => caches.delete(x)));
      const regs = await navigator.serviceWorker?.getRegistrations?.() || []; await Promise.all(regs.map(r => r.unregister()));
      location.reload();
    };
  }, 0);
  setTimeout(mountMeCard, 0);
  main().innerHTML = `${header('Réglages', '#/profile')}
    <div class="page">
      ${meCardHTML()}
      <div class="card"><h3>🔄 Version de l\u2019application</h3><p class="small">Version installée : <b id="app-ver">…</b>. Les mises à jour s\u2019installent seules à l\u2019ouverture ; si une nouveauté n\u2019apparaît pas, force la mise à jour (ta progression n\u2019est pas touchée).</p><button class="btn" id="force-up">Forcer la mise à jour</button></div>
      <div class="card"><h3>💾 Sauvegarde de ta progression</h3>
        <p class="small">Ta progression (acquis, erreurs, révisions, bibliothèque) est enregistrée <b>automatiquement sur ce téléphone</b>, à chaque réponse. Elle reste là quand tu fermes l\u2019application, même plusieurs semaines.</p>
        <p class="small muted">Stockage protégé : ${store.persisted === true ? '✅ oui (le système ne l\u2019effacera pas)' : store.persisted === false ? '⚠️ non garanti par le navigateur — fais des sauvegardes régulières' : 'inconnu'} · ${standalone ? '✅ application installée' : '⚠️ ouverte dans Safari : installe-la sur l\u2019écran d\u2019accueil (voir plus bas)'}</p>
        <p class="small muted">Dernière sauvegarde exportée : ${S.lastBackup ? fmtDateTime(S.lastBackup) : 'jamais'}</p>
        <div class="row gap wrap"><button class="btn primary" id="export">Exporter une sauvegarde</button><label class="btn">Restaurer…<input type="file" id="import" accept=".json,application/json" hidden></label></div>
        <p class="muted small">Le fichier peut être enregistré dans Fichiers / iCloud Drive. Il sert aussi à transférer ta progression vers un autre appareil.</p></div>

      <div class="card"><h3>🎨 Apparence</h3><div class="seg">${[['auto', 'Automatique'], ['light', 'Clair'], ['dark', 'Sombre']].map(([k, n]) => `<button class="${S.theme === k ? 'on' : ''}" data-th="${k}">${n}</button>`).join('')}</div></div>

      <div class="card"><h3>🔊 Audio</h3>
        <label>Vitesse de lecture : <b id="rv">${S.rate.toFixed(2)}</b><input type="range" min="0.6" max="1.3" step="0.05" value="${S.rate}" id="rate"></label>
        ${voices.map(({ l, v }) => `<div class="row between"><span>${META[l].name} : ${v ? esc(v.name) : '<span class="warn-t">aucune voix trouvée</span>'}</span><button class="btn small" data-test="${l}">Tester</button></div>`).join('')}
        <p class="muted small">Les voix sont celles de ton iPhone et fonctionnent hors ligne. <b>Pas de son ?</b> Vérifie le mode silencieux (bouton sur le côté) et le volume. Pour une meilleure qualité : Réglages iOS → Accessibilité → Contenu énoncé → Voix → télécharge les voix « améliorées » en japonais, chinois et arabe.</p>
        <p class="muted small">Reconnaissance vocale : ${recognitionAvailable() ? '✅ disponible (évaluation approximative)' : '❌ non disponible dans ce navigateur — les exercices oraux sont remplacés par l\u2019écrit'}.</p></div>

      <div class="card"><h3>✨ Fonctions IA (facultatives)</h3>
        <p class="small">La <b>conversation</b>, l\u2019<b>analyse automatique</b> d\u2019une expression et l\u2019analyse de paroles utilisent l\u2019API de Claude (Anthropic). Tout le reste de l\u2019application fonctionne sans.</p>
        <label>Clé API Anthropic<input type="password" id="key" value="${esc(S.apiKey)}" placeholder="sk-ant-…" autocomplete="off"></label>
        <label>Modèle<select id="model">${MODELS.map(m => `<option value="${m.id}" ${S.model === m.id ? 'selected' : ''}>${esc(m.label)}</option>`).join('')}</select></label>
        <div class="row gap"><button class="btn primary" id="savekey">Enregistrer</button>${S.apiKey ? '<button class="btn ghost" id="delkey">Effacer la clé</button>' : ''}</div>
        <details class="small"><summary>Coût, sécurité, comment obtenir une clé</summary>
          <p><b>Obtenir une clé :</b> crée un compte sur console.anthropic.com (distinct de ton abonnement Claude), ajoute un petit crédit (5 $ suffisent pour longtemps), puis « API Keys » → « Create Key ». Fixe une limite de dépense mensuelle dans la console.</p>
          <p><b>Coût indicatif :</b> un échange de conversation ≈ 1 500 jetons. Avec Claude Haiku 5.5 : environ 0,1 centime par échange ; avec Sonnet 5.5 : ≈ 1 à 2 centimes ; avec Opus 5.5 (par défaut, le plus fin) : ≈ 2 à 4 centimes.</p>
          <p><b>Sécurité :</b> la clé est enregistrée uniquement dans le stockage de ce téléphone. Elle n\u2019est jamais dans le code publié, ni dans les sauvegardes exportées. Elle est envoyée directement à l\u2019API d\u2019Anthropic, sans serveur intermédiaire.</p>
          <p><b>Alternative gratuite :</b> sans clé, utilise le Travel Simulator et le mode « Jouer la scène », qui corrigent tes réponses hors ligne.</p>
        </details></div>

      <div class="card"><h3>📱 Installer sur l\u2019iPhone</h3><ol class="small"><li>Ouvre ce lien dans <b>Safari</b>.</li><li>Touche le bouton <b>Partager</b> (carré avec une flèche).</li><li>Choisis <b>« Sur l\u2019écran d\u2019accueil »</b>, puis « Ajouter ».</li><li>Lance toujours Mosaïque depuis son icône : c\u2019est là que ta progression est conservée (l\u2019app installée et l\u2019onglet Safari ont des stockages séparés).</li></ol></div>

      <div class="card danger"><h3>Réinitialiser</h3><div class="row gap wrap">${LANGS.map(l => `<button class="btn ghost small" data-reset="${l}">Effacer ${META[l].name}</button>`).join('')}</div></div>
      <p class="muted small center">Mosaïque · v1.0 · fonctionne hors ligne · données stockées sur ton appareil</p>
    </div>`;
  $('#export').onclick = async () => {
    const json = store.exportJSON();
    const name = `mosaique-sauvegarde-${today()}.json`;
    const file = new File([json], name, { type: 'application/json' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: 'Sauvegarde Mosaïque' });
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
      S.lastBackup = Date.now(); store.saveNow(); toast('Sauvegarde exportée'); viewSettings();
    } catch (e) { if (e.name !== 'AbortError') toast('Export impossible : ' + e.message); }
  };
  $('#import').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    if (!(await confirmBox('Remplacer ta progression actuelle par celle de ce fichier ?', 'Restaurer'))) return;
    try { await store.importJSON(await f.text()); applyTheme(); toast('Progression restaurée'); go('#/'); } catch (err) { toast('Fichier invalide : ' + err.message, 4000); }
  };
  $$('[data-th]').forEach(b => b.onclick = () => { S.theme = b.dataset.th; store.save(); applyTheme(); viewSettings(); });
  $('#rate').oninput = e => { S.rate = +e.target.value; $('#rv').textContent = S.rate.toFixed(2); store.save(); };
  $$('[data-test]').forEach(b => b.onclick = () => speak({ ja: 'こんにちは、よろしくお願いします。', zh: '你好，很高兴认识你。', ar: 'مَرْحَبًا، كَيْفَ حَالُكَ؟', ko: '안녕하세요, 만나서 반가워요.', en: 'Hello, nice to meet you.' }[b.dataset.test], b.dataset.test));
  $('#savekey').onclick = () => { S.apiKey = $('#key').value.trim(); S.model = $('#model').value; store.saveNow(); toast('Réglages IA enregistrés'); viewSettings(); };
  const dk = $('#delkey'); if (dk) dk.onclick = () => { S.apiKey = ''; store.saveNow(); viewSettings(); };
  $$('[data-reset]').forEach(b => b.onclick = async () => { if (await confirmBox(`Effacer toute ta progression en ${META[b.dataset.reset].name} ? Pense à exporter une sauvegarde avant.`, 'Effacer')) { await store.resetLang(b.dataset.reset); toast('Progression effacée'); } });
}
