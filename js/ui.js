// Aides d'interface partagées.
import { store } from './store.js';
import { vocab, META, readingOf, romajiOf, sentenceHTML, surface, pron } from './content.js';
import { getCard, category, CAT_LABEL } from './srs.js';
import { speak } from './speech.js';
import { esc } from './textutil.js';
import { lookupLinks } from './lyrics.js';
import { lookupWord, dictLoaded, dictWanted, loadDict } from './dict.js';
import { pronOfVocab } from './exercises.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
export const cur = () => store.state.settings.lang;
export const go = h => { location.hash = h; };

export function toast(msg, ms = 2200) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, ms);
}

export function sheet(html, { onMount } = {}) {
  closeSheet();
  const wrap = document.createElement('div');
  wrap.className = 'sheet-wrap';
  wrap.innerHTML = `<div class="sheet-bg"></div><div class="sheet" role="dialog"><div class="sheet-handle"></div>${html}</div>`;
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add('open'));
  wrap.querySelector('.sheet-bg').onclick = closeSheet;
  onMount && onMount(wrap.querySelector('.sheet'));
  return wrap;
}
export function closeSheet() {
  $$('.sheet-wrap').forEach(w => { w.classList.remove('open'); setTimeout(() => w.remove(), 250); });
}
export function confirmBox(msg, okLabel = 'Confirmer') {
  return new Promise(res => {
    sheet(`<p class="sheet-msg">${esc(msg)}</p><div class="row gap end"><button class="btn ghost" data-a="no">Annuler</button><button class="btn primary" data-a="ok">${esc(okLabel)}</button></div>`, {
      onMount: s => { s.querySelector('[data-a=no]').onclick = () => { closeSheet(); res(false); }; s.querySelector('[data-a=ok]').onclick = () => { closeSheet(); res(true); }; }
    });
  });
}

export function isFav(lang, id) { return store.lang(lang).favs.includes(id); }
export function toggleFav(lang, id) {
  const f = store.lang(lang).favs; const i = f.indexOf(id);
  if (i >= 0) f.splice(i, 1); else f.push(id);
  store.save(); return i < 0;
}
export function addToReview(lang, id) {
  const c = getCard(lang, id, false);
  if (c) return false;
  getCard(lang, id, true); store.save(); return true;
}

// Fiche dictionnaire en feuille glissante.
const ROLE = [
  [/particule/i, 'Particule : petit mot grammatical qui indique la fonction du mot qui le précède (sujet, thème, objet, lieu…) ou nuance la phrase.'],
  [/verbe/i, 'Verbe : le cœur de la phrase, il exprime l\u2019action ou l\u2019état.'],
  [/adjectif/i, 'Adjectif : décrit une qualité ; il peut qualifier un nom ou servir de prédicat.'],
  [/adverbe/i, 'Adverbe : précise le verbe, l\u2019adjectif ou toute la phrase (temps, degré, manière).'],
  [/pronom/i, 'Pronom : remplace une personne ou une chose déjà connue.'],
  [/nom|lieu|personne/i, 'Nom : désigne une personne, une chose, un lieu ou une idée ; il peut être sujet, objet ou complément.'],
  [/préposition/i, 'Préposition : relie un nom au reste de la phrase (lieu, moyen, origine…).'],
  [/conjonction/i, 'Conjonction : relie deux mots ou deux propositions.'],
  [/copule/i, 'Copule : relie le sujet à ce qu\u2019on dit de lui (« être »).'],
  [/expression|interjection|formule/i, 'Expression figée : s\u2019apprend telle quelle, comme un bloc.'],
  [/classificateur|compteur/i, 'Classificateur : s\u2019intercale entre un nombre (ou un démonstratif) et le nom.'],
  [/nombre/i, 'Nombre.']
];
function roleOf(pos) { const r = ROLE.find(([re]) => re.test(pos || '')); return r ? r[1] : ''; }

