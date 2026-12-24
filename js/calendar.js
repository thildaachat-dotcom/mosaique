// « Chez toi » : prénom, anniversaire, calendrier, roulette des mini-examens du soir.
// Tout reste sur l'appareil (store.state.profile, store.state.cal), inclus dans les sauvegardes.
import { store, LANGS } from './store.js';
import { DATA, META, vocab } from './content.js';
import { lessonExercises } from './exercises.js';
import { esc, pick, uid, today } from './textutil.js';
import { $, $$, cur, go, toast, header, confirmBox } from './ui.js';
import { startSession } from './app.js';
import * as RW from './rewards.js';
import { GOALS } from './intro.js';

const main = () => $('#main');
export const EXAM_TIMES = ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];

// ---------- Données ----------
export function profile() {
  const s = store.state;
  s.profile ??= {};
  const p = s.profile;
  p.name ??= ''; p.birth ??= ''; p.langs ??= [...LANGS]; p.examTime ??= '20:30'; p.asked ??= false;
  return p;
}
export function cal() {
  const s = store.state;
  s.cal ??= {};
  s.cal.events ??= []; s.cal.exams ??= [];
  return s.cal;
}
const pad = n => String(n).padStart(2, '0');
const parseDay = d => { const [y, m, j] = d.split('-').map(Number); return new Date(y, m - 1, j); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const daysUntil = d => Math.round((parseDay(d) - parseDay(today())) / 86400000);
const fmtTime = t => t.replace(':', ' h ');
export const fmtDay = (d, opts = { weekday: 'long', day: 'numeric', month: 'long' }) => parseDay(d).toLocaleDateString('fr-FR', opts);
const inDays = n => n === 0 ? 'aujourd\u2019hui' : n === 1 ? 'demain' : `dans ${n} jours`;

// ---------- Accueil : salutation ----------
const HELLO = {
  ja: ['おはよう', 'こんにちは', 'こんばんは'],
  zh: ['早上好', '你好', '晚上好'],
  ko: ['좋은 아침이에요', '안녕하세요', '좋은 저녁이에요'],
  ar: ['صباح الخير', 'مرحبًا', 'مساء الخير'],
  en: ['Good morning', 'Hello', 'Good evening']
};
const HELLO_FR = ['Bonjour', 'Bonjour', 'Bonsoir'];
export function greetHTML(lang) {
  const p = profile(), h = new Date().getHours(), k = h < 11 ? 0 : h < 18 ? 1 : 2;
  const hello = HELLO[lang][k];
  if (!p.name) {
    if (p.asked) return '';
    return `<form class="card me-ask" id="me-ask"><h3>👋 Comment tu t\u2019appelles ?</h3><p class="small muted">Pour que l\u2019app te dise bonjour par ton prénom. Ta date de naissance est facultative : elle sert seulement à te souhaiter ton anniversaire dans tes langues. Tout reste sur ton téléphone.</p>
      <label>Prénom<input name="name" required maxlength="40" autocomplete="given-name"></label>
      <label>Date de naissance <small class="muted">(facultatif)</small><input type="date" name="birth"></label>
      <div class="row gap"><button class="btn primary">Enregistrer</button><button type="button" class="btn ghost" id="me-later">Plus tard</button></div></form>`;
  }
  return `<p class="greet"><span lang="${lang}" class="${lang === 'ar' ? 'rtl' : ''}">${esc(hello)}</span>, <b>${esc(p.name)}</b> <span class="muted">· ${HELLO_FR[k]} !</span></p>`;
}
export function mountGreet(refresh) {
  const f = $('#me-ask');
  if (!f) return;
  f.onsubmit = e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(f)), p = profile();
    p.name = (fd.name || '').trim().slice(0, 40); p.birth = fd.birth || ''; p.asked = true;
    store.saveNow(); refresh();
  };
  $('#me-later').onclick = () => { profile().asked = true; store.saveNow(); refresh(); toast('Tu pourras l\u2019ajouter dans Réglages'); };
}

