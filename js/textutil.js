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
      case 'fr': x = normFrench(raw); y = normFrench(a.v); break;
      case 'arabic': x = normArabic(raw); y = normArabic(a.v); break;
      default: x = normCJK(raw); y = normCJK(a.v);
    }
    if (!x) continue;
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