export function wordSheet(lang, id, tok, ctx, extra = {}) {
  const v = id ? vocab(lang, id) : null;
  const ctxHTML = ctx && ctx.text ? `<div class="word-ctx"><p class="muted small">Dans cette phrase</p><div class="row gap"><span lang="${lang}" class="${lang === 'ar' ? 'rtl' : ''}">${esc(ctx.text)}</span><button class="play mini" data-say="${esc(ctx.text)}" data-lang="${lang}" aria-label="Réécouter la phrase">▶︎</button><button class="play mini" data-say-slow="${esc(ctx.text)}" data-lang="${lang}" aria-label="Phrase au ralenti">🐢</button></div>${ctx.fr ? `<p class="small">${esc(ctx.fr)}</p>` : ''}</div>` : '';
  if (!v) {
    // pas dans les leçons : on regarde dans le grand dictionnaire (chargé s'il a déjà été téléchargé)
    if (!dictLoaded(lang) && dictWanted(lang) && !extra._tried) { loadDict(lang).catch(() => {}).finally(() => wordSheet(lang, id, tok, ctx, { ...extra, _tried: true })); return; }
    const de = dictLoaded(lang) ? lookupWord(lang, tok, extra.base) : null;
    const kana = extra.kana && extra.kana !== tok ? extra.kana : '';
    const pr = [kana, extra.rom].filter(Boolean).join(' · ');
    const look = (de && de.w) || extra.base || tok || '';
    const links = lookupLinks(lang, look);
    sheet(`<div class="word-head"><div class="word-big" lang="${lang}">${esc(tok)}</div>${tok ? `<div class="word-audio"><button class="play" data-say="${esc(tok)}" data-lang="${lang}">▶︎</button><button class="play slow" data-say-slow="${esc(tok)}" data-lang="${lang}">🐢</button><button class="play" data-recw="${esc(tok)}" data-lang="${lang}" aria-label="M\u2019enregistrer">🎙</button></div>` : ''}</div>
      ${pr && !de ? `<p class="word-pron">${esc(pr)}</p>` : ''}
      ${de ? dictEntryHTML(lang, de, tok) : `${extra.base ? `<p class="small">Forme de dictionnaire : <b lang="${lang}">${esc(extra.base)}</b></p>` : ''}
        <p class="muted small">${lang === 'en' ? 'Ce mot n\u2019est pas encore dans le vocabulaire du parcours. Tu peux l\u2019ajouter à tes mots avec sa traduction.' : dictWanted(lang) ? 'Ce mot n\u2019est ni dans tes leçons ni dans le grand dictionnaire.' : `Ce mot n\u2019est pas dans tes leçons. <a href="#/dict" onclick="document.querySelectorAll('.sheet-wrap').forEach(w=>w.remove())">Télécharge le grand dictionnaire</a> pour voir son sens automatiquement.`}</p>`}
      ${ctxHTML}
      ${de ? `<button class="btn primary" id="add-dict">＋ Ajouter à mes mots et à mes révisions</button><details class="mt"><summary class="small">Noter un autre sens</summary>` : '<p class="muted small">Note son sens pour l\u2019ajouter à tes mots et à tes révisions :</p>'}
      <form class="row gap" id="add-mean"><input name="fr" placeholder="Sens en français" required style="flex:1" value="${de ? esc((de.fr || '').split(',')[0]) : ''}"><button class="btn ${de ? '' : 'primary'}">Ajouter</button></form>${de ? '</details>' : ''}
      <p class="small muted mt">Autres dictionnaires : ${links.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join(' · ')}</p>`, {
      onMount: s => {
        const note = [extra.base ? `Forme de dictionnaire : ${extra.base}` : '', ctx && ctx.text ? `Vu dans : ${ctx.text}${ctx.fr ? ' — ' + ctx.fr : ''}` : ''].filter(Boolean).join(' · ');
        const ad = s.querySelector('#add-dict');
        if (ad) ad.onclick = () => { addDictEntry(lang, de, note); closeSheet(); window.dispatchEvent(new HashChangeEvent('hashchange')); };
        s.querySelector('#add-mean').onsubmit = e => {
          e.preventDefault();
          const fr = e.target.fr.value.trim(); if (!fr) return;
          const nid = 'u_' + Math.random().toString(36).slice(2, 10);
          const r = lang === 'ja' ? (extra.kana || (de && de.r) || tok) : (extra.rom || (de && de.rom) || '');
          store.lang(lang).user.vocab[nid] = { w: tok, r, fr, pos: (de && de.pos) || 'mot', ex: null, exfr: '', note, user: true };
          addToReview(lang, nid); store.save();
          toast('Ajouté à tes mots et à tes révisions');
          closeSheet();
          window.dispatchEvent(new HashChangeEvent('hashchange'));
        };
      }
    });
    return;
  }
  const c = getCard(lang, id);
  const cat = category(c);
  const pr = pronOfVocab(lang, v);
  const posHTML = v.positions ? `<div class="positions">${Object.entries(v.positions).map(([k, f]) => `<div><span lang="ar">${esc(f)}</span><small>${k}</small></div>`).join('')}</div>` : '';
  sheet(`
    <div class="word-head"><div class="word-big" lang="${lang}">${esc(v.w)}</div>
      <div class="word-audio"><button class="play" data-say="${esc(v.say || v.w)}" data-lang="${lang}">▶︎</button><button class="play slow" data-say-slow="${esc(v.say || v.w)}" data-lang="${lang}">🐢</button><button class="play" data-recw="${esc(v.say || v.w)}" data-lang="${lang}" aria-label="M\u2019enregistrer">🎙</button></div></div>
    ${pr ? `<p class="word-pron">${esc(pr)}</p>` : ''}
    <p class="word-fr">${esc(v.fr)}</p>
    <p class="word-pos"><span class="chip">${esc(v.pos || '')}</span> <span class="chip cat-${cat}">${CAT_LABEL[cat]}</span></p>
    ${roleOf(v.pos) && !v.positions ? `<p class="small muted">${roleOf(v.pos)}</p>` : ''}
    ${ctxHTML}
    ${posHTML}
    ${v.tip ? `<p class="word-deco">${v.tip}</p>` : ''}
    ${v.deco ? `<p class="word-deco">🧩 ${esc(v.deco)}</p>` : ''}
    ${v.note ? `<p class="word-deco">📝 ${esc(v.note)}</p>` : ''}
    ${v.ex ? `<div class="word-ex"><div>${sentenceHTML(lang, v.ex)} <button class="play mini" data-say="${esc(surface(lang, v.ex))}" data-lang="${lang}">▶︎</button></div><small>${esc(pron(lang, v.ex))}</small><p>${esc(v.exfr || '')}</p></div>` : ''}
    <div class="row gap wrap">
      <button class="btn ${isFav(lang, id) ? 'primary' : ''}" data-a="fav">${isFav(lang, id) ? '★ Favori' : '☆ Ajouter aux favoris'}</button>
      <button class="btn" data-a="srs" ${c ? 'disabled' : ''}>${c ? '✓ Dans mes révisions' : '＋ Ajouter aux révisions'}</button>
    </div>`, {
    onMount: s => {
      speak(v.say || v.w, lang);
      s.querySelector('[data-a=fav]').onclick = e => { const on = toggleFav(lang, id); e.target.classList.toggle('primary', on); e.target.textContent = on ? '★ Favori' : '☆ Ajouter aux favoris'; };
      s.querySelector('[data-a=srs]').onclick = e => { addToReview(lang, id); e.target.disabled = true; e.target.textContent = '✓ Dans mes révisions'; toast('Ajouté à tes révisions'); };
    }
  });
}