// ---------- Anniversaire ----------
const BDAY = {
  ja: { t: n => `お誕生日おめでとう、${n}さん！`, r: 'otanjōbi omedetō', w: '素敵な一年になりますように。', wfr: 'Que cette année soit merveilleuse.' },
  zh: { t: n => `生日快乐，${n}！`, r: 'shēngrì kuàilè', w: '祝你天天开心！', wfr: 'Je te souhaite d\u2019être heureux·se chaque jour !' },
  ko: { t: n => `${n}님, 생일 축하해요!`, r: 'saengil chukahaeyo', w: '행복한 하루 보내세요!', wfr: 'Passe une journée heureuse !' },
  ar: { t: n => `عيد ميلاد سعيد يا ${n}!`, r: 'ʿīd mīlād saʿīd', w: 'كل عام وأنتم بخير', wfr: 'Que chaque année vous trouve en bonne santé (vœu traditionnel).' },
  en: { t: n => `Happy birthday, ${n}!`, r: 'happy birthday', w: 'Have a wonderful day!', wfr: 'Passe une merveilleuse journée !' }
};
export function isBirthday(d = new Date()) {
  const b = profile().birth;
  if (!b) return false;
  const [, m, j] = b.split('-').map(Number);
  const mm = d.getMonth() + 1, jj = d.getDate();
  if (m === mm && j === jj) return true;
  // né un 29 février : fêté le 28 les années non bissextiles
  const leap = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  return m === 2 && j === 29 && mm === 2 && jj === 28 && !leap(d.getFullYear());
}
export function birthdayHTML() {
  if (!isBirthday()) return '';
  const p = profile(), langs = LANGS.filter(l => p.langs.includes(l));
  const r = RW.R(), y = new Date().getFullYear();
  let gift = '';
  if (r.c.bday !== y) { r.c.bday = y; RW.bonus(100, { silent: true }); gift = '<p class="rw-big">🎁 Cadeau : +100 XP et le badge « Joyeux anniversaire »</p>'; }
  return `<div class="card bday celebrate"><h2>🎂 Joyeux anniversaire${p.name ? ', ' + esc(p.name) : ''} !</h2>
    ${(langs.length ? langs : LANGS).map(l => { const b = BDAY[l], t = b.t(p.name || ''); return `<div class="bday-l" data-lang="${l}"><div class="row gap"><span lang="${l}" class="bday-t ${l === 'ar' ? 'rtl' : ''}">${esc(t)}</span><button class="play mini" data-say="${esc(t + ' ' + b.w)}" data-lang="${l}">▶︎</button></div><small class="muted">${META[l].name} · ${esc(b.r)} — <span lang="${l}">${esc(b.w)}</span> ${esc(b.wfr)}</small></div>`; }).join('')}
    ${gift}</div>${gift ? RW.confetti() : ''}`;
}

// ---------- Mini-examens ----------
// Sujets possibles : chaque unité dont au moins une leçon est terminée, plus « mots déjà vus ».
export function topics(lang) {
  const L = store.lang(lang), out = [];
  for (const u of DATA[lang].units) {
    const done = u.lessons.filter(l => L.lessons[l.id]?.done);
    if (!done.length) continue;
    const ids = [...new Set(done.flatMap(l => l.vocab || []))].filter(id => vocab(lang, id));
    const sents = done.flatMap(l => l.sentences || []);
    if (ids.length >= 4) out.push({ title: u.title, ids, sents });
  }
  const seen = Object.keys(L.srs).filter(id => vocab(lang, id));
  if (seen.length >= 8) out.push({ title: 'Mots déjà vus (révision générale)', ids: seen, sents: [] });
  return out;
}
function refresh() {
  const c = cal(), t = today(), now = new Date();
  let changed = false;
  for (const e of c.exams) {
    if (e.status !== 'scheduled') continue;
    if (e.date < t) { e.status = 'missed'; changed = true; }
  }
  if (changed) store.save();
  return c;
}
export function pendingExam() { return refresh().exams.find(e => e.status === 'scheduled') || null; }
function lastMissed() { const m = refresh().exams.filter(e => e.status === 'missed' && !e.closed); return m[m.length - 1] || null; }
export function examOpen(e, d = new Date()) {
  if (!e || e.status !== 'scheduled') return false;
  return e.date === today(d) && `${pad(d.getHours())}:${pad(d.getMinutes())}` >= e.time;
}
export function canSpin(lang = cur()) { return !pendingExam() && !lastMissed() && topics(lang).length > 0; }

