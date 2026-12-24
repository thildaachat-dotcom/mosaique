// Présentation au premier lancement (prénom, naissance, langues, but) et écran « Bienvenue » à chaque ouverture.
import { store, LANGS } from './store.js';
import { META } from './content.js';
import { esc } from './textutil.js';
import { profile } from './calendar.js';

export const GOALS = [
  ['school', '🎓', 'L\u2019école ou les études'],
  ['work', '💼', 'Le travail'],
  ['fun', '💖', 'Mon plaisir'],
  ['travel', '✈️', 'Voyager'],
  ['pop', '🎬', 'Dramas, anime, musique'],
  ['people', '🫶', 'Parler avec des proches'],
  ['exam', '📝', 'Un examen officiel']
];
const HELLO = { ja: ['おはよう', 'こんにちは', 'こんばんは'], zh: ['早上好', '你好', '晚上好'], ko: ['좋은 아침이에요', '안녕하세요', '좋은 저녁이에요'], ar: ['صباح الخير', 'مرحبًا', 'مساء الخير'], en: ['Good morning', 'Hello', 'Good evening'] };
const GLYPHS = ['あ', '中', '한', 'ع', '字', '사', 'ب', '漢', '랑', 'カ', '爱', 'م'];

export const needsIntro = () => !profile().intro;

function bg() {
  return `<div class="intro-glyphs" aria-hidden="true">${GLYPHS.map((g, i) => `<span style="left:${(i * 29 + 7) % 92}%;animation-delay:${-(i * 1.7) % 12}s;animation-duration:${11 + (i % 4) * 2}s;font-size:${1.4 + (i % 3) * 0.7}rem">${g}</span>`).join('')}</div>`;
}

// Écran de bienvenue à chaque ouverture (après la présentation).
export function showWelcome() {
  const p = profile();
  const el = document.getElementById('splash');
  if (!el) return Promise.resolve();
  if (!p.name || !p.intro) { el.remove(); return Promise.resolve(); }
  const lang = store.state.settings.lang, h = new Date().getHours(), k = h < 11 ? 0 : h < 18 ? 1 : 2;
  el.className = 'welcome';
  el.innerHTML = `${bg()}<div class="wl-in"><div class="splash-logo"></div>
    <p class="wl-hello" lang="${lang}">${esc(HELLO[lang][k])}</p>
    <h1>Bienvenue, ${esc(p.name)}</h1>
    <p class="wl-sub">${['Bonne matinée', 'Bon après-midi', 'Bonne soirée'][k]} avec le ${META[lang].name.toLowerCase()} ✨</p></div>`;
  return new Promise(res => {
    let done = false;
    const end = () => { if (done) return; done = true; el.classList.add('out'); setTimeout(() => { el.remove(); res(); }, 450); };
    el.onclick = end;
    setTimeout(end, 1900);
  });
}

