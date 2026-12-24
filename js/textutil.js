// Outils de texte : romanisation, normalisation des réponses, similarité.

const ROWS = {
  'あ':'a','い':'i','う':'u','え':'e','お':'o',
  'か':'ka','き':'ki','く':'ku','け':'ke','こ':'ko',
  'さ':'sa','し':'shi','す':'su','せ':'se','そ':'so',
  'た':'ta','ち':'chi','つ':'tsu','て':'te','と':'to',
  'な':'na','に':'ni','ぬ':'nu','ね':'ne','の':'no',
  'は':'ha','ひ':'hi','ふ':'fu','へ':'he','ほ':'ho',
  'ま':'ma','み':'mi','む':'mu','め':'me','も':'mo',
  'や':'ya','ゆ':'yu','よ':'yo',
  'ら':'ra','り':'ri','る':'ru','れ':'re','ろ':'ro',
  'わ':'wa','を':'wo','ん':'n',
  'が':'ga','ぎ':'gi','ぐ':'gu','げ':'ge','ご':'go',
  'ざ':'za','じ':'ji','ず':'zu','ぜ':'ze','ぞ':'zo',
  'だ':'da','ぢ':'ji','づ':'zu','で':'de','ど':'do',
  'ば':'ba','び':'bi','ぶ':'bu','べ':'be','ぼ':'bo',
  'ぱ':'pa','ぴ':'pi','ぷ':'pu','ぺ':'pe','ぽ':'po',
  'ぁ':'a','ぃ':'i','ぅ':'u','ぇ':'e','ぉ':'o','ゔ':'vu'
};
const SMALL_Y = { 'ゃ':'ya','ゅ':'yu','ょ':'yo' };