function examExercises(e) {
  const ids = pick(e.topic.ids, Math.min(e.topic.ids.length, 8));
  const sents = pick(e.topic.sents || [], Math.min((e.topic.sents || []).length, 3));
  let ex = lessonExercises(e.lang, { vocab: ids, sentences: sents });
  if (ex.length > 14) ex = [...ex.slice(0, 10), ...ex.slice(-4)];
  ex.forEach(x => { x.noRetry = true; });
  return ex;
}
export function startExam(id, catchup = false) {
  const e = cal().exams.find(x => x.id === id);
  if (!e) return go('#/calendar');
  if (!catchup && !examOpen(e)) return toast(`L\u2019examen ouvre à ${fmtTime(e.time)}`);
  startSession({ kind: 'calexam', lang: e.lang, refId: e.id, catchup, title: `Examen : ${e.topic.title}`, exercises: examExercises(e), back: '#/calendar' });
}
// Appelé par finishSession ; renvoie la carte de résultat.
export function onExamDone(s, r) {
  const e = cal().exams.find(x => x.id === s.refId);
  if (!e) return '';
  const grade = Math.round(r.acc * 20), passed = grade >= 12;
  e.status = 'done'; e.grade = grade; e.at = Date.now(); e.catchup = !!s.catchup; e.closed = true;
  const rr = RW.R();
  if (passed) rr.c.calPass = (rr.c.calPass || 0) + 1;
  RW.bonus(passed ? (s.catchup ? 20 : 50) : 10);
  store.save();
  return `<div class="card ${passed ? 'ok-card' : ''}"><h3>${passed ? '🎯 Examen réussi' : '📝 Examen terminé'} : ${grade}/20</h3>
    <p>${esc(e.topic.title)} · ${s.catchup ? 'rattrapage' : 'rendez-vous tenu'}${passed ? '' : ' — il faut 12/20 pour le réussir. Tes erreurs reviendront plus tôt dans tes révisions.'}</p>
    <p class="small muted">Une nouvelle roulette t\u2019attend dans le Calendrier.</p></div>`;
}