// Présentation : plein écran, étape par étape. onDone() quand on entre dans l'app.
export function runIntro(onDone) {
  const p = profile();
  const st = { i: 0, name: p.name || '', birth: p.birth || '', langs: p.langsChosen ? [...p.langs] : [], goals: [...(p.goals || [])] };
  const root = document.createElement('div');
  root.id = 'intro';
  document.body.appendChild(root);
  document.getElementById('splash')?.remove();
  const N = 6;
  const steps = [
    () => `<div class="in-hero"><div class="splash-logo big"></div><h1>Mosaïque</h1>
      <p class="in-tag">Japonais · Mandarin · Coréen · Arabe</p>
      <p>Apprends les langues que tu aimes, avec tes dramas, tes animes et tes chansons.</p></div>
      <button class="btn primary big" data-next>Commencer</button>`,
    () => `<h2>Ce qui t\u2019attend</h2>
      <div class="in-feats">
        <div><span>📚</span><p><b>Des leçons par niveau</b><small>Du tout début au C2, calées sur le JLPT, le HSK et le TOPIK.</small></p></div>
        <div><span>🧠</span><p><b>Des révisions au bon moment</b><small>L\u2019app retient tes erreurs et te les repropose avant que tu oublies.</small></p></div>
        <div><span>🎧</span><p><b>Ta culture</b><small>Paroles décortiquées, scènes de drama, voyages, prononciation.</small></p></div>
        <div><span>🎡</span><p><b>De quoi revenir</b><small>Jeux, séries, badges, et une roulette qui fixe tes mini-examens du soir.</small></p></div>
      </div>
      <button class="btn primary big" data-next>Super, on continue</button>`,
    () => `<h2>Comment tu t\u2019appelles ?</h2><p class="muted">Pour que l\u2019app t\u2019accueille par ton prénom.</p>
      <form id="in-f"><input name="name" class="in-input" required maxlength="40" autocomplete="given-name" placeholder="Ton prénom" value="${esc(st.name)}" autofocus>
      <button class="btn primary big">Suivant</button></form>`,
    () => `<h2>Enchanté·e, ${esc(st.name)} !</h2><p>Ta date de naissance ? <span class="muted">C\u2019est facultatif : elle sert seulement à te souhaiter ton anniversaire dans tes langues.</span></p>
      <form id="in-f"><input type="date" name="birth" class="in-input" value="${esc(st.birth)}">
      <button class="btn primary big">Suivant</button><button type="button" class="btn ghost" data-skip>Passer</button></form>`,
    () => `<h2>Quelles langues t\u2019intéressent ?</h2><p class="muted">Choisis-en une ou plusieurs. La première sera celle de ton accueil.</p>
      <div class="in-langs">${LANGS.map(l => { const n = st.langs.indexOf(l); return `<button class="in-lang l-${l} ${n >= 0 ? 'on' : ''}" data-l="${l}"><span lang="${l}">${META[l].native}</span><b>${META[l].name}</b>${n >= 0 ? `<i>${n + 1}</i>` : ''}</button>`; }).join('')}</div>
      <button class="btn primary big" data-next ${st.langs.length ? '' : 'disabled'}>Suivant</button>`,
    () => `<h2>Pourquoi tu apprends ?</h2><p class="muted">C\u2019est intéressant de savoir ce qui te motive. Plusieurs réponses possibles.</p>
      <div class="in-goals">${GOALS.map(([k, i, n]) => `<button class="in-goal ${st.goals.includes(k) ? 'on' : ''}" data-g="${k}"><span>${i}</span>${n}</button>`).join('')}</div>
      <button class="btn primary big" data-next>${st.goals.length ? 'Suivant' : 'Passer'}</button>`,
    () => {
      const tip = st.goals.includes('exam') ? 'Ton parcours d\u2019examen (JLPT, HSK, TOPIK) t\u2019attend dans Cours, et tu peux noter la date de ton examen dans le Calendrier.'
        : st.goals.includes('pop') ? 'Commence par le Music Lab ou la Drama & Anime Academy, dans Explorer.'
        : st.goals.includes('travel') ? 'Le Travel Simulator, dans Explorer, te prépare aux situations du voyage.'
        : st.goals.includes('school') || st.goals.includes('work') ? 'Fais le test de positionnement : il te dira par où commencer.'
        : 'Une première leçon de 5 minutes, et c\u2019est parti.';
      return `<div class="in-hero"><div class="in-wave">👋</div><h1>Bienvenue, ${esc(st.name)} !</h1>
        <p>${st.langs.map(l => `<span lang="${l}" class="in-chip">${META[l].native}</span>`).join(' ')}</p>
        <p>${esc(tip)}</p></div>
        <button class="btn primary big" data-enter>Entrer dans Mosaïque</button>`;
    }
  ];
  const save = () => {
    p.name = st.name; p.birth = st.birth; p.asked = true;
    if (st.langs.length) { p.langs = [...st.langs]; p.langsChosen = true; store.state.settings.lang = st.langs[0]; document.documentElement.dataset.lang = st.langs[0]; }
    p.goals = [...st.goals];
  };
  const render = () => {
    const lang = st.langs[0] || store.state.settings.lang;
    root.dataset.lang = lang;
    root.innerHTML = `${bg()}<div class="in-top">${st.i ? '<button class="icon-btn" data-back aria-label="Retour">‹</button>' : '<span></span>'}<div class="in-dots">${Array.from({ length: N + 1 }, (_, k) => `<i class="${k === st.i ? 'on' : k < st.i ? 'past' : ''}"></i>`).join('')}</div><span></span></div>
      <div class="in-step" key="${st.i}">${steps[st.i]()}</div>`;
    const go = d => { st.i = Math.max(0, Math.min(N, st.i + d)); render(); };
    root.querySelector('[data-back]')?.addEventListener('click', () => go(-1));
    root.querySelectorAll('[data-next]').forEach(b => b.onclick = () => go(1));
    root.querySelector('[data-skip]')?.addEventListener('click', () => { st.birth = ''; go(1); });
    const f = root.querySelector('#in-f');
    if (f) {
      f.onsubmit = e => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(f));
        if ('name' in fd) { st.name = fd.name.trim().slice(0, 40); if (!st.name) return; }
        if ('birth' in fd) st.birth = fd.birth || '';
        go(1);
      };
      setTimeout(() => f.querySelector('input')?.focus(), 350);
    }
    root.querySelectorAll('[data-l]').forEach(b => b.onclick = () => {
      const l = b.dataset.l, n = st.langs.indexOf(l);
      if (n >= 0) st.langs.splice(n, 1); else st.langs.push(l);
      render();
    });
    root.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      const g = b.dataset.g, n = st.goals.indexOf(g);
      if (n >= 0) st.goals.splice(n, 1); else st.goals.push(g);
      render();
    });
    root.querySelector('[data-enter]')?.addEventListener('click', () => {
      save(); p.intro = Date.now(); store.saveNow();
      root.classList.add('out');
      setTimeout(() => { root.remove(); onDone(); }, 450);
    });
  };
  render();
}
