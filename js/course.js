// Les « vrais cours » : un cours expliqué étape par étape avant les fiches et les exercices.
// Données : data/course-*.js → { [lessonId]: { goal, steps:[{h,p}], ex:[[texte, lecture, fr, explication]], traps:[], check:[[question, [options], indexBonne, pourquoi]] } }
import { store } from './store.js';
import { esc } from './textutil.js';
import { $, $$ } from './ui.js';
import { course as KO } from '../data/course-ko.js';
import { course as JA } from '../data/course-ja.js';
import { course as ZH } from '../data/course-zh.js';
import { course as AR } from '../data/course-ar.js';
import { course as EN } from '../data/course-en.js';

const ALL = { ...KO, ...JA, ...ZH, ...AR, ...EN };
export const hasCourse = id => !!ALL[id];
const seen = () => (store.state.courseSeen ||= {});

export function courseHTML(lang, id) {
  const c = ALL[id];
  if (!c) return '';
  const all = !!seen()[id];
  const n = c.steps.length;
  return `<div class="card course" data-course="${id}">
    <div class="c-head"><h3>📖 Le cours</h3><span class="muted small" id="c-prog">${all ? `${n} étapes` : `Étape 1 / ${n}`}</span></div>
    <div class="c-goal">🎯 <b>Objectif :</b> ${c.goal}</div>
    ${c.steps.map((s, i) => `<section class="c-step" data-i="${i}" ${!all && i ? 'hidden' : ''}><h4><span class="c-num">${i + 1}</span>${s.h}</h4>${s.p}</section>`).join('')}
    ${all ? '' : `<div class="row center"><button class="btn primary" id="c-next">Étape suivante ›</button></div>`}
    <div class="c-after" ${all ? '' : 'hidden'}>
      ${(c.ex || []).length ? `<h4 class="c-sub">🔍 Décortiquons</h4>${c.ex.map(([t, r, fr, why]) => `<div class="c-ex"><div class="c-ex-top"><span class="c-ex-t" lang="${lang}" ${lang === 'ar' ? 'dir="rtl"' : ''}>${esc(t)}</span><button class="play mini" data-say="${esc(t)}" data-lang="${lang}">▶︎</button></div>${r ? `<div class="c-ex-r">${esc(r)}</div>` : ''}<div class="c-ex-fr">« ${esc(fr)} »</div>${why ? `<div class="c-ex-why">${why}</div>` : ''}</div>`).join('')}` : ''}
      ${(c.traps || []).length ? `<h4 class="c-sub">⚠️ Les pièges</h4><ul class="c-traps">${c.traps.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
      ${(c.check || []).length ? `<h4 class="c-sub">✅ As-tu compris ?</h4>${c.check.map(([q, opts, a, why], qi) => `<div class="c-q" data-q="${qi}"><p><b>${q}</b></p><div class="c-opts">${opts.map((o, oi) => `<button class="opt c-opt" data-q="${qi}" data-o="${oi}" ${/[^\x00-\u024F\s’«»…—–]/.test(o) ? `lang="${lang}"` : ''}>${esc(o)}</button>`).join('')}</div><p class="c-why small" hidden>${why}</p></div>`).join('')}` : ''}
      <p class="muted small center">Ensuite : les fiches ci-dessous, puis les exercices. 💪</p>
    </div>
  </div>`;
}

export function mountCourse(id) {
  const box = $(`[data-course="${id}"]`);
  if (!box) return;
  const c = ALL[id];
  const btn = $('#c-next');
  if (btn) btn.onclick = () => {
    const steps = $$('.c-step', box), next = steps.find(s => s.hidden);
    if (next) { next.hidden = false; next.classList.add('c-in'); }
    const left = steps.filter(s => s.hidden).length;
    $('#c-prog').textContent = `Étape ${steps.length - left} / ${steps.length}`;
    if (!left) { btn.remove(); $('.c-after', box).hidden = false; seen()[id] = Date.now(); store.save(); }
    (next || $('.c-after', box)).scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  $$('.c-opt', box).forEach(b => b.onclick = () => {
    const qi = +b.dataset.q, oi = +b.dataset.o, right = c.check[qi][2];
    const q = b.closest('.c-q');
    $$('.c-opt', q).forEach(x => { x.disabled = true; if (+x.dataset.o === right) x.classList.add('ok'); });
    if (oi !== right) b.classList.add('bad');
    const w = $('.c-why', q); w.hidden = false; w.innerHTML = (oi === right ? '✅ ' : '❌ ') + c.check[qi][3];
  });
}