// Carte d'accueil : prochain examen, examen manqué, roulette, ou compte à rebours.
export function homeCard(lang) {
  const e = pendingExam(), m = !e && lastMissed();
  const next = upcomingEvents(60)[0];
  let html = '';
  if (e) {
    const n = daysUntil(e.date), open = examOpen(e);
    html = open
      ? `<div class="card cal-card now"><b>🎯 C\u2019est l\u2019heure de ton examen !</b><p class="small">${META[e.lang].name} · ${esc(e.topic.title)} · environ 5 minutes</p><button class="btn primary" data-exam="${e.id}">Commencer</button></div>`
      : `<a class="card cal-card" href="#/calendar"><b>🎯 Examen ${n === 0 ? 'ce soir' : fmtDay(e.date, { weekday: 'long' }) + (n === 1 ? ' (demain)' : '')} à ${fmtTime(e.time)}</b><p class="small muted">${META[e.lang].name} · ${esc(e.topic.title)} · 5 min</p></a>`;
  } else if (m) {
    html = `<div class="card cal-card missed"><b>⏰ Examen manqué (${fmtDay(m.date, { weekday: 'long', day: 'numeric', month: 'short' })})</b><p class="small muted">${esc(m.topic.title)}. Tu peux le rattraper maintenant ou relancer la roulette.</p><div class="row gap wrap"><button class="btn primary" data-catchup="${m.id}">Rattraper</button><button class="btn" data-close="${m.id}">Nouvelle roulette</button></div></div>`;
  } else if (canSpin(lang)) {
    html = `<a class="card cal-card spin" href="#/roulette"><b>🎡 La roulette t\u2019attend</b><p class="small muted">Tire ton prochain mini-examen (5 min, le soir à ${fmtTime(profile().examTime)}).</p></a>`;
  }
  if (next) { const n = daysUntil(next.date); html += `<a class="card cal-card ev" href="#/calendar"><b>${KINDS[next.kind]?.[0] || '📌'} ${esc(next.title)} ${inDays(n)}</b><p class="small muted">${fmtDay(next.date)}${next.time ? ' à ' + fmtTime(next.time) : ''}</p></a>`; }
  return html;
}
export function mountHomeCard(refreshView) {
  $$('[data-exam]').forEach(b => b.onclick = () => startExam(b.dataset.exam));
  $$('[data-catchup]').forEach(b => b.onclick = () => startExam(b.dataset.catchup, true));
  $$('[data-close]').forEach(b => b.onclick = () => { const x = cal().exams.find(e => e.id === b.dataset.close); if (x) x.closed = true; store.saveNow(); go('#/roulette'); });
}

// ---------- Roulette ----------
const SEGS = ['Demain', 'Dans 2 jours', 'Dans 3 jours', 'Dans 4 jours', 'Dans 5 jours'];
const SEG_COL = ['#e86a8a', '#f0a04b', '#5bb98c', '#5a8fd8', '#9b72d0'];
function wheelSVG() {
  const n = SEGS.length, R = 140, a = 2 * Math.PI / n;
  const seg = (i) => {
    const a0 = i * a - Math.PI / 2, a1 = a0 + a;
    const p = t => [150 + R * Math.cos(t), 150 + R * Math.sin(t)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1), mid = a0 + a / 2;
    const tx = 150 + R * 0.62 * Math.cos(mid), ty = 150 + R * 0.62 * Math.sin(mid);
    return `<path d="M150 150 L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${SEG_COL[i]}"/>
      <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" transform="rotate(${(mid * 180 / Math.PI + 90).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})" text-anchor="middle" dominant-baseline="middle">${SEGS[i]}</text>`;
  };
  return `<svg viewBox="0 0 300 300" class="wheel-svg"><g id="wheel">${SEGS.map((_, i) => seg(i)).join('')}<circle cx="150" cy="150" r="22" fill="var(--bg2)"/></g></svg>`;
}
export function viewRoulette() {
  const lang = cur(), p = profile(), e = pendingExam();
  if (e) return go('#/calendar');
  const tp = topics(lang);
  main().innerHTML = `${header('Roulette', '#/calendar')}
    <div class="page" data-lang="${lang}">
      <div class="card center"><h2>🎡 Ton prochain mini-examen</h2>
        <p class="small">Tire la roulette : elle choisit le jour. L\u2019examen dure environ <b>5 minutes</b>, porte sur ce que tu as déjà appris en ${META[lang].name.toLowerCase()}, et a toujours lieu le soir à <b>${fmtTime(p.examTime)}</b>, une heure tranquille après le travail ou les cours.</p>
        ${tp.length ? `<div class="wheel"><div class="wheel-pin">▼</div>${wheelSVG()}</div>
          <button class="btn primary big" id="spin">Lancer la roulette</button>
          <div id="spin-res"></div>`
        : `<p class="warn-t">Termine d\u2019abord une première leçon en ${META[lang].name.toLowerCase()} : l\u2019examen portera dessus.</p><a class="btn primary" href="#/course">Aller au parcours</a>`}
      </div>
      <p class="small muted center">L\u2019heure se règle dans le Calendrier (de 19 h à 21 h 30).</p>
    </div>`;
  const b = $('#spin');
  if (!b) return;
  b.onclick = () => {
    if (pendingExam()) return go('#/calendar');
    b.disabled = true;
    const k = Math.floor(Math.random() * SEGS.length), topic = pick(tp, 1)[0];
    const date = today(addDays(new Date(), k + 1));
    const ex = { id: 'ex_' + uid(), lang, date, time: p.examTime, topic: { title: topic.title, ids: topic.ids, sents: topic.sents }, status: 'scheduled', made: Date.now() };
    cal().exams.push(ex); store.saveNow();
    const segA = 360 / SEGS.length, rot = 360 * 6 + (360 - (k * segA + segA / 2)) + (Math.random() - 0.5) * segA * 0.6;
    const w = $('#wheel');
    w.style.transition = 'transform 4s cubic-bezier(.17,.67,.2,1)';
    w.style.transformOrigin = '150px 150px';
    requestAnimationFrame(() => { w.style.transform = `rotate(${rot}deg)`; });
    setTimeout(() => {
      b.remove();
      $('#spin-res').innerHTML = `<div class="spin-res"><p class="rw-big">🎯 ${SEGS[k]} !</p>
        <p><b>${fmtDay(date)}</b> à <b>${fmtTime(ex.time)}</b></p>
        <p>Sujet : <b>${esc(topic.title)}</b> · ${META[lang].name} · environ 5 minutes</p>
        <div class="row gap wrap center"><button class="btn" data-ics-exam="${ex.id}">📅 Ajouter au calendrier de l\u2019iPhone</button><a class="btn primary" href="#/calendar">Voir le calendrier</a></div></div>`;
      mountIcs();
    }, 4200);
  };
}