// Fiche d'une entrée du grand dictionnaire.
export function dictEntryHTML(lang, e, shownAs) {
  const extra = !e.x ? '' : lang === 'ja' ? `Autres graphies : ${e.x.split('|').join(' · ')}` : lang === 'zh' ? [e.x.split('|')[0] && `Traditionnel : ${e.x.split('|')[0]}`, e.x.split('|')[1] && `Classificateur : ${e.x.split('|')[1]}`].filter(Boolean).join(' · ') : lang === 'ko' ? `Hanja : ${e.x}` : `Racine : ${e.x}`;
  return `<div class="dict-entry">
    ${shownAs !== undefined && shownAs !== e.w ? `<p class="small">Forme de dictionnaire : <b lang="${lang}" class="${lang === 'ar' ? 'rtl' : ''}">${esc(e.disp || e.w)}</b> <button class="play mini" data-say="${esc(e.disp || e.w)}" data-lang="${lang}">▶︎</button></p>` : ''}
    <p class="word-pron">${esc([lang === 'ja' && e.r, e.rom].filter(Boolean).join(' · '))}${e.pos ? ` <span class="chip">${esc(e.pos)}</span>` : ''}</p>
    ${e.fr ? `<p class="word-fr">${esc(e.fr)}</p>` : ''}
    ${e.en ? `<p class="small ${e.fr ? 'muted' : ''}"><span class="chip">EN</span> ${esc(e.en)}</p>` : ''}
    ${extra ? `<p class="small muted" lang="${lang}">${esc(extra)}</p>` : ''}
  </div>`;
}
export function addDictEntry(lang, e, note = '') {
  const U = store.lang(lang).user.vocab;
  const ex = Object.entries(U).find(([, v]) => v.w === (e.disp || e.w));
  const nid = ex ? ex[0] : 'u_' + Math.random().toString(36).slice(2, 10);
  if (!ex) U[nid] = { w: e.disp || e.w, r: lang === 'ja' ? (e.r || e.w) : (e.rom || ''), fr: e.fr ? e.fr.split(/ ?[,;] ?/).slice(0, 3).join(', ') : `(en anglais) ${e.en.split(' ; ')[0]}`, pos: e.pos || 'mot', ex: null, exfr: '', note: [e.fr && e.en ? 'EN : ' + e.en : '', note].filter(Boolean).join(' · '), user: true, dict: true };
  addToReview(lang, nid); store.save();
  toast('Ajouté à tes mots et à tes révisions');
  return nid;
}