export function kataToHira(s) {
  return s.replace(/[\u30A1-\u30F6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
}
export function hiraToKata(s) {
  return s.replace(/[\u3041-\u3096]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
}

// Hepburn simplifié ; les particules isolées は/へ/を sont lues wa/e/o.
export function kanaToRomaji(input) {
  return input.split(/(\s+)/).map(tok => {
    if (/^\s+$/.test(tok)) return tok;
    if (tok === 'は') return 'wa';
    if (tok === 'へ') return 'e';
    if (tok === 'を') return 'o';
    return wordToRomaji(kataToHira(tok));
  }).join('');
}
function wordToRomaji(s) {
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i], n = s[i + 1];
    if (c === 'っ') {
      const next = s[i + 1] ? syll(s, i + 1).r : '';
      out += next ? (next.startsWith('ch') ? 't' : next[0]) : '';
      continue;
    }
    if (c === 'ー') { const m = out.match(/[aeiou](?!.*[aeiou])/); out += m ? m[0] : ''; continue; }
    if (c === 'ん') { out += (n && /[あいうえおやゆよ]/.test(n)) ? "n'" : 'n'; continue; }
    const { r, len } = syll(s, i);
    out += r; i += len - 1;
  }
  return out;
}
function syll(s, i) {
  const c = s[i], n = s[i + 1];
  if (n && SMALL_Y[n] && ROWS[c]) {
    const base = ROWS[c];
    let r;
    if (base === 'shi') r = 'sh' + SMALL_Y[n].slice(1);
    else if (base === 'chi') r = 'ch' + SMALL_Y[n].slice(1);
    else if (base === 'ji') r = 'j' + SMALL_Y[n].slice(1);
    else r = base.slice(0, -1) + SMALL_Y[n];
    return { r, len: 2 };
  }
  return { r: ROWS[c] ?? c, len: 1 };
}

export const isLatin = s => /^[\x00-\x7F\u00C0-\u024F\u1E00-\u1EFF\u02BE\u02BF'’ ]+$/.test(s.trim());

const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function normRomaji(s) {
  let t = strip(s.toLowerCase()).replace(/[^a-z]/g, '');
  t = t.replace(/sya/g,'sha').replace(/syu/g,'shu').replace(/syo/g,'sho')
       .replace(/tya/g,'cha').replace(/tyu/g,'chu').replace(/tyo/g,'cho')
       .replace(/zya|jya/g,'ja').replace(/zyu|jyu/g,'ju').replace(/zyo|jyo/g,'jo')
       .replace(/si/g,'shi').replace(/ti/g,'chi').replace(/tu/g,'tsu').replace(/zi/g,'ji')
       .replace(/(^|[^sc])hu/g,'$1fu').replace(/wo/g,'o');
  t = t.replace(/ou/g,'o').replace(/oo/g,'o').replace(/uu/g,'u').replace(/aa/g,'a').replace(/ii/g,'i').replace(/ee/g,'e');
  return t;
}
export function normPinyin(s) {
  return strip(s.toLowerCase()).replace(/ü/g,'u').replace(/v/g,'u').replace(/[^a-z]/g,'');
}
export function normArabic(s) {
  return s.replace(/[\u064B-\u065F\u0670\u0640]/g,'')
          .replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')
          .replace(/[^\u0621-\u064A]/g,'');
}
export function normTranslit(s) {
  return strip(s.toLowerCase()).replace(/[ʿʾ'’`\-\s.,!?]/g,'').replace(/(.)\1+/g,'$1');
}
export function normCJK(s) {
  return kataToHira(s).replace(/[\s。、，,.!?！？「」『』…・“”"'：:；;（）()\-~〜]/g,'');
}
export function normFrench(s) {
  return strip(s.toLowerCase()).replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
}

export function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++)
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
export const similarity = (a, b) => (!a && !b) ? 1 : 1 - lev(a, b) / Math.max(a.length, b.length);

// Compare une réponse tapée à une liste de formes acceptées.
// accept : [{ v: 'texte', kind: 'native'|'romaji'|'pinyin'|'translit'|'fr' }]
export function checkAnswer(input, accept) {
  const raw = (input || '').trim();
  if (!raw) return { ok: false, score: 0 };
  let best = 0;
  for (const a of accept) {
    let x, y;
    switch (a.kind) {
      case 'romaji': x = normRomaji(raw); y = normRomaji(a.v); break;
      case 'pinyin': x = normPinyin(raw); y = normPinyin(a.v); break;
      case 'translit': x = normTranslit(raw); y = normTranslit(a.v); break;
      case 'roman': x = normRoman(raw); y = normRoman(a.v); break;
      case 'fr': x = normFrench(raw); y = normFrench(a.v); break;
      case 'arabic': x = normArabic(raw); y = normArabic(a.v); break;
      default: x = normCJK(raw); y = normCJK(a.v);
    }
    if (!x || !y) continue;
    const s = similarity(x, y);
    if (s > best) best = s;
  }
  return { ok: best >= 0.86, exact: best === 1, score: best };
}

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
export const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
export const pick = (a, n) => shuffle(a).slice(0, n);
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;

// ---------- Coréen : romanisation révisée avec les principales règles de prononciation ----------
const KO_L = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
const KO_V = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
// finales (index 0 = aucune) → jamo initial équivalent (index dans KO_L) ; doubles = [première, seconde]
const KO_T = [null, 0, 1, [0, 9], 2, [2, 12], [2, 18], 3, 5, [5, 0], [5, 6], [5, 7], [5, 9], [5, 16], [5, 17], [5, 18], 6, 7, [7, 9], 9, 10, 11, 12, 14, 15, 16, 17, 18];
const KO_FINAL_SOUND = { 0: 'k', 1: 'k', 15: 'k', 2: 'n', 3: 't', 9: 't', 10: 't', 12: 't', 14: 't', 16: 't', 18: 't', 5: 'l', 6: 'm', 7: 'p', 17: 'p', 11: 'ng' };
const SIMPLE_OF_DOUBLE = { 3: 0, 5: 2, 6: 2, 9: 0, 10: 6, 11: 5, 12: 5, 13: 5, 14: 17, 15: 5, 18: 7 };
export const isHangul = s => /[\uAC00-\uD7A3]/.test(s);
export function hangulRoman(text) {
  const out = [];
  const chars = [...text];
  const syl = chars.map(c => { const n = c.charCodeAt(0) - 0xAC00; return n >= 0 && n < 11172 ? { l: Math.floor(n / 588), v: Math.floor((n % 588) / 28), t: n % 28 } : { raw: c }; });
  for (let i = 0; i < syl.length; i++) {
    const s = syl[i];
    if (s.raw !== undefined) { out.push(s.raw); continue; }
    const nx = syl[i + 1] && syl[i + 1].raw === undefined ? syl[i + 1] : null;
    let fin = s.t ? KO_T[s.t] : null; // finale : index initial ou paire
    let onset = KO_L[s.l];
    if (s._l !== undefined) onset = s._l;
    let coda = '';
    if (fin !== null) {
      let first = Array.isArray(fin) ? fin[0] : fin, second = Array.isArray(fin) ? fin[1] : null;
      if (nx) {
        if (nx.l === 11) { // initiale ㅇ : liaison
          if (second !== null) { coda = KO_FINAL_SOUND[first] === 'l' ? 'l' : (KO_FINAL_SOUND[first] || ''); if (second !== 18) nx._l = KO_L[second]; else nx._l = ''; if (first === 2) coda = 'n'; }
          else if (first === 18) { coda = ''; nx._l = ''; }
          else if (first === 11) { coda = 'ng'; }
          else if (first === 3 && nx.v === 20) { nx._l = 'j'; }
          else if (first === 16 && nx.v === 20) { nx._l = 'ch'; }
          else { nx._l = first === 5 ? 'r' : KO_L[first]; }
        } else {
          const simple = second !== null ? (second === 18 ? first : (SIMPLE_OF_DOUBLE[s.t] ?? first)) : first;
          const hFinal = first === 18 || second === 18;
          let snd = KO_FINAL_SOUND[simple] || '';
          if (hFinal && [0, 3, 12].includes(nx.l)) { nx._l = { 0: 'k', 3: 't', 12: 'ch' }[nx.l]; snd = second === 18 ? (KO_FINAL_SOUND[first] || '') : ''; if (first === 2) snd = 'n'; if (first === 5) snd = 'l'; }
          else if (nx.l === 18 && ['k', 't', 'p'].includes(snd) && !(first === 9 || first === 10)) { nx._l = { k: 'k', t: 't', p: 'p' }[snd]; snd = ''; }
          else if (nx.l === 2 || nx.l === 6) { snd = { k: 'ng', t: 'n', p: 'm' }[snd] || snd; if (snd === 'l' && nx.l === 2) nx._l = 'l'; }
          else if (nx.l === 5) { if (snd === 'l' || snd === 'n') { snd = 'l'; nx._l = 'l'; } else { nx._l = 'n'; snd = { k: 'ng', p: 'm', t: 'n' }[snd] || snd; } }
          coda = snd;
        }
      } else {
        const simple = second !== null ? (second === 18 ? first : (SIMPLE_OF_DOUBLE[s.t] ?? first)) : first;
        coda = KO_FINAL_SOUND[simple] || '';
      }
    }
    out.push(onset + KO_V[s.v] + coda);
  }
  return out.join('');
}
export function normRoman(s) { return strip(s.toLowerCase()).replace(/[^a-z]/g, ''); }