// ---------- Événements personnels ----------
export function upcomingEvents(within = 3650) {
  const t = today();
  return cal().events.filter(e => e.date >= t && daysUntil(e.date) <= within).sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
}
const KINDS = { exam: ['🎓', 'Examen officiel'], goal: ['🏁', 'Objectif'], other: ['📌', 'Autre'] };

// ---------- Export vers le calendrier de l'iPhone (.ics) ----------
const icsEsc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
function icsEvent({ uidv, title, desc, date, time, mins = 10 }) {
  const d = date.replace(/-/g, ''), stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const L = ['BEGIN:VEVENT', `UID:${uidv}@mosaique`, `DTSTAMP:${stamp}`, `SUMMARY:${icsEsc(title)}`];
  if (desc) L.push(`DESCRIPTION:${icsEsc(desc)}`);
  if (time) {
    const st = parseDay(date); const [h, m] = time.split(':').map(Number); st.setHours(h, m);
    const en = new Date(st.getTime() + mins * 60000);
    const f = x => `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;
    L.push(`DTSTART:${f(st)}`, `DTEND:${f(en)}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsEsc(title)}`, 'TRIGGER:-PT15M', 'END:VALARM');
  } else {
    const n = addDays(parseDay(date), 1);
    L.push(`DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${n.getFullYear()}${pad(n.getMonth() + 1)}${pad(n.getDate())}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsEsc(title)}`, 'TRIGGER:-PT15H', 'END:VALARM');
  }
  L.push('END:VEVENT');
  return L;
}
export function icsText(events) {
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mosaique//FR', 'CALSCALE:GREGORIAN', ...events.flatMap(icsEvent), 'END:VCALENDAR'].join('\r\n') + '\r\n';
}
function openIcs(name, text) {
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const a = document.createElement('a');
  if (ios) a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(text);
  else { a.href = URL.createObjectURL(new Blob([text], { type: 'text/calendar' })); a.download = name; }
  document.body.appendChild(a); a.click(); a.remove();
}
function mountIcs() {
  $$('[data-ics-exam]').forEach(b => b.onclick = () => {
    const e = cal().exams.find(x => x.id === b.dataset.icsExam); if (!e) return;
    openIcs('examen-mosaique.ics', icsText([{ uidv: e.id, title: `Mosaïque : examen de ${META[e.lang].name.toLowerCase()} (5 min)`, desc: `Sujet : ${e.topic.title}. Ouvre Mosaïque pour le passer.`, date: e.date, time: e.time }]));
  });
  $$('[data-ics-ev]').forEach(b => b.onclick = () => {
    const e = cal().events.find(x => x.id === b.dataset.icsEv); if (!e) return;
    openIcs('mosaique.ics', icsText([{ uidv: e.id, title: e.title, desc: e.note || '', date: e.date, time: e.time, mins: 60 }]));
  });
}

// ---------- Vue Calendrier ----------
let viewMonth = null, selDay = null;
export function viewCalendar() {
  const lang = cur(), p = profile(), c = refresh(), t = today();
  if (!viewMonth) { const d = new Date(); viewMonth = [d.getFullYear(), d.getMonth()]; }
  selDay ??= t;
  const [Y, M] = viewMonth;
  const first = new Date(Y, M, 1), startOff = (first.getDay() + 6) % 7, nDays = new Date(Y, M + 1, 0).getDate();
  const r = RW.R();
  const birthMD = p.birth ? p.birth.slice(5) : null;
  const marks = d => {
    const out = [];
    c.exams.filter(e => e.date === d).forEach(e => out.push(`<i class="mk ex-${e.status}${e.status === 'done' && e.grade < 12 ? ' low' : ''}">🎯</i>`));
    c.events.filter(e => e.date === d).forEach(e => out.push(`<i class="mk">${KINDS[e.kind]?.[0] || '📌'}</i>`));
    if (birthMD && d.slice(5) === birthMD) out.push('<i class="mk">🎂</i>');
    return out.join('');
  };
  const cells = [];
  for (let i = 0; i < startOff; i++) cells.push('<span class="cd empty"></span>');
  for (let j = 1; j <= nDays; j++) {
    const d = `${Y}-${pad(M + 1)}-${pad(j)}`, studied = (r.days[d] || 0) > 0;
    cells.push(`<button class="cd ${d === t ? 'today' : ''} ${d === selDay ? 'sel' : ''} ${studied ? 'studied' : ''}" data-d="${d}"><span>${j}</span><span class="mks">${marks(d)}</span></button>`);
  }
  const dayEx = c.exams.filter(e => e.date === selDay), dayEv = c.events.filter(e => e.date === selDay);
  const pe = pendingExam();
  const up = upcomingEvents();
  main().innerHTML = `${header('Calendrier', '#/')}
    <div class="page" data-lang="${lang}">
      ${pe ? `<div class="card cal-card ${examOpen(pe) ? 'now' : ''}"><b>🎯 Prochain examen : ${fmtDay(pe.date)} à ${fmtTime(pe.time)}</b><p class="small muted">${META[pe.lang].name} · ${esc(pe.topic.title)} · 5 min</p>
        <div class="row gap wrap">${examOpen(pe) ? `<button class="btn primary" data-exam="${pe.id}">Commencer</button>` : ''}<button class="btn small" data-ics-exam="${pe.id}">📅 Ajouter au calendrier de l\u2019iPhone</button></div></div>`
        : canSpin(lang) ? `<a class="card cal-card spin" href="#/roulette"><b>🎡 Lancer la roulette</b><p class="small muted">Tire le jour de ton prochain mini-examen.</p></a>` : homeCard(lang)}
      <div class="card">
        <div class="row between"><button class="icon-btn" id="m-prev" aria-label="Mois précédent">‹</button><h3 class="cal-title">${first.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</h3><button class="icon-btn" id="m-next" aria-label="Mois suivant">›</button></div>
        <div class="cal-grid">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<span class="cw">${x}</span>`).join('')}${cells.join('')}</div>
        <p class="small muted">🎯 mini-examen · 🎓 examen officiel · 🏁 objectif · 🎂 anniversaire · <span class="dot-st"></span> jour où tu as étudié</p>
      </div>
      <div class="card"><h3>${fmtDay(selDay)}</h3>
        ${dayEx.map(e => `<div class="ev-row"><span>🎯</span><span class="grow"><b>Mini-examen ${META[e.lang].name.toLowerCase()} · ${fmtTime(e.time)}</b><small>${esc(e.topic.title)} · ${e.status === 'done' ? `${e.grade}/20${e.catchup ? ' (rattrapage)' : ''}` : e.status === 'missed' ? 'manqué' : 'prévu'}</small></span></div>`).join('')}
        ${dayEv.map(e => `<div class="ev-row"><span>${KINDS[e.kind]?.[0] || '📌'}</span><span class="grow"><b>${esc(e.title)}${e.time ? ' · ' + fmtTime(e.time) : ''}</b><small>${KINDS[e.kind]?.[1] || ''}${e.lang ? ' · ' + META[e.lang].name : ''}${e.note ? ' · ' + esc(e.note) : ''}</small></span><button class="icon-btn" data-ics-ev="${e.id}" aria-label="Ajouter au calendrier de l\u2019iPhone">📅</button><button class="icon-btn" data-del="${e.id}" aria-label="Supprimer">🗑</button></div>`).join('')}
        ${birthMD && selDay.slice(5) === birthMD ? '<div class="ev-row"><span>🎂</span><b>Ton anniversaire</b></div>' : ''}
        ${!dayEx.length && !dayEv.length ? '<p class="small muted">Rien de prévu ce jour-là.</p>' : ''}
        <details class="mt" ${dayEv.length || dayEx.length ? '' : 'open'}><summary><b>＋ Ajouter une date</b></summary>
          <form id="ev-f" class="form">
            <label>Quoi ?<input name="title" required maxlength="80" placeholder="ex. JLPT N4, TOPIK I, voyage à Séoul…"></label>
            <div class="row gap"><label class="grow">Date<input type="date" name="date" required value="${selDay}"></label><label>Heure <small class="muted">(facultatif)</small><input type="time" name="time"></label></div>
            <label>Type<select name="kind">${Object.entries(KINDS).map(([k, [i, n]]) => `<option value="${k}">${i} ${n}</option>`).join('')}</select></label>
            <label>Langue<select name="lang"><option value="">—</option>${LANGS.map(l => `<option value="${l}" ${l === lang ? 'selected' : ''}>${META[l].name}</option>`).join('')}</select></label>
            <label>Note <small class="muted">(facultatif)</small><input name="note" maxlength="120"></label>
            <button class="btn primary">Ajouter</button>
          </form></details>
      </div>
      ${up.length ? `<div class="card"><h3>À venir</h3>${up.slice(0, 8).map(e => `<div class="ev-row"><span>${KINDS[e.kind]?.[0] || '📌'}</span><span class="grow"><b>${esc(e.title)}</b><small>${fmtDay(e.date)} · ${inDays(daysUntil(e.date))}</small></span></div>`).join('')}</div>` : ''}
      <div class="card"><h3>⏰ Heure des examens</h3><p class="small">Toujours le soir, à une heure tranquille. Les prochains tirages utiliseront :</p>
        <div class="seg">${EXAM_TIMES.map(x => `<button class="${p.examTime === x ? 'on' : ''}" data-time="${x}">${x.replace(':', 'h')}</button>`).join('')}</div>
        <p class="small muted mt">Un examen s\u2019ouvre à l\u2019heure prévue et reste ouvert jusqu\u2019à minuit. Manqué, tu peux le rattraper (moins d\u2019XP) ou relancer la roulette.</p>
        <p class="small muted">🔔 L\u2019application ne peut pas t\u2019envoyer de notification quand elle est fermée : il faudrait un serveur d\u2019envoi, qu\u2019elle n\u2019a pas. Pour un rappel, utilise « 📅 Ajouter au calendrier de l\u2019iPhone » : c\u2019est ton calendrier qui te préviendra 15 minutes avant.</p></div>
      ${c.exams.some(e => e.status === 'done') ? `<div class="card"><h3>Mes examens</h3>${c.exams.filter(e => e.status === 'done').slice(-10).reverse().map(e => `<div class="ev-row"><span>${e.grade >= 12 ? '✅' : '📝'}</span><span class="grow"><b>${esc(e.topic.title)}</b><small>${fmtDay(e.date, { day: 'numeric', month: 'short' })} · ${META[e.lang].name}${e.catchup ? ' · rattrapage' : ''}</small></span><b>${e.grade}/20</b></div>`).join('')}</div>` : ''}
    </div>`;
  $$('[data-d]').forEach(b => b.onclick = () => { selDay = b.dataset.d; viewCalendar(); });
  $('#m-prev').onclick = () => { viewMonth = M ? [Y, M - 1] : [Y - 1, 11]; viewCalendar(); };
  $('#m-next').onclick = () => { viewMonth = M === 11 ? [Y + 1, 0] : [Y, M + 1]; viewCalendar(); };
  $$('[data-time]').forEach(b => b.onclick = () => { p.examTime = b.dataset.time; store.save(); viewCalendar(); });
  $$('[data-del]').forEach(b => b.onclick = async () => {
    if (!(await confirmBox('Supprimer cette date ?', 'Supprimer'))) return;
    c.events = c.events.filter(e => e.id !== b.dataset.del); store.saveNow(); viewCalendar();
  });
  $('#ev-f').onsubmit = ev => {
    ev.preventDefault();
    const fd = Object.fromEntries(new FormData(ev.target));
    if (!fd.title.trim() || !fd.date) return;
    c.events.push({ id: 'ev_' + uid(), title: fd.title.trim(), date: fd.date, time: fd.time || '', kind: fd.kind, lang: fd.lang || '', note: (fd.note || '').trim() });
    selDay = fd.date; store.saveNow(); toast('Date ajoutée'); viewCalendar();
  };
  mountHomeCard();
  mountIcs();
}