export function vocabCard(lang, id) {
  const v = vocab(lang, id); if (!v) return '';
  const cat = category(getCard(lang, id));
  return `<button class="vcard" data-word="${esc(id)}" data-lang="${lang}"><span class="vc-w" lang="${lang}">${esc(v.w)}</span><span class="vc-r">${esc(pronOfVocab(lang, v))}</span><span class="vc-fr">${esc(v.fr)}</span><span class="dot" style="background:var(--c-${cat})"></span></button>`;
}

export function header(title, back) {
  return `<header class="top"><div class="top-l">${back ? `<a class="icon-btn" href="${back}" aria-label="Retour">‹</a>` : ''}<h1>${esc(title)}</h1></div>${langSwitch()}</header>`;
}
export function langSwitch() {
  const l = cur();
  return `<button class="lang-pill" data-a="lang-switch" aria-label="Changer de langue"><span class="lp-flag l-${l}">${META[l].flag}</span><span>${META[l].name}</span><span class="caret">▾</span></button>`;
}
export function openLangPicker(onChange) {
  sheet(`<h3>Langue étudiée</h3><p class="muted">Chaque langue a sa propre progression, ses révisions et ses statistiques.</p>
    <div class="lang-list">${Object.entries(META).map(([k, m]) => `<button class="lang-opt ${k === cur() ? 'on' : ''}" data-l="${k}"><span class="lp-flag big l-${k}">${m.flag}</span><span><b>${m.name}</b><small lang="${k}">${m.native}</small></span></button>`).join('')}</div>`, {
    onMount: s => s.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { store.state.settings.lang = b.dataset.l; store.save(); closeSheet(); document.documentElement.dataset.lang = b.dataset.l; onChange && onChange(); })
  });
}

export const pct = x => Math.round(x * 100) + ' %';
export function fmtDate(t) { return new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }); }
export function fmtDateTime(t) { return new Date(t).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }

// Délégation globale : audio, mots cliquables.
export function installGlobalHandlers() {
  document.addEventListener('click', e => {
    const say = e.target.closest('[data-say]');
    if (say) { e.preventDefault(); e.stopPropagation(); speak(say.dataset.say, say.dataset.lang || say.closest('[data-lang]')?.dataset.lang || cur()); return; }
    const slow = e.target.closest('[data-say-slow]');
    if (slow) { e.preventDefault(); e.stopPropagation(); speak(slow.dataset.saySlow, slow.dataset.lang || slow.closest('[data-lang]')?.dataset.lang || cur(), { slow: true }); return; }
    const w = e.target.closest('[data-word]');
    if (w) { e.preventDefault(); wordSheet(w.dataset.lang || cur(), w.dataset.word); return; }
    const rw = e.target.closest('[data-recw]');
    if (rw) { e.preventDefault(); e.stopPropagation(); import('./views-pron.js').then(m => m.recordSheet(rw.dataset.lang || cur(), rw.dataset.recw)); return; }
    const tok = e.target.closest('.tok');
    if (tok && !e.target.closest('.opt') && !e.target.closest('.tile')) {
      e.preventDefault();
      const lang = tok.closest('[lang]')?.getAttribute('lang') || cur();
      const L2 = ['ja', 'zh', 'ar', 'ko', 'en'].includes(lang) ? lang : cur();
      const sentEl = tok.closest('.sent');
      let ctx = null;
      if (sentEl && sentEl.querySelectorAll('.tok').length > 1) {
        const cl = sentEl.cloneNode(true); cl.querySelectorAll('rt').forEach(r => r.remove()); const text = L2 === 'ar' ? [...cl.children].map(x => x.textContent).join(' ').replace(/ ([،؟!.])/g, '$1') : cl.textContent.trim();
        const box = sentEl.closest('[data-fr]') || sentEl.closest('.srow, .bubble, .line, .word-ex, .run-sent');
        const fr = box ? (box.dataset.fr || box.querySelector('.s-fr, .b-t, .l-fr')?.textContent || '') : '';
        ctx = { text, fr };
      }
      wordSheet(L2, tok.dataset.id, tok.dataset.tok, ctx, { rom: tok.dataset.rom, kana: tok.dataset.kana, base: tok.dataset.base });
      return;
    }
    const ls = e.target.closest('[data-a=lang-switch]');
    if (ls) { openLangPicker(() => window.dispatchEvent(new HashChangeEvent('hashchange'))); }
  });
}