// ---------- Réglages : « Toi » ----------
export function meCardHTML() {
  const p = profile();
  return `<div class="card"><h3>👤 Toi</h3>
    <form id="me-f" class="form">
      <label>Prénom<input name="name" maxlength="40" value="${esc(p.name)}" autocomplete="given-name"></label>
      <label>Date de naissance <small class="muted">(facultatif, pour ton anniversaire)</small><input type="date" name="birth" value="${esc(p.birth)}"></label>
      <fieldset class="me-langs"><legend class="small">Pourquoi tu apprends</legend>${GOALS.map(([k, i, n]) => `<label class="check small"><input type="checkbox" name="g_${k}" ${(p.goals || []).includes(k) ? 'checked' : ''}> ${i} ${n}</label>`).join('')}</fieldset>
      <fieldset class="me-langs"><legend class="small">Langues de ton message d\u2019anniversaire</legend>${LANGS.map(l => `<label class="check small"><input type="checkbox" name="l_${l}" ${p.langs.includes(l) ? 'checked' : ''}> ${META[l].name}</label>`).join('')}</fieldset>
      <button class="btn primary">Enregistrer</button>
    </form><p class="small muted">Ces informations restent sur ton téléphone (et dans tes sauvegardes).</p>
    <button class="btn small ghost" id="re-intro">Revoir la présentation</button></div>`;
}
export function mountMeCard() {
  const f = $('#me-f');
  if (!f) return;
  $('#re-intro').onclick = () => { profile().intro = 0; store.saveNow(); location.hash = '#/'; location.reload(); };
  f.onsubmit = e => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(f)), p = profile();
    p.name = (fd.name || '').trim().slice(0, 40); p.birth = fd.birth || ''; p.asked = true;
    p.langs = LANGS.filter(l => fd['l_' + l]);
    p.goals = GOALS.map(g => g[0]).filter(k => fd['g_' + k]);
    store.saveNow(); toast('Enregistré');
  };
}
